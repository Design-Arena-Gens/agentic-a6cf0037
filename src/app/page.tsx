'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Grid from '@/components/Grid';
import Controls from '@/components/Controls';
import Stats from '@/components/Stats';
import {
  createGrid,
  randomizeGrid,
  nextGeneration,
  getPopulation,
  presetPatterns,
  placePattern,
} from '@/lib/gameOfLife';

const Home: React.FC = () => {
  const [rows, setRows] = useState(30);
  const [cols, setCols] = useState(50);
  const [grid, setGrid] = useState(() => createGrid(rows, cols));
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [cellSize, setCellSize] = useState(15);
  const [generation, setGeneration] = useState(0);
  const [population, setPopulation] = useState(0);
  const [births, setBirths] = useState(0);
  const [deaths, setDeaths] = useState(0);
  const [history, setHistory] = useState<number[][][]>([grid]);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const runningRef = useRef(isRunning);
  runningRef.current = isRunning;

  const runSimulation = useCallback(() => {
    if (!runningRef.current) {
      return;
    }

    setGrid((g) => {
      const { newGrid, births: newBirths, deaths: newDeaths } = nextGeneration(g);
      setBirths(newBirths);
      setDeaths(newDeaths);
      setHistory((h) => [...h.slice(0, generation + 1), newGrid]);
      return newGrid;
    });
    setGeneration((g) => g + 1);

    setTimeout(runSimulation, 1000 / speed);
  }, [speed, generation]);

  useEffect(() => {
    if (isRunning) {
      runSimulation();
    }
  }, [isRunning, runSimulation]);

  useEffect(() => {
    setPopulation(getPopulation(grid));
  }, [grid]);

  useEffect(() => {
    const newGrid = createGrid(rows, cols);
    setGrid(newGrid);
    setHistory([newGrid]);
    setGeneration(0);
  }, [rows, cols]);

  const toggleCell = (row: number, col: number) => {
    const newGrid = grid.map((arr) => [...arr]);
    newGrid[row][col] = grid[row][col] ? 0 : 1;
    setGrid(newGrid);
    setHistory((h) => [...h.slice(0, generation + 1), newGrid]);
  };

  const playPause = () => {
    setIsRunning(!isRunning);
  };

  const stepForward = () => {
    if (generation < history.length - 1) {
      setGeneration(g => g + 1);
      setGrid(history[generation + 1]);
    } else {
      const { newGrid, births: newBirths, deaths: newDeaths } = nextGeneration(grid);
      setBirths(newBirths);
      setDeaths(newDeaths);
      setGrid(newGrid);
      setHistory((h) => [...h, newGrid]);
      setGeneration(g => g + 1);
    }
  };

  const stepBackward = () => {
    if (generation > 0) {
      setGeneration(g => g - 1);
      setGrid(history[generation - 1]);
    }
  };

  const randomize = () => {
    const newGrid = randomizeGrid(createGrid(rows, cols));
    setGrid(newGrid);
    setHistory([newGrid]);
    setGeneration(0);
  };

  const clear = () => {
    const newGrid = createGrid(rows, cols);
    setGrid(newGrid);
    setHistory([newGrid]);
    setGeneration(0);
    setIsRunning(false);
  };

  const handlePlacePattern = (patternName: string) => {
    if (!patternName) return;
    const pattern = presetPatterns[patternName];
    const newGrid = placePattern(grid, pattern, Math.floor(rows / 2), Math.floor(cols / 2));
    setGrid(newGrid);
    setHistory((h) => [...h.slice(0, generation + 1), newGrid]);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''} bg-gray-900 text-white`}>
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold text-center mb-8" style={{ color: 'var(--primary-color)' }}>
          Conway&apos;s Game of Life
        </h1>
        <div className="flex justify-end mb-4">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Grid grid={grid} cellSize={cellSize} toggleCell={toggleCell} />
          </div>
          <div className="space-y-8">
            <Controls
              isRunning={isRunning}
              speed={speed}
              cellSize={cellSize}
              rows={rows}
              cols={cols}
              playPause={playPause}
              stepForward={stepForward}
              stepBackward={stepBackward}
              randomize={randomize}
              clear={clear}
              setSpeed={setSpeed}
              setCellSize={setCellSize}
              setRows={setRows}
              setCols={setCols}
              placePattern={handlePlacePattern}
            />
            <Stats
              generation={generation}
              population={population}
              births={births}
              deaths={deaths}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;