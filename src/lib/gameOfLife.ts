export const createGrid = (rows: number, cols: number): number[][] => {
  const grid = [];
  for (let i = 0; i < rows; i++) {
    grid.push(Array.from(Array(cols), () => 0));
  }
  return grid;
};

export const randomizeGrid = (grid: number[][]): number[][] => {
  const newGrid = grid.map(row => [...row]);
  for (let i = 0; i < newGrid.length; i++) {
    for (let j = 0; j < newGrid[i].length; j++) {
      newGrid[i][j] = Math.random() > 0.7 ? 1 : 0;
    }
  }
  return newGrid;
};

export const nextGeneration = (grid: number[][]): { newGrid: number[][], births: number, deaths: number } => {
  const newGrid = grid.map(arr => [...arr]);
  let births = 0;
  let deaths = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      const neighbors = countNeighbors(grid, i, j);
      if (grid[i][j] === 1 && (neighbors < 2 || neighbors > 3)) {
        newGrid[i][j] = 0;
        deaths++;
      } else if (grid[i][j] === 0 && neighbors === 3) {
        newGrid[i][j] = 1;
        births++;
      }
    }
  }

  return { newGrid, births, deaths };
};

const countNeighbors = (grid: number[][], x: number, y: number): number => {
  let sum = 0;
  for (let i = -1; i < 2; i++) {
    for (let j = -1; j < 2; j++) {
      if (i === 0 && j === 0) continue;
      const row = (x + i + grid.length) % grid.length;
      const col = (y + j + grid[0].length) % grid[0].length;
      sum += grid[row][col];
    }
  }
  return sum;
};

export const getPopulation = (grid: number[][]): number => {
  return grid.reduce((acc, row) => acc + row.reduce((acc, cell) => acc + cell, 0), 0);
};

export const presetPatterns: { [key: string]: number[][] } = {
  glider: [
    [0, 1, 0],
    [0, 0, 1],
    [1, 1, 1],
  ],
  oscillator: [
    [1, 1, 1],
  ],
  spaceship: [
    [0, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [1, 0, 0, 1, 0],
  ],
};

export const placePattern = (grid: number[][], pattern: number[][], row: number, col: number): number[][] => {
  const newGrid = grid.map(arr => [...arr]);
  for (let i = 0; i < pattern.length; i++) {
    for (let j = 0; j < pattern[i].length; j++) {
      if (pattern[i][j] === 1) {
        const newRow = row + i;
        const newCol = col + j;
        if (newRow < newGrid.length && newCol < newGrid[0].length) {
          newGrid[newRow][newCol] = 1;
        }
      }
    }
  }
  return newGrid;
};
