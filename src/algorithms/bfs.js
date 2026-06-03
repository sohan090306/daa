import { getNeighbors, getNodesInShortestPathOrder } from '../utils/helpers';

/**
 * BFS algorithm implementation.
 * Returns { visitedNodesInOrder, shortestPath }
 */
export function bfs(grid, startNode, endNode) {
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

  const queue = [start];
  start.isVisited = true;

  while (queue.length > 0) {
    const currentNode = queue.shift();
    visitedNodesInOrder.push(currentNode);

    if (currentNode.row === end.row && currentNode.col === end.col) {
      return {
        visitedNodesInOrder,
        shortestPath: getNodesInShortestPathOrder(end),
      };
    }

    const neighbors = getNeighbors(currentNode, gridClone);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited && !neighbor.isWall) {
        neighbor.isVisited = true;
        neighbor.previousNode = currentNode;
        queue.push(neighbor);
      }
    }
  }

  // If queue is empty and end node was not reached, return what we explored with empty path
  return {
    visitedNodesInOrder,
    shortestPath: [],
  };
}
