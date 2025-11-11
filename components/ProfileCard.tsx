import React from 'react';
import type { GithubUser } from '../types';
import { Card } from './ui/Card';
import { LocationIcon, LinkIcon, CompanyIcon, TwitterIcon } from './Icons';

interface ProfileCardProps {
  user: GithubUser;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  return (
    <Card className="p-6">
      <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left sm:space-x-6">
        <div className="relative">
          <img src={user.avatar_url} alt={user.login} className="h-24 w-24 rounded-full" />
           <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-border/50"></div>
        </div>
        <div className="mt-4 sm:mt-0">
          <h2 className="text-2xl font-bold">{user.name || user.login}</h2>
          <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="text-lg text-muted-foreground hover:text-primary">
            @{user.login}
          </a>
        </div>
      </div>
      <p className="mt-4 text-foreground/80">{user.bio || 'This user has no bio.'}</p>
      <div className="mt-6 space-y-3 text-sm text-muted-foreground">
        {user.location && <div className="flex items-center"><LocationIcon className="mr-3 h-4 w-4 flex-shrink-0" /> {user.location}</div>}
        {user.company && <div className="flex items-center"><CompanyIcon className="mr-3 h-4 w-4 flex-shrink-0" /> {user.company}</div>}
        {user.blog && <div className="flex items-center"><LinkIcon className="mr-3 h-4 w-4 flex-shrink-0" /> <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">{user.blog}</a></div>}
        {user.twitter_username && <div className="flex items-center"><TwitterIcon className="mr-3 h-4 w-4 flex-shrink-0" /> <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">@{user.twitter_username}</a></div>}
      </div>
    </Card>
  );
};

export default ProfileCard;