import React from 'react';
import type { GithubRepo, GithubStarredRepo } from '../types';
import { StarIcon, ForkIcon, RepoIcon } from './Icons';

interface RepoCardProps {
  repo: GithubRepo | GithubStarredRepo;
}

const RepoCard: React.FC<RepoCardProps> = ({ repo }) => {
  return (
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="block p-4 border border-transparent rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center font-semibold text-primary mb-1">
        <RepoIcon className="w-4 h-4 mr-2 flex-shrink-0"/>
        <span className="truncate">{repo.full_name}</span>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 h-[40px] mb-2">{repo.description || 'No description available.'}</p>
      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
        {repo.language && <span>{repo.language}</span>}
        <div className="flex items-center">
          <StarIcon className="w-3 h-3 mr-1" />
          {repo.stargazers_count.toLocaleString()}
        </div>
        <div className="flex items-center">
          <ForkIcon className="w-3 h-3 mr-1" />
          {repo.forks_count.toLocaleString()}
        </div>
      </div>
    </a>
  );
};

export default RepoCard;