'use client';

import React from 'react';

interface StatsProps {
  generation: number;
  population: number;
  births: number;
  deaths: number;
}

const Stats: React.FC<StatsProps> = ({ generation, population, births, deaths }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Statistics</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-gray-400">Generation</p>
          <p className="text-2xl font-bold">{generation}</p>
        </div>
        <div>
          <p className="text-gray-400">Population</p>
          <p className="text-2xl font-bold">{population}</p>
        </div>
        <div>
          <p className="text-gray-400">Births</p>
          <p className="text-2xl font-bold text-green-500">{births}</p>
        </div>
        <div>
          <p className="text-gray-400">Deaths</p>
          <p className="text-2xl font-bold text-red-500">{deaths}</p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
