import React, { useState, useEffect, useCallback, useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Sun, Moon, Sparkles, BookOpen } from 'lucide-react';

import Grid from './components/Grid';
import Controls from './components/Controls';
import Statistics from './components/Statistics';
import ComparisonTable from './components/ComparisonTable';
import AlgorithmInfo from './components/AlgorithmInfo';

import { bfs } from './algorithms/bfs';
import { dfs } from './algorithms/dfs';
import { dijkstra } from './algorithms/dijkstra';
import { astar } from './algorithms/astar';

import {
  ROWS,
  COLS,
  createInitialGrid,
  createNode,
  getNodesInShortestPathOrder
} from './utils/helpers';
import {
  generateRandomMaze,
  generateRecursiveDivisionMaze
} from './utils/mazeGenerator';

function App() {
  const [startNode, setStartNode] = useState({ row: 10, col: 10 });
  const [endNode, setEndNode] = useState({ row: 10, col: 30 });
  const [grid, setGrid] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('dijkstra');
  const [speed, setSpeed] = useState(25); // Animation delay in ms
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // Mouse drag states
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [isMovingStart, setIsMovingStart] = useState(false);
  const [isMovingEnd, setIsMovingEnd] = useState(false);
  const [wallDrawMode, setWallDrawMode] = useState(true); // true = draw walls, false = erase walls

  // Statistics State
  const [statistics, setStatistics] = useState({
    algorithmName: '',
    executionTime: 0,
    nodesVisited: 0,
    pathLength: 0,
  });

  // Comparison State
  const [comparisonData, setComparisonData] = useState([]);

  // Refs for animation timeout tracking so we can cancel if reset
  const timeoutsRef = useRef([]);

  // Initialize Grid & Event Listeners
  useEffect(() => {
    resetGrid();
    // Set theme
    document.documentElement.classList.add('dark');

    const handleGlobalMouseUp = () => {
      setMouseIsPressed(false);
      setIsMovingStart(false);
      setIsMovingEnd(false);
    };
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (darkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  // Reset or clear utilities
  const resetGrid = () => {
    clearTimeouts();
    const initialGrid = createInitialGrid(startNode, endNode);
    setGrid(initialGrid);
    resetStatistics();
    setComparisonData([]);
    clearDOMNodeClasses();
  };

  const clearWalls = () => {
    clearTimeouts();
    const newGrid = grid.map((row) =>
      row.map((node) => ({
        ...node,
        isWall: false,
        isVisited: false,
        isShortestPath: false,
        distance: Infinity,
        gScore: Infinity,
        fScore: Infinity,
        previousNode: null,
      }))
    );
    setGrid(newGrid);
    resetStatistics();
    setComparisonData([]);
    clearDOMNodeClasses();
  };

  const clearPath = () => {
    clearTimeouts();
    const newGrid = grid.map((row) =>
      row.map((node) => ({
        ...node,
        isVisited: false,
        isShortestPath: false,
        distance: Infinity,
        gScore: Infinity,
        fScore: Infinity,
        previousNode: null,
      }))
    );
    setGrid(newGrid);
    resetStatistics();
    clearDOMNodeClasses();
  };

  const resetStatistics = () => {
    setStatistics({
      algorithmName: '',
      executionTime: 0,
      nodesVisited: 0,
      pathLength: 0,
    });
  };

  const clearTimeouts = () => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
    setIsVisualizing(false);
  };

  const clearDOMNodeClasses = () => {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const nodeEl = document.getElementById(`node-${r}-${c}`);
        if (nodeEl) {
          nodeEl.classList.remove('node-visited', 'node-shortest-path');
        }
      }
    }
  };

  // Drag and Drop Grid Event Handlers
  const handleMouseDown = useCallback((row, col) => {
    if (isVisualizing) return;
    setMouseIsPressed(true);

    const node = grid[row][col];
    if (node.isStart) {
      setIsMovingStart(true);
    } else if (node.isEnd) {
      setIsMovingEnd(true);
    } else {
      // Toggle Wall Mode: if cell is already a wall, we are ERASING. Otherwise, we are DRAWING.
      const isCurrentlyWall = node.isWall;
      setWallDrawMode(!isCurrentlyWall);
      
      const newGrid = grid.map((r) =>
        r.map((n) => (n.row === row && n.col === col ? { ...n, isWall: !isCurrentlyWall } : n))
      );
      setGrid(newGrid);
    }
  }, [grid, isVisualizing]);

  const handleMouseEnter = useCallback((row, col) => {
    if (isVisualizing || !mouseIsPressed) return;

    if (isMovingStart) {
      // Don't overlap with end node or walls
      if (grid[row][col].isEnd || grid[row][col].isWall) return;
      setStartNode({ row, col });
      const newGrid = grid.map((r) =>
        r.map((n) => ({
          ...n,
          isStart: n.row === row && n.col === col,
        }))
      );
      setGrid(newGrid);
    } else if (isMovingEnd) {
      // Don't overlap with start node or walls
      if (grid[row][col].isStart || grid[row][col].isWall) return;
      setEndNode({ row, col });
      const newGrid = grid.map((r) =>
        r.map((n) => ({
          ...n,
          isEnd: n.row === row && n.col === col,
        }))
      );
      setGrid(newGrid);
    } else {
      // Draw/Erase Walls
      const newGrid = grid.map((r) =>
        r.map((n) => (n.row === row && n.col === col ? { ...n, isWall: wallDrawMode } : n))
      );
      setGrid(newGrid);
    }
  }, [grid, mouseIsPressed, isMovingStart, isMovingEnd, wallDrawMode, isVisualizing]);

  const handleMouseUp = useCallback(() => {
    setMouseIsPressed(false);
    setIsMovingStart(false);
    setIsMovingEnd(false);
  }, []);

  // Randomize Start/End Coordinates
  const randomizeStartEnd = () => {
    if (isVisualizing) return;
    clearPath();

    let newStartRow, newStartCol, newEndRow, newEndCol;

    // Generate distinct coordinates
    do {
      newStartRow = Math.floor(Math.random() * ROWS);
      newStartCol = Math.floor(Math.random() * COLS);
      newEndRow = Math.floor(Math.random() * ROWS);
      newEndCol = Math.floor(Math.random() * COLS);
    } while (
      (newStartRow === newEndRow && newStartCol === newEndCol) ||
      grid[newStartRow][newStartCol].isWall ||
      grid[newEndRow][newEndCol].isWall
    );

    setStartNode({ row: newStartRow, col: newStartCol });
    setEndNode({ row: newEndRow, col: newEndCol });

    const newGrid = grid.map((r) =>
      r.map((n) => ({
        ...n,
        isStart: n.row === newStartRow && n.col === newStartCol,
        isEnd: n.row === newEndRow && n.col === newEndCol,
      }))
    );
    setGrid(newGrid);
  };

  // Run selected pathfinding algorithm
  const runAlgorithm = (algoType) => {
    switch (algoType) {
      case 'bfs':
        return bfs(grid, startNode, endNode);
      case 'dfs':
        return dfs(grid, startNode, endNode);
      case 'astar':
        return astar(grid, startNode, endNode);
      case 'dijkstra':
      default:
        return dijkstra(grid, startNode, endNode);
    }
  };

  // Animate pathfinding search and shortest path
  const animateAlgorithm = (visitedNodesInOrder, shortestPath, algoName, runTime) => {
    setIsVisualizing(true);
    clearDOMNodeClasses();

    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === visitedNodesInOrder.length) {
        const t = setTimeout(() => {
          animateShortestPath(shortestPath, algoName, runTime, visitedNodesInOrder.length);
        }, speed * i);
        timeoutsRef.current.push(t);
        return;
      }

      const node = visitedNodesInOrder[i];
      if (node.isStart || node.isEnd) continue;

      const t = setTimeout(() => {
        const nodeEl = document.getElementById(`node-${node.row}-${node.col}`);
        if (nodeEl) nodeEl.classList.add('node-visited');
      }, speed * i);
      timeoutsRef.current.push(t);
    }
  };

  const animateShortestPath = (shortestPath, algoName, runTime, visitedCount) => {
    for (let i = 0; i < shortestPath.length; i++) {
      const node = shortestPath[i];
      if (node.isStart || node.isEnd) continue;

      const t = setTimeout(() => {
        const nodeEl = document.getElementById(`node-${node.row}-${node.col}`);
        if (nodeEl) nodeEl.classList.add('node-shortest-path');
      }, 50 * i); // Fix shortest path animation speed at standard 50ms for visual delight
      timeoutsRef.current.push(t);
    }

    const t = setTimeout(() => {
      // Sync grid React state when visualizer finishes
      const visitedSet = new Set(shortestPath.map((n) => `${n.row}-${n.col}`));
      const visitedNodesSet = new Set(
        grid.map((r, ri) => r.map((c, ci) => ({ r: ri, c: ci })))
      ); // Placeholder for fast lookup

      const newGrid = grid.map((row) =>
        row.map((node) => {
          const isVisitedNode =
            grid.length > 0 &&
            (node.isStart ||
              node.isEnd ||
              document
                .getElementById(`node-${node.row}-${node.col}`)
                ?.classList.contains('node-visited'));

          const isShortestPathNode =
            grid.length > 0 &&
            (node.isStart ||
              node.isEnd ||
              document
                .getElementById(`node-${node.row}-${node.col}`)
                ?.classList.contains('node-shortest-path'));

          return {
            ...node,
            isVisited: isVisitedNode,
            isShortestPath: isShortestPathNode,
          };
        })
      );

      setGrid(newGrid);
      setIsVisualizing(false);

      // Set stats
      setStatistics({
        algorithmName: algoName,
        executionTime: runTime,
        nodesVisited: visitedCount,
        pathLength: shortestPath.length,
      });
    }, 50 * shortestPath.length);
    timeoutsRef.current.push(t);
  };

  const handleVisualize = () => {
    if (isVisualizing) return;
    clearPath();

    const algoNameMap = {
      dijkstra: "Dijkstra's Algorithm",
      astar: 'A* Search (Heuristic)',
      bfs: 'Breadth First Search (BFS)',
      dfs: 'Depth First Search (DFS)',
    };

    const startTime = performance.now();
    const { visitedNodesInOrder, shortestPath } = runAlgorithm(selectedAlgorithm);
    const endTime = performance.now();
    const runTime = endTime - startTime;

    animateAlgorithm(
      visitedNodesInOrder,
      shortestPath,
      algoNameMap[selectedAlgorithm],
      runTime
    );
  };

  // Synchronously evaluate all algorithms on current board for the comparison dashboard
  const handleCompare = () => {
    if (isVisualizing) return;
    clearPath();

    const algorithmsList = [
      { key: 'dijkstra', name: "Dijkstra's Algorithm" },
      { key: 'astar', name: 'A* Search (Heuristic)' },
      { key: 'bfs', name: 'Breadth First Search (BFS)' },
      { key: 'dfs', name: 'Depth First Search (DFS)' },
    ];

    const results = algorithmsList.map((algo) => {
      const startTime = performance.now();
      let res;
      if (algo.key === 'bfs') res = bfs(grid, startNode, endNode);
      else if (algo.key === 'dfs') res = dfs(grid, startNode, endNode);
      else if (algo.key === 'astar') res = astar(grid, startNode, endNode);
      else res = dijkstra(grid, startNode, endNode);
      const endTime = performance.now();

      return {
        name: algo.name,
        executionTime: endTime - startTime,
        nodesVisited: res.visitedNodesInOrder.length,
        pathLength: res.shortestPath.length,
      };
    });

    setComparisonData(results);

    // After gathering results, also trigger visualizer for the currently selected one
    handleVisualize();
  };

  // Generate Maze & animate placing walls
  const handleGenerateMaze = (type) => {
    if (isVisualizing) return;
    clearWalls();

    let wallsToAnimate = [];
    if (type === 'random') {
      wallsToAnimate = generateRandomMaze(grid, startNode, endNode, 0.3);
    } else if (type === 'recursive') {
      wallsToAnimate = generateRecursiveDivisionMaze(grid, startNode, endNode);
    }

    setIsVisualizing(true);

    for (let i = 0; i <= wallsToAnimate.length; i++) {
      if (i === wallsToAnimate.length) {
        const t = setTimeout(() => {
          // Sync grid React state when visualizer finishes
          const wallCoordsSet = new Set(wallsToAnimate.map((w) => `${w.row}-${w.col}`));
          const newGrid = grid.map((row) =>
            row.map((node) => ({
              ...node,
              isWall: wallCoordsSet.has(`${node.row}-${node.col}`),
            }))
          );
          setGrid(newGrid);
          setIsVisualizing(false);
        }, 10 * i);
        timeoutsRef.current.push(t);
        return;
      }

      const wall = wallsToAnimate[i];
      const t = setTimeout(() => {
        const nodeEl = document.getElementById(`node-${wall.row}-${wall.col}`);
        if (nodeEl) nodeEl.classList.add('node-wall');
      }, 10 * i); // Fast speed of 10ms for maze building animation
      timeoutsRef.current.push(t);
    }
  };

  // Export results as PDF
  const handleExportPDF = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    doc.setFillColor(30, 41, 59); // Dark slate header
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('Pathfinding Visualizer Report', 20, 25);

    doc.setFontSize(10);
    doc.setTextColor(200, 200, 200);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 32);

    // Main section
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16);
    doc.text('Current Search Metrics', 20, 55);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Selected Algorithm: ${statistics.algorithmName || selectedAlgorithm}`, 20, 65);
    doc.text(`Execution Time: ${statistics.executionTime.toFixed(2)} ms`, 20, 72);
    doc.text(`Nodes Visited: ${statistics.nodesVisited}`, 20, 79);
    doc.text(`Path Length: ${statistics.pathLength > 0 ? statistics.pathLength : 'N/A'}`, 20, 86);
    doc.text(`Grid Dimensions: ${ROWS} rows x ${COLS} columns (${ROWS * COLS} cells)`, 20, 93);

    // Draw a divider
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 105, 190, 105);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('Comparison Table', 20, 120);

    if (comparisonData.length > 0) {
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setFillColor(248, 250, 252);
      doc.rect(20, 130, 170, 8, 'F');
      
      doc.text('Algorithm', 22, 135);
      doc.text('Time Taken', 75, 135);
      doc.text('Nodes Visited', 115, 135);
      doc.text('Path Length', 155, 135);

      doc.setFont('helvetica', 'normal');
      comparisonData.forEach((row, index) => {
        const yPos = 145 + index * 10;
        doc.line(20, yPos - 7, 190, yPos - 7);
        doc.text(row.name, 22, yPos);
        doc.text(`${row.executionTime.toFixed(2)} ms`, 75, yPos);
        doc.text(String(row.nodesVisited), 115, yPos);
        doc.text(row.pathLength > 0 ? String(row.pathLength) : 'N/A', 155, yPos);
      });
    } else {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(11);
      doc.setTextColor(100, 100, 100);
      doc.text('No comparison data generated. Please trigger "Compare Algorithms" to print table.', 20, 135);
    }

    doc.save('Pathfinding-Algorithm-Visualizer-Report.pdf');
  };

  // Capture screenshot as image download
  const handleExportScreenshot = () => {
    const captureArea = document.getElementById('grid-capture-area');
    if (!captureArea) return;

    html2canvas(captureArea, {
      backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
      scale: 2, // Retain sharp details
    }).then((canvas) => {
      const link = document.createElement('a');
      link.download = 'pathfinding-grid.png';
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 glass-panel border-b px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight leading-none text-slate-900 dark:text-white m-0">
              Antigravity
            </h1>
            <span className="text-[10px] font-bold text-violet-500 uppercase tracking-widest leading-none">
              Pathfinding Visualizer
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Instructions box */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Tip: Drag start/end nodes on grid to reposition</span>
          </div>

          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-250 dark:hover:bg-slate-850 active:scale-95 transition-all text-slate-600 dark:text-slate-300"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-violet-500" />}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="container mx-auto py-8">
        <Controls
          selectedAlgorithm={selectedAlgorithm}
          setSelectedAlgorithm={setSelectedAlgorithm}
          speed={speed}
          setSpeed={setSpeed}
          isVisualizing={isVisualizing}
          onVisualize={handleVisualize}
          onCompare={handleCompare}
          onClearWalls={clearWalls}
          onClearPath={clearPath}
          onResetGrid={resetGrid}
          onGenerateMaze={handleGenerateMaze}
          onRandomizeStartEnd={randomizeStartEnd}
          onExportPDF={handleExportPDF}
          onExportScreenshot={handleExportScreenshot}
        />

        <Statistics
          algorithmName={statistics.algorithmName || null}
          executionTime={statistics.executionTime}
          nodesVisited={statistics.nodesVisited}
          pathLength={statistics.pathLength}
          totalCells={ROWS * COLS}
        />

        {/* Capture block containing stats and grid for screenshot */}
        <div id="grid-capture-area" className="w-full max-w-6xl mx-auto my-4 p-4 rounded-3xl">
          <Grid
            grid={grid}
            onMouseDown={handleMouseDown}
            onMouseEnter={handleMouseEnter}
            onMouseUp={handleMouseUp}
          />
        </div>

        <ComparisonTable comparisonData={comparisonData} />

        <AlgorithmInfo />
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-slate-400 dark:text-slate-600 border-t border-slate-100 dark:border-slate-900 mt-12 bg-white/20 dark:bg-slate-950/20 backdrop-blur-md">
        <p>Pathfinding Visualizer Project • Designed for DAA Viva Reference</p>
      </footer>
    </div>
  );
}

export default App;
