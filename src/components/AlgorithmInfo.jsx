import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, Clock, HardDrive, ThumbsUp, ThumbsDown } from 'lucide-react';

const algoData = [
  {
    key: 'dijkstra',
    name: "Dijkstra's Algorithm",
    description: "Dijkstra's algorithm is the father of pathfinding. It works by visiting nodes in order of their distance from the start node, effectively spreading outward uniformly. It guarantees the absolute shortest path on weighted or unweighted graphs.",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    advantages: [
      "Guarantees the shortest path.",
      "Handles graphs with varying non-negative edge weights.",
      "Very stable and predictable performance."
    ],
    disadvantages: [
      "Explores blindly in all directions; inefficient if target location is known.",
      "Cannot handle negative edge weights (leads to infinite cycles without cycle detection)."
    ]
  },
  {
    key: 'astar',
    name: "A* (A-Star) Search",
    description: "A* is a heuristic-driven extension of Dijkstra's algorithm. It uses a distance-from-start score (g) combined with an estimated distance-to-end heuristic score (h). By prioritizing nodes with the lowest estimated total cost (f = g + h), it focuses directly toward the destination.",
    timeComplexity: "O(E) in best case, O(V log V) with good heuristic",
    spaceComplexity: "O(V) to store nodes in memory",
    advantages: [
      "Extremely fast and directed (uses heuristics).",
      "Guarantees the shortest path (if heuristic is admissible, meaning it never overestimates).",
      "Industry standard for video games and navigation systems."
    ],
    disadvantages: [
      "Heuristic must be chosen carefully; bad heuristics can degrade it to Dijkstra or cause sub-optimal paths.",
      "Requires high memory storage for storing all evaluated nodes."
    ]
  },
  {
    key: 'bfs',
    name: "Breadth First Search (BFS)",
    description: "Breadth First Search is a fundamental graph traversal algorithm. It explores all neighbors at the current depth before moving to nodes at the next depth level. It uses a FIFO queue structure and is optimal for unweighted graphs.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    advantages: [
      "Extaranteed shortest path on unweighted graphs.",
      "Simple and easy to implement using a standard queue.",
      "Visits nodes layer-by-layer, making it easy to understand."
    ],
    disadvantages: [
      "Not suitable for graphs with varying edge weights.",
      "Consumes substantial memory because it keeps all node layers in the queue."
    ]
  },
  {
    key: 'dfs',
    name: "Depth First Search (DFS)",
    description: "Depth First Search is a traversal algorithm that starts at the root node and explores as far as possible along each branch before backtracking. It uses a LIFO stack or recursion.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    advantages: [
      "Uses very little memory if target is deep down a branch.",
      "Excellent for cycle detection, topological sorting, and exploring complete maze paths.",
      "Highly useful in recursive games and puzzle solving."
    ],
    disadvantages: [
      "Does NOT guarantee the shortest path.",
      "Can get stuck in deep or infinite loops if not tracking visited nodes carefully."
    ]
  }
];

const AlgorithmInfo = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (key) => {
    setOpenSection(openSection === key ? null : key);
  };

  return (
    <div className="w-full max-w-6xl mx-auto mb-12 px-4">
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden p-6">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-violet-500" />
          Educational Guide: How Pathfinding Works
        </h3>

        <div className="flex flex-col gap-3">
          {algoData.map((algo) => {
            const isOpen = openSection === algo.key;
            return (
              <div
                key={algo.key}
                className="border border-slate-100 dark:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-350"
              >
                <button
                  onClick={() => toggleSection(algo.key)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-slate-750 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors"
                >
                  <span className="text-base">{algo.name}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[800px] border-t border-slate-100 dark:border-slate-705 p-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                  }`}
                >
                  <p className="text-sm text-slate-605 dark:text-slate-350 leading-relaxed mb-6">
                    {algo.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-start gap-3 bg-slate-50/50 dark:bg-slate-905 p-4 rounded-xl">
                      <Clock className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-semibold text-slate-400 uppercase">Time Complexity</h4>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200 font-mono">
                          {algo.timeComplexity}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-slate-50/50 dark:bg-slate-905 p-4 rounded-xl">
                      <HardDrive className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-semibold text-slate-400 uppercase">Space Complexity</h4>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200 font-mono">
                          {algo.spaceComplexity}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-3">
                        <ThumbsUp className="w-4 h-4 text-emerald-500" />
                        Advantages
                      </h4>
                      <ul className="text-xs text-slate-500 dark:text-slate-400 list-disc list-inside flex flex-col gap-1.5 leading-relaxed pl-1">
                        {algo.advantages.map((adv, idx) => (
                          <li key={idx}>{adv}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-3">
                        <ThumbsDown className="w-4 h-4 text-rose-500" />
                        Disadvantages
                      </h4>
                      <ul className="text-xs text-slate-500 dark:text-slate-400 list-disc list-inside flex flex-col gap-1.5 leading-relaxed pl-1">
                        {algo.disadvantages.map((dis, idx) => (
                          <li key={idx}>{dis}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AlgorithmInfo;
