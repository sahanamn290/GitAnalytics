import React from 'react';
import { Card } from './ui/Card';
import { GithubIcon } from './Icons';

interface ContributionGraphProps {
  username: string;
  theme: 'light' | 'dark';
}

const ContributionGraph: React.FC<ContributionGraphProps> = ({ username, theme }) => {
  // Use colors that match the app's theme for the graph
  const graphColor = theme === 'dark' ? '00C49F' : '2563eb'; // Teal for dark, Blue for light

  // Using an external service to generate the contribution graph image
  const graphUrl = `https://ghchart.rshah.org/${graphColor}/${username}`;

  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <GithubIcon className="w-5 h-5 mr-2" />
        Contribution Activity
      </h3>
      <div className="p-2 bg-muted/50 rounded-md">
         <img 
            src={graphUrl} 
            alt={`${username}'s Contribution Graph`} 
            className="w-full"
          />
      </div>
    </Card>
  );
};

export default ContributionGraph;
