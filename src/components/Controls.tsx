'use client';

import React from 'react';
import { presetPatterns } from '@/lib/gameOfLife';

interface ControlsProps {
  isRunning: boolean;
  speed: number;
  cellSize: number;
  rows: number;
  cols: number;
  playPause: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  randomize: () => void;
  clear: () => void;
  setSpeed: (speed: number) => void;
  setCellSize: (size: number) => void;
  setRows: (rows: number) => void;
  setCols: (cols: number) => void;
  placePattern: (patternName: string) => void;
}

const Controls: React.FC<ControlsProps> = (props) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg space-y-4">
      <h2 className="text-xl font-bold">Controls</h2>

      <div className="flex space-x-2">
        <button onClick={props.playPause} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          {props.isRunning ? 'Pause' : 'Play'}
        </button>
        <button onClick={props.stepBackward} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
          Prev
        </button>
        <button onClick={props.stepForward} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
          Next
        </button>
      </div>

      <div className="space-y-2">
        <label htmlFor="speed" className="block">Speed: {props.speed}x</label>
        <input
          type="range"
          id="speed"
          min="0.5"
          max="10"
          step="0.5"
          value={props.speed}
          onChange={(e) => props.setSpeed(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="flex space-x-2">
        <button onClick={props.randomize} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
          Random
        </button>
        <button onClick={props.clear} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
          Clear
        </button>
      </div>

      <div>
        <label htmlFor="patterns" className="block">Preset Patterns</label>
        <select
          id="patterns"
          onChange={(e) => props.placePattern(e.target.value)}
          className="bg-gray-700 text-white p-2 rounded w-full"
        >
          <option value="">Select a pattern</option>
          {Object.keys(presetPatterns).map((pattern) => (
            <option key={pattern} value={pattern}>
              {pattern.charAt(0).toUpperCase() + pattern.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="rows" className="block">Rows: {props.rows}</label>
          <input
            type="range"
            id="rows"
            min="10"
            max="100"
            value={props.rows}
            onChange={(e) => props.setRows(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label htmlFor="cols" className="block">Cols: {props.cols}</label>
          <input
            type="range"
            id="cols"
            min="10"
            max="100"
            value={props.cols}
            onChange={(e) => props.setCols(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label htmlFor="cellSize" className="block">Cell Size: {props.cellSize}px</label>
          <input
            type="range"
            id="cellSize"
            min="5"
            max="20"
            value={props.cellSize}
            onChange={(e) => props.setCellSize(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Controls;
