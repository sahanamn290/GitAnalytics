import React from 'react';
import { Card } from '../ui/Card';

const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
    <div 
        className={`relative overflow-hidden bg-muted rounded-lg ${className}`}
    >
        <div className="absolute inset-0 -translate-x-full animate-shine bg-gradient-to-r from-transparent via-background/40 to-transparent"></div>
    </div>
);

const RepoItemSkeleton = () => (
    <div className="p-4 border border-transparent rounded-md">
        <Skeleton className="h-5 w-1/2 mb-2" />
        <Skeleton className="h-4 w-full mb-3" />
        <div className="flex space-x-4">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-12" />
        </div>
    </div>
);

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-8">
        {/* Profile Card Skeleton */}
        <Card className="p-6">
          <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left sm:space-x-6">
            <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
            <div className="space-y-3 mt-4 sm:mt-0">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-5 w-32" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </Card>
        {/* Languages Chart Skeleton */}
        <Card className="p-4">
            <Skeleton className="h-6 w-48 mb-4" />
            <div className="flex items-center justify-center h-[300px]">
                <Skeleton className="h-48 w-48 rounded-full" />
            </div>
        </Card>
        {/* Starred Repos Skeleton */}
        <Card className="p-4">
          <Skeleton className="h-6 w-48 mb-4" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <RepoItemSkeleton key={i} />)}
          </div>
        </Card>
      </div>
      <div className="lg:col-span-2 space-y-8">
        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-6 space-y-4"><Skeleton className="h-6 w-24" /><Skeleton className="h-10 w-20" /></Card>
          <Card className="p-6 space-y-4"><Skeleton className="h-6 w-24" /><Skeleton className="h-10 w-20" /></Card>
          <Card className="p-6 space-y-4"><Skeleton className="h-6 w-24" /><Skeleton className="h-10 w-20" /></Card>
        </div>
         {/* Contribution Graph Skeleton */}
        <Card className="p-4">
            <Skeleton className="h-6 w-48 mb-4" />
            <Skeleton className="h-32 w-full" />
        </Card>
        {/* Popular Repos Skeleton */}
        <Card className="p-4">
          <Skeleton className="h-6 w-48 mb-4" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <RepoItemSkeleton key={i} />)}
          </div>
        </Card>
      </div>
    </div>
  );
};