
import type { GithubUser, GithubRepo, GithubStarredRepo } from '../types';

const GITHUB_API_BASE = 'https://api.github.com';

// Fix: Removed trailing comma from generic type parameter list.
async function githubApiFetch<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${GITHUB_API_BASE}${endpoint}`, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
      // To get more requests, an API token can be added here
      // 'Authorization': `token YOUR_GITHUB_TOKEN`,
    },
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('User not found. Please check the username and try again.');
    }
    if (response.status === 403) {
      const rateLimitReset = response.headers.get('x-ratelimit-reset');
      const resetTime = rateLimitReset ? new Date(parseInt(rateLimitReset, 10) * 1000).toLocaleTimeString() : 'later';
      throw new Error(`API rate limit exceeded. Please try again ${resetTime}.`);
    }
    throw new Error('Failed to fetch data from GitHub.');
  }
  return response.json() as Promise<T>;
}

export const fetchUser = (username: string): Promise<GithubUser> => {
  return githubApiFetch(`/users/${username}`);
};

// Fetches all pages of repositories for a user.
export const fetchUserRepos = async (username: string): Promise<GithubRepo[]> => {
  let allRepos: GithubRepo[] = [];
  let page = 1;
  const perPage = 100;

  while(true) {
    // Fix: Removed trailing comma from generic type arguments.
    const repos = await githubApiFetch<GithubRepo[]>(`/users/${username}/repos?per_page=${perPage}&page=${page}`);
    allRepos = allRepos.concat(repos);
    if (repos.length < perPage) {
        break;
    }
    page++;
  }

  return allRepos;
};


export const fetchUserStarred = (username: string): Promise<GithubStarredRepo[]> => {
    return githubApiFetch(`/users/${username}/starred?per_page=100`); // Capping at 100 for performance
}
