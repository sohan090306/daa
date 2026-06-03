import { getNeighbors, getNodesInShortestPathOrder } from '../utils/helpers';

/**
 * DFS algorithm implementation (Iterative using Stack).
 * Returns { visitedNodesInOrder, shortestPath }
 */
export function dfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  
  // Clone the grid to prevent side-effects on original react state
  const gridClone = grid.map((row) =>
    row.map((node) => ({
      ...node,
      isVisited: false,
      previousNode: null,
    }))
  );

  const start = gridClone[startNode.row][startNode.col];
  const end = gridClone[endNode.row][endNode.col];

  const stack = [start];

  while (stack.length > 0) {
    const currentNode = stack.pop();

    if (currentNode.isWall) continue;

    if (!currentNode.isVisited) {
      currentNode.isVisited = true;
      visitedNodesInOrder.push(currentNode);

      if (currentNode.row === end.row && currentNode.col === end.col) {
        return {
          visitedNodesInOrder,
          shortestPath: getNodesInShortestPathOrder(end),
        };
      }

      const neighbors = getNeighbors(currentNode, gridClone);
      // Push neighbors onto stack in reverse order to explore top/left first or standard order
      for (const neighbor of neighbors) {
        if (!neighbor.isVisited && !neighbor.isWall) {
          neighbor.previousNode = currentNode;
          stack.push(neighbor);
        }
      }
    }
  }

  return {
    visitedNodesInOrder,
    shortestPath: [],
  };
}
