'use client';

import React from 'react';

interface GridProps {
  grid: number[][];
  cellSize: number;
  toggleCell: (row: number, col: number) => void;
}

const Grid: React.FC<GridProps> = ({ grid, cellSize, toggleCell }) => {
  return (
    <div
      className="grid border border-gray-700"
      style={{
        gridTemplateColumns: `repeat(${grid[0].length}, ${cellSize}px)`,
      }}
    >
      {grid.map((rows, i) =>
        rows.map((col, j) => (
          <div
            key={`${i}-${j}`}
            onClick={() => toggleCell(i, j)}
            className="border border-gray-800 hover:bg-gray-600"
            style={{
              width: `${cellSize}px`,
              height: `${cellSize}px`,
              backgroundColor: grid[i][j] ? 'var(--primary-color)' : undefined,
            }}
          />
        ))
      )}
    </div>
  );
};

export default Grid;
