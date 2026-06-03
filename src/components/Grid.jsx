import React from 'react';
import Node from './Node';

const Grid = ({ grid, onMouseDown, onMouseEnter, onMouseUp }) => {
  return (
    <div className="w-full flex justify-center py-2 px-1">
      <div className="relative border border-slate-200 dark:border-slate-800 rounded-2xl p-1 bg-slate-50/50 dark:bg-slate-900/50 shadow-inner max-w-full overflow-x-auto select-none">
        <div className="grid-container min-w-[800px] gap-[1px] bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden">
          {grid.map((row, rowIndex) =>
            row.map((node, colIndex) => {
              const { row, col, isStart, isEnd, isWall, isVisited, isShortestPath } = node;
              return (
                <Node
                  key={`${row}-${col}`}
                  row={row}
                  col={col}
                  isStart={isStart}
                  isEnd={isEnd}
                  isWall={isWall}
                  isVisited={isVisited}
                  isShortestPath={isShortestPath}
                  onMouseDown={onMouseDown}
                  onMouseEnter={onMouseEnter}
                  onMouseUp={onMouseUp}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Grid;
