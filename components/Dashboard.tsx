import React from 'react';
import { useUserStore } from '../store/useUserStore';
import ProfileCard from './ProfileCard';
import StatCard from './StatCard';
import LanguagesChart from './LanguagesChart';
import StarredRepoList from './StarredRepoList';
import PopularRepoList from './PopularRepoList';
import ContributionGraph from './ContributionGraph';
import { UsersIcon, RepoIcon, StarIcon } from './Icons';

interface DashboardProps {
  effectiveTheme: 'light' | 'dark';
}

const Dashboard: React.FC<DashboardProps> = ({ effectiveTheme }) => {
  const { user, repos, starred } = useUserStore();

  if (!user) {
    return null; // Should not happen if status is 'success', but good for type safety
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-8">
        <ProfileCard user={user} />
        <LanguagesChart repos={repos || []} />
        <StarredRepoList starredRepos={starred || []} />
      </div>
      <div className="lg:col-span-2 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard icon={<UsersIcon className="h-8 w-8 text-muted-foreground" />} title="Followers" value={user.followers} />
            <StatCard icon={<RepoIcon className="h-8 w-8 text-muted-foreground" />} title="Public Repos" value={user.public_repos} />
            <StatCard icon={<StarIcon className="h-8 w-8 text-muted-foreground" />} title="Starred Repos" value={starred?.length || 0} />
        </div>
        <ContributionGraph username={user.login} theme={effectiveTheme} />
        <PopularRepoList repos={repos || []} />
      </div>
    </div>
  );
};

export default Dashboard;