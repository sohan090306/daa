import React from 'react';
import { Compass, Target } from 'lucide-react';

const Node = ({
  row,
  col,
  isStart,
  isEnd,
  isWall,
  isVisited,
  isShortestPath,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) => {
  // Determine CSS class based on node state
  let nodeTypeClass = '';
  
  if (isStart) {
    nodeTypeClass = 'bg-emerald-500 text-white z-10';
  } else if (isEnd) {
    nodeTypeClass = 'bg-rose-500 text-white z-10';
  } else if (isWall) {
    nodeTypeClass = 'node-wall';
  } else if (isShortestPath) {
    nodeTypeClass = 'node-shortest-path';
  } else if (isVisited) {
    nodeTypeClass = 'node-visited';
  } else {
    nodeTypeClass = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700';
  }

  return (
    <div
      id={`node-${row}-${col}`}
      className={`aspect-square w-full border-[0.5px] transition-all duration-300 flex items-center justify-center cursor-pointer select-none ${nodeTypeClass}`}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
    >
      {isStart && <Compass className="w-4 h-4 animate-pulse" />}
      {isEnd && <Target className="w-4 h-4 animate-spin-slow" />}
    </div>
  );
};

// Use memo to optimize grid performance (renders only when needed)
export default React.memo(Node);
