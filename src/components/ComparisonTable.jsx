import React from 'react';
import { CheckCircle, Trophy, AlertCircle } from 'lucide-react';

const ComparisonTable = ({ comparisonData }) => {
  if (!comparisonData || comparisonData.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto mb-6 px-4">
        <div className="bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 p-8 rounded-2xl text-center">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-slate-650 dark:text-slate-350 mb-1">No Comparison Data</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Click "Compare Algorithms" in the control panel to run and compare all algorithms.
          </p>
        </div>
      </div>
    );
  }

  // Find the best performer
  // A* is typically best because it finds the shortest path while exploring the minimum nodes.
  // We will rank them:
  // 1. Must find the minimum path length (excluding 0 or unreachable).
  // 2. Tie-breaker: minimum nodes visited.
  const validPaths = comparisonData.filter((d) => d.pathLength > 0);
  let bestAlgo = null;

  if (validPaths.length > 0) {
    const minPathLength = Math.min(...validPaths.map((d) => d.pathLength));
    const candidateBest = validPaths.filter((d) => d.pathLength === minPathLength);
    
    // Select the one with the minimum nodes visited among those that found the shortest path
    bestAlgo = candidateBest.reduce((prev, curr) => 
      prev.nodesVisited < curr.nodesVisited ? prev : curr
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto mb-6 px-4">
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-850 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
            Algorithm Performance Comparison
          </h3>
          {bestAlgo && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-950">
              <Trophy className="w-3.5 h-3.5" />
              <span>Best Performer: {bestAlgo.name}</span>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase bg-slate-50/30 dark:bg-slate-900/20">
                <th className="px-6 py-4">Algorithm</th>
                <th className="px-6 py-4">Execution Time</th>
                <th className="px-6 py-4">Nodes Visited</th>
                <th className="px-6 py-4">Path Length</th>
                <th className="px-6 py-4">Path Found</th>
                <th className="px-6 py-4">Optimal Path?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {comparisonData.map((data) => {
                const isBest = bestAlgo && data.name === bestAlgo.name;
                const pathFound = data.pathLength > 0;

                return (
                  <tr
                    key={data.name}
                    className={`transition-colors duration-150 ${
                      isBest
                        ? 'bg-amber-50/20 dark:bg-amber-950/10 hover:bg-amber-50/30 dark:hover:bg-amber-950/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      {data.name}
                      {isBest && (
                        <span className="text-amber-500" title="Winner">
                          ★
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-350">
                      {data.executionTime.toFixed(2)} ms
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-350">
                      {data.nodesVisited}
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-350">
                      {pathFound ? data.pathLength : 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      {pathFound ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/20">
                          <CheckCircle className="w-3 h-3" /> Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 text-xs font-semibold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/20">
                          <AlertCircle className="w-3 h-3" /> No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {/* DFS does not guarantee shortest path, while others do on unweighted graphs */}
                      {data.name !== 'Depth First Search (DFS)' && pathFound ? (
                        <span className="text-emerald-500 font-semibold text-xs">Yes (Guaranteed)</span>
                      ) : pathFound ? (
                        <span className="text-amber-500 font-semibold text-xs">No (Heuristic/Stack)</span>
                      ) : (
                        <span className="text-slate-400 text-xs">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;
