
import { create } from 'zustand';
import { fetchUser, fetchUserRepos, fetchUserStarred } from '../services/githubService';
import type { GithubUser, GithubRepo, GithubStarredRepo } from '../types';

type UserState = {
  user: GithubUser | null;
  repos: GithubRepo[] | null;
  starred: GithubStarredRepo[] | null;
  status: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
  fetchUserData: (username: string) => Promise<void>;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  repos: null,
  starred: null,
  status: 'idle',
  error: null,
  fetchUserData: async (username: string) => {
    set({ status: 'loading', error: null, user: null, repos: null, starred: null });
    try {
      // Use Promise.all to fetch data in parallel for better performance
      const [user, repos, starred] = await Promise.all([
        fetchUser(username),
        fetchUserRepos(username),
        fetchUserStarred(username)
      ]);
      set({ status: 'success', user, repos, starred });
    } catch (err) {
      if (err instanceof Error) {
        set({ status: 'error', error: err.message });
      } else {
        set({ status: 'error', error: 'An unknown error occurred.' });
      }
    }
  },
}));
   