import { getNeighbors, getNodesInShortestPathOrder } from '../utils/helpers';
import { PriorityQueue } from '../utils/priorityQueue';

/**
 * Dijkstra's algorithm implementation.
 * Returns { visitedNodesInOrder, shortestPath }
 */
export function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  
  // Clone the grid to prevent side-effects on original react state
  const gridClone = grid.map((row) =>
    row.map((node) => ({
      ...node,
      distance: Infinity,
      isVisited: false,
      previousNode: null,
    }))
  );

  const start = gridClone[startNode.row][startNode.col];
  const end = gridClone[endNode.row][endNode.col];

  start.distance = 0;
  
  const pq = new PriorityQueue();
  pq.enqueue(start, 0);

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
      
      const tentativeDistance = currentNode.distance + 1; // Unweighted graph edge weight = 1
      if (tentativeDistance < neighbor.distance) {
        neighbor.distance = tentativeDistance;
        neighbor.previousNode = currentNode;
        pq.enqueue(neighbor, neighbor.distance);
      }
    }
  }

  return {
    visitedNodesInOrder,
    shortestPath: [],
  };
}
