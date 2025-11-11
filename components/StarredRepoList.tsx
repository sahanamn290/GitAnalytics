
import React from 'react';
import type { GithubStarredRepo } from '../types';
import RepoCard from './RepoCard';
import { Card } from './ui/Card';
import { StarIcon } from './Icons';

interface StarredRepoListProps {
  starredRepos: GithubStarredRepo[];
}

const StarredRepoList: React.FC<StarredRepoListProps> = ({ starredRepos }) => {
  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <StarIcon className="w-5 h-5 mr-2" />
        Starred Repositories
      </h3>
      {starredRepos.length > 0 ? (
        <div className="space-y-4">
          {starredRepos.map(repo => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center py-10">This user has not starred any repositories.</p>
      )}
    </Card>
  );
};

export default StarredRepoList;
   