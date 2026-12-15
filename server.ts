import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PERSONAL_INFO,
  VERIFIED_GITHUB_FALLBACK,
  type GitHubProfileSnapshot,
  type GitHubRepoSummary,
} from './src/data/portfolio.ts';
import {
  isSafeWebhookUrl,
  SlidingWindowRateLimiter,
  validateContactPayload,
} from './src/utils/contactValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const GITHUB_TTL_MS = 10 * 60 * 1000;

let githubCache: { fetchedAt: number; data: GitHubProfileSnapshot } | null = null;
const contactRateLimiter = new SlidingWindowRateLimiter(5, 15 * 60 * 1000);

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function applySecurityHeaders(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  if (IS_PROD) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
}

async function fetchGitHubSnapshot(forceRefresh: boolean): Promise<GitHubProfileSnapshot> {
  if (!forceRefresh && githubCache && Date.now() - githubCache.fetchedAt < GITHUB_TTL_MS) {
    return { ...githubCache.data, source: 'cache' };
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'bingi-karthik-portfolio/1.0',
  };

  // Optional server-side token strictly from environment — never exposed to client
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}`, {
        headers,
        signal: controller.signal,
      }),
      fetch(
        `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?per_page=100&sort=updated`,
        { headers, signal: controller.signal },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with ${userRes.status}/${reposRes.status}`);
    }

    const user = (await userRes.json()) as Record<string, unknown>;
    const rawRepos = (await reposRes.json()) as Record<string, unknown>[];

    const repos: GitHubRepoSummary[] = Array.isArray(rawRepos)
      ? rawRepos.map((r) => ({
          name: String(r.name ?? ''),
          description: typeof r.description === 'string' ? r.description : null,
          language: typeof r.language === 'string' ? r.language : null,
          stargazers_count: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
          forks_count: typeof r.forks_count === 'number' ? r.forks_count : 0,
          html_url: String(r.html_url ?? ''),
          homepage: typeof r.homepage === 'string' ? r.homepage : null,
          pushed_at: String(r.pushed_at ?? ''),
          size: typeof r.size === 'number' ? r.size : 0,
          fork: Boolean(r.fork),
          default_branch: String(r.default_branch ?? 'main'),
        }))
      : VERIFIED_GITHUB_FALLBACK.repos;

    const snapshot: GitHubProfileSnapshot = {
      login: String(user.login ?? PERSONAL_INFO.githubUsername),
      name: PERSONAL_INFO.fullName,
      location: typeof user.location === 'string' ? user.location : 'Hyderabad',
      public_repos:
        typeof user.public_repos === 'number'
          ? user.public_repos
          : VERIFIED_GITHUB_FALLBACK.public_repos,
      followers: typeof user.followers === 'number' ? user.followers : 0,
      following: typeof user.following === 'number' ? user.following : 0,
      html_url: String(user.html_url ?? PERSONAL_INFO.githubUrl),
      created_at: String(user.created_at ?? VERIFIED_GITHUB_FALLBACK.created_at),
      repos,
      fetchedAt: new Date().toISOString(),
      source: 'live',
    };

    githubCache = { fetchedAt: Date.now(), data: snapshot };
    return snapshot;
  } catch {
    if (githubCache) {
      return { ...githubCache.data, source: 'cache' };
    }
    return VERIFIED_GITHUB_FALLBACK;
  } finally {
    clearTimeout(timeout);
  }
}

export async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(applySecurityHeaders);
  app.use(express.json({ limit: '16kb' }));

  // Health Check Endpoints (for Docker HEALTHCHECK, Nginx, and Jenkins probes)
  const healthHandler = (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      service: 'bingi-karthik-portfolio',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  };
  app.get('/health', healthHandler);
  app.get('/api/health', healthHandler);

  // Cached GitHub Profile & Repository Proxy
  app.get('/api/github', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === '1';
    const snapshot = await fetchGitHubSnapshot(forceRefresh);
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).json(snapshot);
  });

  // Contact Form Handler with Validation, Spam Protection, Rate Limiting & Honest Delivery
  app.post('/api/contact', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    const rate = contactRateLimiter.check(ip);

    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      return res.status(429).json({
        delivered: false,
        error: `Rate limit exceeded. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      });
    }

    const validation = validateContactPayload(req.body ?? {});

    if (validation.isSpam) {
      return res.status(400).json({
        delivered: false,
        error: 'Submission rejected by spam protection.',
      });
    }

    if (!validation.valid) {
      return res.status(400).json({
        delivered: false,
        error: 'Please review the highlighted form fields.',
        errors: validation.errors,
      });
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (!webhookUrl) {
      return res.status(200).json({
        delivered: false,
        configured: false,
        error:
          'Automated mail delivery is not configured on this server (CONTACT_WEBHOOK_URL is unset). Use the pre-filled email button below to contact karthikbingi9@gmail.com directly.',
      });
    }

    if (!isSafeWebhookUrl(webhookUrl)) {
      return res.status(200).json({
        delivered: false,
        configured: false,
        error:
          'Contact webhook configuration requires a public HTTPS endpoint. Please use the direct email link below.',
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      };
      if (process.env.CONTACT_WEBHOOK_SECRET) {
        headers.Authorization = `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}`;
      }

      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          source: PERSONAL_INFO.domain,
          receivedAt: new Date().toISOString(),
          ...validation.sanitized,
        }),
      });

      if (!upstream.ok) {
        return res.status(502).json({
          delivered: false,
          configured: true,
          error:
            'The configured contact relay did not accept the submission. Please use the direct email button below.',
        });
      }

      return res.status(200).json({
        delivered: true,
        message: 'Your message has been delivered to Bingi Karthik.',
      });
    } catch {
      return res.status(502).json({
        delivered: false,
        configured: true,
        error:
          'Could not reach the configured mail relay. Please send your message directly via email below.',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false, maxAge: '1d' }));

    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(500).send('Production bundle not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  return app;
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isEntrypoint) {
  createServer()
    .then((app) => {
      const server = app.listen(PORT, '0.0.0.0', () => {
        console.log(`Portfolio server listening on http://0.0.0.0:${PORT}`);
      });

      const shutdown = () => {
        server.close(() => process.exit(0));
      };
      process.on('SIGTERM', shutdown);
      process.on('SIGINT', shutdown);
    })
    .catch((err) => {
      console.error('Failed to start server:', err);
      process.exit(1);
    });
}
