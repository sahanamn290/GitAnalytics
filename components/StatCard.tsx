import React from 'react';
import { Card } from './ui/Card';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: number | string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value }) => {
  return (
    <Card className="p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-medium text-muted-foreground">{title}</h3>
        {icon}
      </div>
      <div>
        <div className="text-4xl lg:text-5xl font-bold">
            {typeof value === 'number' ? value.toLocaleString() : value}
        </div>
      </div>
    </Card>
  );
};

export default StatCard;