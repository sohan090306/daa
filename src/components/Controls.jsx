import React from 'react';
import {
  Play,
  Zap,
  Trash2,
  RefreshCw,
  Shuffle,
  Camera,
  FileDown,
  Activity,
  Layers
} from 'lucide-react';

const Controls = ({
  selectedAlgorithm,
  setSelectedAlgorithm,
  speed,
  setSpeed,
  isVisualizing,
  onVisualize,
  onCompare,
  onClearWalls,
  onClearPath,
  onResetGrid,
  onGenerateMaze,
  onRandomizeStartEnd,
  onExportPDF,
  onExportScreenshot,
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto mb-6 px-4">
      <div className="glass-panel p-6 rounded-3xl shadow-xl transition-all duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {/* Section 1: Algorithm Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-violet-500" />
              Select Algorithm
            </label>
            <select
              value={selectedAlgorithm}
              onChange={(e) => setSelectedAlgorithm(e.target.value)}
              disabled={isVisualizing}
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 font-medium text-slate-800 dark:text-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="dijkstra">Dijkstra's Algorithm</option>
              <option value="astar">A* Search (Heuristic)</option>
              <option value="bfs">Breadth First Search (BFS)</option>
              <option value="dfs">Depth First Search (DFS)</option>
            </select>
          </div>

          {/* Section 2: Speed Control & Generator */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-500" />
                Visualization Speed
              </span>
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                {speed === 50 ? 'Slow' : speed === 25 ? 'Medium' : 'Fast'}
              </span>
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="5"
                max="50"
                step="22.5" // Easy snaps to 5 (Fast), 27.5/25 (Medium), 50 (Slow)
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                disabled={isVisualizing}
                className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-violet-500 disabled:opacity-50"
              />
            </div>
          </div>

          {/* Section 3: Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:col-span-2 lg:col-span-2 justify-end">
            <button
              onClick={onVisualize}
              disabled={isVisualizing}
              className="flex-1 px-5 py-3 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Play className="w-5 h-5 fill-current" />
              Visualize
            </button>
            <button
              onClick={onCompare}
              disabled={isVisualizing}
              className="flex-1 px-5 py-3 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Zap className="w-5 h-5" />
              Compare Algorithms
            </button>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6 border-slate-200 dark:border-slate-800" />

        {/* Secondary controls row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2.5">
            {/* Maze dropdown generator */}
            <div className="relative">
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    onGenerateMaze(e.target.value);
                    e.target.value = ''; // Reset select
                  }
                }}
                disabled={isVisualizing}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 border-none cursor-pointer focus:outline-none hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50"
              >
                <option value="">Generate Maze...</option>
                <option value="recursive">Recursive Division Maze</option>
                <option value="random">Random Obstacles (30% walls)</option>
              </select>
            </div>

            <button
              onClick={onRandomizeStartEnd}
              disabled={isVisualizing}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:transform-none"
            >
              <Shuffle className="w-4 h-4 text-sky-500" />
              Random Start/End
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={onClearPath}
              disabled={isVisualizing}
              className="px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-sm font-semibold text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-950 hover:bg-rose-100 dark:hover:bg-rose-900/30 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:transform-none"
            >
              <Trash2 className="w-4 h-4" />
              Clear Path
            </button>
            <button
              onClick={onClearWalls}
              disabled={isVisualizing}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:transform-none"
            >
              <Trash2 className="w-4 h-4" />
              Clear Walls
            </button>
            <button
              onClick={onResetGrid}
              disabled={isVisualizing}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:transform-none"
            >
              <RefreshCw className="w-4 h-4" />
              Reset Board
            </button>
          </div>

          {/* Export tools */}
          <div className="flex gap-2.5 border-l border-slate-200 dark:border-slate-800 pl-4">
            <button
              onClick={onExportScreenshot}
              title="Download Screenshot"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all"
            >
              <Camera className="w-4 h-4" />
            </button>
            <button
              onClick={onExportPDF}
              title="Export Report PDF"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all"
            >
              <FileDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;
