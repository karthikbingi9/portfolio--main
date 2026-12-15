import type {
  FeaturedProject,
  GitHubRepoSummary,
  ProjectCategory,
  SkillCategory,
  SkillProficiency,
} from '../data/portfolio';

export type ProjectFilterCategory = 'All' | ProjectCategory;
export type SkillProficiencyFilter = 'all' | SkillProficiency;

export const PROJECT_CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'DevOps & CI/CD',
  'Containers & Cloud',
  'Full-Stack Web',
  'Academic Engineering',
];

const EXCLUDED_REPO_NAMES = new Set([
  'portfolio-main',
  'learningdevops',
  'portfolio',
  'myportfolio',
  'cleanyourtv',
  'planventure',
  'practice',
  'practice1',
  'newrepo',
  'docker-test',
  'docker-test1',
  'nodejs-jenkins-demo',
  'jenkins',
  'brandnamegeneration',
]);

/**
 * Validates that a dynamic URL uses strictly http: or https: to prevent unsafe href schemes.
 */
export function isSafeExternalUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Filters featured projects by category and search query across name, summary,
 * problem statement, technologies, and category.
 */
export function filterProjects(
  projects: FeaturedProject[],
  category: ProjectFilterCategory,
  searchQuery: string,
): FeaturedProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    if (category !== 'All' && project.category !== category) {
      return false;
    }

    if (!normalizedQuery) return true;

    const searchableText = [
      project.name,
      project.repoName,
      project.summary,
      project.problemAddressed,
      project.category,
      project.status,
      project.language,
      ...project.technologies,
      ...project.keyFeatures,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

/**
 * Filters skill categories by proficiency level, removing categories with no matching skills.
 */
export function filterSkillCategories(
  categories: SkillCategory[],
  proficiency: SkillProficiencyFilter,
): SkillCategory[] {
  if (proficiency === 'all') return categories;

  return categories
    .map((category) => ({
      ...category,
      skills: category.skills.filter((skill) => skill.proficiency === proficiency),
    }))
    .filter((category) => category.skills.length > 0);
}

/**
 * Filters out empty, accidental dotfile, or scratch repositories and sorts meaningful
 * repositories by most recently pushed date descending.
 */
export function selectRelevantGitHubRepos(
  repos: GitHubRepoSummary[],
  limit = 8,
): GitHubRepoSummary[] {
  return repos
    .filter((repo) => {
      if (!repo || typeof repo.name !== 'string') return false;
      if (repo.fork) return false;
      if (repo.size <= 1) return false;
      if (EXCLUDED_REPO_NAMES.has(repo.name.toLowerCase())) return false;
      return isSafeExternalUrl(repo.html_url);
    })
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
    .slice(0, limit);
}

export interface LanguageBreakdown {
  language: string;
  count: number;
  percentage: number;
}

/**
 * Aggregates primary programming languages across repositories into sorted counts.
 */
export function aggregateLanguages(repos: GitHubRepoSummary[]): LanguageBreakdown[] {
  const counts = new Map<string, number>();

  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
  if (total === 0) return [];

  return Array.from(counts.entries())
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
}

/**
 * Formats an ISO date string into a concise editorial date (e.g. "Dec 15, 2026").
 */
export function formatShortDate(isoDate: string): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(parsed));
}
