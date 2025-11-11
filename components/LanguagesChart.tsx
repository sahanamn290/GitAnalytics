
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { GithubRepo, LanguageData } from '../types';
import { Card } from './ui/Card';
import { CodeIcon } from './Icons';

interface LanguagesChartProps {
  repos: GithubRepo[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1919', '#19FFFF'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/80 backdrop-blur-sm p-2 border border-border rounded-md shadow-lg">
        <p className="label text-foreground">{`${payload[0].name} : ${payload[0].value} repos`}</p>
      </div>
    );
  }
  return null;
};

const LanguagesChart: React.FC<LanguagesChartProps> = ({ repos }) => {
  const languageData: LanguageData[] = useMemo(() => {
    const langStats: { [key: string]: number } = {};
    repos.forEach(repo => {
      if (repo.language) {
        langStats[repo.language] = (langStats[repo.language] || 0) + 1;
      }
    });

    return Object.entries(langStats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 7) // Top 7 languages for clarity
      .map(([name, value], index) => ({
        name,
        value,
        fill: COLORS[index % COLORS.length]
      }));
  }, [repos]);

  if (languageData.length === 0) {
    return (
      <Card className="p-4">
        <h3 className="text-lg font-semibold mb-2 flex items-center">
            <CodeIcon className="w-5 h-5 mr-2" />
            Language Distribution
        </h3>
        <p className="text-muted-foreground text-center py-10">No language data available for this user's repositories.</p>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-2 flex items-center">
        <CodeIcon className="w-5 h-5 mr-2" />
        Language Distribution
      </h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={languageData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {languageData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default LanguagesChart;
   