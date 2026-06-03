import React from 'react';
import { Timer, Footprints, Ruler, Grid3X3, Award } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex items-center justify-between transition-all duration-300 hover:shadow-md">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {title}
        </span>
        <span className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-mono">
          {value}
        </span>
      </div>
      <div className={`p-3.5 rounded-xl ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};

const Statistics = ({
  algorithmName,
  executionTime,
  nodesVisited,
  pathLength,
  totalCells = 800,
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto mb-6 px-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard
          title="Algorithm"
          value={algorithmName || 'None'}
          icon={Award}
          colorClass="bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400"
        />
        <StatCard
          title="Execution Time"
          value={`${executionTime.toFixed(1)} ms`}
          icon={Timer}
          colorClass="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400"
        />
        <StatCard
          title="Nodes Visited"
          value={nodesVisited}
          icon={Footprints}
          colorClass="bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400"
        />
        <StatCard
          title="Path Length"
          value={pathLength > 0 ? pathLength : 'N/A'}
          icon={Ruler}
          colorClass="bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400"
        />
        <StatCard
          title="Total Grid Cells"
          value={totalCells}
          icon={Grid3X3}
          colorClass="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400"
        />
      </div>
    </div>
  );
};

export default Statistics;
