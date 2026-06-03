/**
 * Helper utility functions for the Pathfinding Visualizer.
 */

export const ROWS = 20;
export const COLS = 40;

/**
 * Creates the initial grid state.
 */
export const createInitialGrid = (startNode = { row: 10, col: 10 }, endNode = { row: 10, col: 30 }) => {
  const grid = [];
  for (let row = 0; row < ROWS; row++) {
    const currentRow = [];
    for (let col = 0; col < COLS; col++) {
      currentRow.push(createNode(row, col, startNode, endNode));
    }
    grid.push(currentRow);
  }
  return grid;
};

/**
 * Creates a single node object with its default state properties.
 */
export const createNode = (row, col, startNode, endNode) => {
  return {
    row,
    col,
    isStart: row === startNode.row && col === startNode.col,
    isEnd: row === endNode.row && col === endNode.col,
    isWall: false,
    isVisited: false,
    distance: Infinity,
    gScore: Infinity,
    fScore: Infinity,
    previousNode: null,
  };
};

/**
 * Gets all valid orthogonal neighbors of a node.
 */
export const getNeighbors = (node, grid) => {
  const neighbors = [];
  const { row, col } = node;

  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < ROWS - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < COLS - 1) neighbors.push(grid[row][col + 1]);

  return neighbors;
};

/**
 * Reconstructs the shortest path by backtracking from the end node.
 */
export const getNodesInShortestPathOrder = (endNode) => {
  const nodesInShortestPathOrder = [];
  let currentNode = endNode;
  while (currentNode !== null) {
    // Unshift to reverse the order (start to end)
    nodesInShortestPathOrder.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return nodesInShortestPathOrder;
};

/**
 * Sleep helper for handling delays.
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
