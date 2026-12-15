# Bingi Karthik — Personal Portfolio (`karthikbingi.com`)

A minimalist, monochromatic Apple-inspired **Liquid Glass** personal portfolio and interactive ATS resume built for **Bingi Karthik**, aspiring DevOps and Cloud Engineer from Hyderabad, Telangana, India.

All personal details, education records, industrial training notes, and featured repositories are sourced strictly from verified records and public GitHub repositories (`github.com/karthikbingi9`) with zero invented metrics, employers, or certifications.

---

## Features

- **Monochromatic Liquid Glass Interface**: Frosted translucent surfaces, subtle specular glass edge refraction, balanced whitespace, light and dark themes with `localStorage` persistence, and graceful fallbacks for browsers without `backdrop-filter`.
- **Custom BK Monogram & Branding**: Geometric SVG `BK` monogram used across the floating navigation bar, hero centerpiece, footer, and custom favicon (`/favicon.svg`).
- **Transparent Technical Skills**: Categorized into Cloud Computing, DevOps & Automation, Operating Systems, Web Servers & Networking, and Programming & Databases—filterable by *Practical Experience*, *Foundational*, and *Currently Learning* without arbitrary percentage bars.
- **Featured Projects Showcase**: Filterable and searchable verified repositories (`docker-ecr`, `jenkins-nodejs-cicd`, `print`, `75attendancecalc`, `CleanUI`, `AI_Enabled_SmartBMS`, `AttendancecleanUI`, `music`) with expandable technical inspection modals and custom SVG architecture diagrams.
- **Resilient GitHub Integration**: Lightweight `/api/github` proxy with 10-minute server caching, browser cache, public GitHub API fallback for static hosts, and a verified snapshot fallback if rate-limited or offline.
- **Education & Experience Timeline**: Clearly separates undergraduate education (B.Tech EEE, MLRITM, 2023–2027), Electrical Power Substation industrial training, and independent self-directed DevOps practice. Empty certification blocks hide automatically.
- **Interactive & Printable ATS Resume**: Inline preview, dedicated `/resume` route, real client-side monochromatic A4 PDF download (`Bingi_Karthik_DevOps_Cloud_Resume.pdf`), and `@media print` A4 rules stripping navigation and glass effects.
- **Validated Contact Form with Honest Fallback**: Shared client/server validation, honeypot spam protection, per-IP sliding-window rate limiting, SSRF-protected HTTPS webhook relay (`CONTACT_WEBHOOK_URL`), and an honest pre-filled `mailto:` fallback when no webhook relay is configured.
- **SEO & Accessibility**: Canonical URLs, OpenGraph & Twitter cards, `Person` & `WebSite` JSON-LD structured data, `robots.txt`, `sitemap.xml`, keyboard navigation, focus indicators, and `prefers-reduced-motion` support.

---

## Technology Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4, Motion for React, Lucide Icons
- **Backend (Optional / Full-Stack Mode)**: Express 4, Node.js 22+
- **Testing**: Node built-in test runner (`node:test` via `tsx --test`)
- **DevOps & Deployment**: Multi-stage Alpine `Dockerfile`, `Jenkinsfile`, GitHub Actions CI, Nginx HTTPS reverse proxy config

---

## Project Structure

```text
.
├── .github/workflows/ci.yml        # GitHub Actions CI (typecheck, test, build)
├── deploy/nginx.conf.example       # Nginx HTTPS reverse proxy & static config
├── public/
│   ├── favicon.svg                 # Custom BK monogram favicon
│   ├── robots.txt                  # Search engine crawl rules
│   └── sitemap.xml                 # Sitemap for / and /resume
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ArchitectureDiagram.tsx # Monochromatic SVG pipeline diagrams
│   │   ├── BkMonogram.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── GitHubSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeSheet.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   └── portfolio.ts            # Centralized verified portfolio data
│   ├── utils/
│   │   ├── contactValidation.ts    # Validation, sanitization, rate limiter
│   │   ├── portfolioFilters.ts     # Filtering, repo curation, URL checks
│   │   ├── resumePdf.ts            # Pure-TS A4 ATS PDF generator
│   │   └── *.test.ts               # Automated unit tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── Dockerfile
├── .dockerignore
├── Jenkinsfile
├── server.ts                       # Express + Vite server (/health, /api/github, /api/contact)
└── .env.example
```

---

## Local Development

Requires **Node.js 22+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template (all variables are optional for local dev)
cp .env.example .env

# 3. Start local development server on http://localhost:3000
npm run dev
```

### Quality & Verification Commands

```bash
# TypeScript typecheck
npm run lint

# Run automated unit tests
npm test

# Build production static bundle
npm run build

# Run production server locally (requires npm run build first)
NODE_ENV=production npm start
```

---

## Environment Configuration

See `.env.example`:

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Listening port for `server.ts` (default: `3000`) |
| `APP_URL` | No | Canonical URL (e.g. `https://karthikbingi.com`) |
| `GITHUB_TOKEN` | No | Optional server-side read-only GitHub token to raise API rate limits |
| `CONTACT_WEBHOOK_URL` | No | Optional HTTPS webhook URL (e.g. Formspree) for contact delivery |
| `CONTACT_WEBHOOK_SECRET` | No | Optional Bearer token sent to `CONTACT_WEBHOOK_URL` |

Never commit `.env` or expose server tokens in frontend code.

---

## Docker Deployment

```bash
# Build production multi-stage image (runs typecheck, tests, and Vite build)
docker build -t karthikbingi/portfolio:latest .

# Run container on port 3000
docker run -d \
  --name portfolio \
  --restart unless-stopped \
  -p 127.0.0.1:3000:3000 \
  --env-file .env \
  karthikbingi/portfolio:latest

# Verify container health
curl -fsS http://127.0.0.1:3000/health
```

---

## Jenkins Pipeline

The included `Jenkinsfile` runs:
1. Source checkout and Node/npm environment logging
2. Clean install (`npm ci`)
3. TypeScript validation (`npm run lint`)
4. Automated unit tests (`npm test`)
5. Production build (`npm run build`) with `dist/**` artifact archiving
6. Optional parameterized Docker image build (`BUILD_DOCKER=true`) or Nginx web-root sync (`DEPLOY_STATIC_NGINX=true`)

---

## Ubuntu / AWS EC2 & Nginx Deployment with Let's Encrypt HTTPS

### 1. Provision Ubuntu Server & Node.js 22

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx certbot python3-certbot-nginx git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

### 2. Deploy Application (Without Docker)

```bash
git clone https://github.com/karthikbingi9/portfolio-main.git /opt/portfolio
cd /opt/portfolio
npm ci --no-audit --no-fund
npm run lint && npm test && npm run build
```

Run with a `systemd` service (`NODE_ENV=production PORT=3000 node server.ts`), or serve `dist/` statically using Option B in `deploy/nginx.conf.example`.

### 3. Configure Custom Domain (`karthikbingi.com`) & HTTPS

1. Point DNS `A` records for `karthikbingi.com` and `www.karthikbingi.com` to your AWS EC2 public IPv4 address.
2. Copy `deploy/nginx.conf.example` to `/etc/nginx/sites-available/karthikbingi.com` and link it into `/etc/nginx/sites-enabled/`.
3. Validate Nginx and provision free Let's Encrypt TLS certificates:

```bash
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d karthikbingi.com -d www.karthikbingi.com
```

### 4. Static Hosting (GitHub Pages / Cloudflare Pages / Netlify)

Run `npm run build` and publish `dist/`. When deployed statically without `server.ts`, the GitHub integration automatically queries the public GitHub REST API with local caching, and the contact form provides the validated `mailto:` fallback cleanly.

---

## Customizing Personal Data

All personal details, biography, skills, featured projects, education, certifications, and experience live in a single file:

- `src/data/portfolio.ts`

Updating `src/data/portfolio.ts` automatically updates the hero, skills grid, project cards, education/experience timeline, interactive resume, and downloaded ATS PDF resume.
