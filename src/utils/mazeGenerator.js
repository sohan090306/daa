import { ROWS, COLS } from './helpers';

/**
 * Generates walls randomly across the grid with a default density (e.g. 30%).
 * Returns an array of node coordinates representing walls to animate.
 */
export function generateRandomMaze(grid, startNode, endNode, density = 0.3) {
  const wallsToAnimate = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      // Don't place walls on start or end nodes
      if (
        (r === startNode.row && c === startNode.col) ||
        (r === endNode.row && c === endNode.col)
      ) {
        continue;
      }

      if (Math.random() < density) {
        wallsToAnimate.push({ row: r, col: c });
      }
    }
  }

  // Shuffle slightly for random build visual effect
  return wallsToAnimate.sort(() => Math.random() - 0.5);
}

/**
 * Recursive Division Maze Generator.
 * Divides the chamber with a wall and leaves a single passage.
 * Returns an array of wall coordinates in the order they are created (for animation).
 */
export function generateRecursiveDivisionMaze(grid, startNode, endNode) {
  const wallsToAnimate = [];

  // Initialize with outer boundary walls if desired, or let recursive division fill the empty board.
  // To keep it simple and clean, we'll divide the grid space:
  divide(0, ROWS - 1, 0, COLS - 1, chooseOrientation(ROWS, COLS), wallsToAnimate, startNode, endNode);

  return wallsToAnimate;
}

function chooseOrientation(width, height) {
  if (width < height) {
    return 'horizontal';
  } else if (height < width) {
    return 'vertical';
  } else {
    return Math.random() < 0.5 ? 'horizontal' : 'vertical';
  }
}

function divide(rowStart, rowEnd, colStart, colEnd, orientation, wallsToAnimate, startNode, endNode) {
  if (rowEnd - rowStart < 2 || colEnd - colStart < 2) {
    return;
  }

  const isHorizontal = orientation === 'horizontal';

  // Where will we build the wall?
  let wallRow = isHorizontal
    ? Math.floor(randomInt(rowStart + 1, rowEnd - 1) / 2) * 2
    : null;
  let wallCol = !isHorizontal
    ? Math.floor(randomInt(colStart + 1, colEnd - 1) / 2) * 2
    : null;

  // Where will the passage be?
  const passageRow = isHorizontal ? null : randomInt(rowStart, rowEnd);
  const passageCol = isHorizontal ? randomInt(colStart, colEnd) : null;

  // Direction of wall
  const dRow = isHorizontal ? 0 : 1;
  const dCol = isHorizontal ? 1 : 0;

  // Length of wall
  const length = isHorizontal ? colEnd - colStart + 1 : rowEnd - rowStart + 1;

  // Starting position of wall
  let r = isHorizontal ? wallRow : rowStart;
  let c = isHorizontal ? colStart : wallCol;

  for (let i = 0; i < length; i++) {
    if (r !== passageRow && c !== passageCol) {
      // Do not block the start or end nodes
      if (
        !(r === startNode.row && c === startNode.col) &&
        !(r === endNode.row && c === endNode.col)
      ) {
        wallsToAnimate.push({ row: r, col: c });
      }
    }
    r += dRow;
    c += dCol;
  }

  // Recursive calls
  if (isHorizontal) {
    // Top section
    divide(rowStart, wallRow - 1, colStart, colEnd, chooseOrientation(wallRow - rowStart, colEnd - colStart), wallsToAnimate, startNode, endNode);
    // Bottom section
    divide(wallRow + 1, rowEnd, colStart, colEnd, chooseOrientation(rowEnd - wallRow, colEnd - colStart), wallsToAnimate, startNode, endNode);
  } else {
    // Left section
    divide(rowStart, rowEnd, colStart, wallCol - 1, chooseOrientation(rowEnd - rowStart, wallCol - colStart), wallsToAnimate, startNode, endNode);
    // Right section
    divide(rowStart, rowEnd, wallCol + 1, colEnd, chooseOrientation(rowEnd - rowStart, colEnd - wallCol), wallsToAnimate, startNode, endNode);
  }
}

// Helper to get random integer between min and max (inclusive)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
