import { ExternalLink, RefreshCw, Star } from 'lucide-react';
import { PERSONAL_INFO, type GitHubProfileSnapshot } from '../data/portfolio';
import {
  aggregateLanguages,
  formatShortDate,
  isSafeExternalUrl,
  selectRelevantGitHubRepos,
} from '../utils/portfolioFilters';

interface GitHubSectionProps {
  profile: GitHubProfileSnapshot;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

export function GitHubSection({
  profile,
  loading,
  error,
  onRefresh,
}: GitHubSectionProps) {
  const recentRepos = selectRelevantGitHubRepos(profile.repos, 6);
  const languages = aggregateLanguages(profile.repos);

  return (
    <section
      aria-labelledby="github-heading"
      className="py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="liquid-glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-950/10 dark:border-white/10">
            <div>
              <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                GitHub Activity · @{profile.login}
              </p>
              <h2
                id="github-heading"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                Open-source learning trail &amp; repository overview
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={onRefresh}
                disabled={loading}
                aria-label="Refresh GitHub repositories"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl border border-zinc-950/12 dark:border-white/14 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-950/5 dark:hover:bg-white/10 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                {loading ? 'Syncing' : 'Refresh'}
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                Open Profile
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {error && (
            <p
              role="status"
              className="mt-4 text-xs text-zinc-600 dark:text-zinc-400"
            >
              {error}
            </p>
          )}

          {/* Profile Metrics + Language Distribution */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Public Repos
                  </p>
                  <p className="mt-1 font-mono text-2xl font-medium text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {profile.public_repos}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Member Since
                  </p>
                  <p className="mt-1 font-mono text-2xl font-medium text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {new Date(profile.created_at).getUTCFullYear() || 2023}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-950/10 dark:border-white/10">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                  Primary Languages Across Public Repos
                </p>
                <ul className="space-y-2.5">
                  {languages.slice(0, 5).map((item) => (
                    <li key={item.language}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-zinc-800 dark:text-zinc-200">
                          {item.language}
                        </span>
                        <span className="font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                          {item.count} {item.count === 1 ? 'repo' : 'repos'} · {item.percentage}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-zinc-950/8 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-zinc-900 dark:bg-zinc-200"
                          style={{ width: `${Math.max(item.percentage, 6)}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                Data source:{' '}
                {profile.source === 'live'
                  ? 'Live GitHub REST API'
                  : profile.source === 'cache'
                    ? 'Cached GitHub API snapshot'
                    : 'Verified repository snapshot'}{' '}
                · {formatShortDate(profile.fetchedAt)}
              </p>
            </div>

            {/* Recent Repositories List */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {recentRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={isSafeExternalUrl(repo.html_url) ? repo.html_url : PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-zinc-950/10 dark:border-white/10 bg-zinc-950/[0.02] dark:bg-white/[0.02] hover:bg-zinc-950/[0.05] dark:hover:bg-white/[0.06] p-4 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-medium text-zinc-950 dark:text-zinc-100 truncate">
                          {repo.name}
                        </span>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {repo.description || 'Public engineering repository on GitHub.'}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-zinc-950/8 dark:border-white/8 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                      <span>{repo.language || 'Config'}</span>
                      <span className="inline-flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span>{formatShortDate(repo.pushed_at)}</span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
