import { getNeighbors, getNodesInShortestPathOrder } from '../utils/helpers';
import { PriorityQueue } from '../utils/priorityQueue';

/**
 * Manhattan distance heuristic.
 */
function manhattanDistance(nodeA, nodeB) {
  return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
}

/**
 * A* pathfinding algorithm implementation.
 * Returns { visitedNodesInOrder, shortestPath }
 */
export function astar(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  
  // Clone the grid to prevent side-effects on original react state
  const gridClone = grid.map((row) =>
    row.map((node) => ({
      ...node,
      gScore: Infinity,
      fScore: Infinity,
      isVisited: false,
      previousNode: null,
    }))
  );

  const start = gridClone[startNode.row][startNode.col];
  const end = gridClone[endNode.row][endNode.col];

  start.gScore = 0;
  start.fScore = manhattanDistance(start, end);

  const pq = new PriorityQueue();
  pq.enqueue(start, start.fScore);

  while (!pq.isEmpty()) {
    const { element: currentNode } = pq.dequeue();

    if (currentNode.isWall) continue;
    if (currentNode.isVisited) continue;

    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);

    if (currentNode.row === end.row && currentNode.col === end.col) {
      return {
        visitedNodesInOrder,
        shortestPath: getNodesInShortestPathOrder(end),
      };
    }

    const neighbors = getNeighbors(currentNode, gridClone);
    for (const neighbor of neighbors) {
      if (neighbor.isWall || neighbor.isVisited) continue;

      const tentativeGScore = currentNode.gScore + 1; // Unweighted step = 1
      if (tentativeGScore < neighbor.gScore) {
        neighbor.gScore = tentativeGScore;
        const hScore = manhattanDistance(neighbor, end);
        neighbor.fScore = neighbor.gScore + hScore;
        neighbor.previousNode = currentNode;

        pq.enqueue(neighbor, neighbor.fScore);
      }
    }
  }

  return {
    visitedNodesInOrder,
    shortestPath: [],
  };
}
