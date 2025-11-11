import React, { useMemo } from 'react';
import type { GithubRepo } from '../types';
import RepoCard from './RepoCard';
import { Card } from './ui/Card';
import { FireIcon } from './Icons';

interface PopularRepoListProps {
  repos: GithubRepo[];
}

const PopularRepoList: React.FC<PopularRepoListProps> = ({ repos }) => {
  const popularRepos = useMemo(() => {
    return [...repos] // Create a copy to avoid mutating the original array
      .filter(repo => !repo.fork) // Exclude forked repositories
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6); // Get the top 6
  }, [repos]);

  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <FireIcon className="w-5 h-5 mr-2 text-destructive" />
        Popular Repositories
      </h3>
      {popularRepos.length > 0 ? (
        <div className="space-y-4">
          {popularRepos.map(repo => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center py-10">This user has no popular repositories yet.</p>
      )}
    </Card>
  );
};

export default PopularRepoList;
