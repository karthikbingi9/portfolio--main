import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURED_PROJECTS, SKILL_CATEGORIES, VERIFIED_GITHUB_FALLBACK } from '../data/portfolio';
import {
  aggregateLanguages,
  filterProjects,
  filterSkillCategories,
  formatShortDate,
  isSafeExternalUrl,
  selectRelevantGitHubRepos,
} from './portfolioFilters';

test('filterProjects filters by category and case-insensitive search term', () => {
  const all = filterProjects(FEATURED_PROJECTS, 'All', '');
  assert.equal(all.length, FEATURED_PROJECTS.length);

  const devops = filterProjects(FEATURED_PROJECTS, 'DevOps & CI/CD', '');
  assert.ok(devops.length >= 2);
  assert.ok(devops.every((p) => p.category === 'DevOps & CI/CD'));

  const jenkinsSearch = filterProjects(FEATURED_PROJECTS, 'All', 'jenkins');
  assert.ok(jenkinsSearch.some((p) => p.id === 'jenkins-nodejs-cicd'));

  const noMatch = filterProjects(FEATURED_PROJECTS, 'Containers & Cloud', 'nonexistent-xyz');
  assert.equal(noMatch.length, 0);
});

test('filterSkillCategories filters skills by proficiency without leaving empty categories', () => {
  const practical = filterSkillCategories(SKILL_CATEGORIES, 'practical');
  assert.ok(practical.length > 0);
  for (const cat of practical) {
    assert.ok(cat.skills.length > 0);
    assert.ok(cat.skills.every((s) => s.proficiency === 'practical'));
  }

  const learning = filterSkillCategories(SKILL_CATEGORIES, 'learning');
  assert.ok(learning.length > 0);
  for (const cat of learning) {
    assert.ok(cat.skills.every((s) => s.proficiency === 'learning'));
  }
});

test('selectRelevantGitHubRepos excludes empty/scratch repos and sorts by pushed_at descending', () => {
  const mixed = [
    ...VERIFIED_GITHUB_FALLBACK.repos,
    {
      name: 'cleanyourtv',
      description: null,
      language: 'Shell',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/cleanyourtv',
      homepage: null,
      pushed_at: '2026-12-15T11:59:00Z',
      size: 5,
      fork: false,
      default_branch: 'master',
    },
    {
      name: 'empty-repo',
      description: null,
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/empty-repo',
      homepage: null,
      pushed_at: '2026-12-15T11:59:00Z',
      size: 0,
      fork: false,
      default_branch: 'main',
    },
  ];

  const selected = selectRelevantGitHubRepos(mixed, 8);
  assert.ok(!selected.some((r) => r.name === 'cleanyourtv'));
  assert.ok(!selected.some((r) => r.name === 'empty-repo'));
  assert.equal(selected[0]?.name, 'docker-ecr');
});

test('aggregateLanguages counts and sorts primary repository languages', () => {
  const breakdown = aggregateLanguages(VERIFIED_GITHUB_FALLBACK.repos);
  assert.ok(breakdown.length >= 2);
  const totalPercentage = breakdown.reduce((sum, item) => sum + item.percentage, 0);
  assert.ok(totalPercentage >= 99 && totalPercentage <= 101);
});

test('isSafeExternalUrl allows only http/https and rejects javascript/data schemes', () => {
  assert.equal(isSafeExternalUrl('https://github.com/karthikbingi9'), true);
  assert.equal(isSafeExternalUrl('http://karthikbingi.com'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,<h1>x</h1>'), false);
  assert.equal(isSafeExternalUrl(''), false);
});

test('formatShortDate formats ISO dates consistently in UTC', () => {
  assert.equal(formatShortDate('2026-12-15T10:41:46Z'), 'Dec 15, 2026');
  assert.equal(formatShortDate('invalid'), 'invalid');
});
