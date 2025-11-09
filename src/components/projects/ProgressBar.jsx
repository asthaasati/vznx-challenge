import React from 'react';

export function ProgressBar({ percent }) {
  const color = percent === 100 ? 'bg-green-500' : 'bg-blue-600';

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div
        className={`${color} h-2.5 rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${percent}%` }}
      ></div>
    </div>
  );
}