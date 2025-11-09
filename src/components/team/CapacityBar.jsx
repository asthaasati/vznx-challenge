import React from 'react';

// This component shows the bonus color logic
export function CapacityBar({ count, max }) {
  const percent = max > 0 ? (count / max) * 100 : 0;

  let colorClass = 'bg-green-500'; // Low capacity
  if (percent > 50) {
    colorClass = 'bg-orange-500'; // Medium capacity
  }
  if (percent > 80) {
    colorClass = 'bg-red-500'; // High capacity
  }

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div
        className={`${colorClass} h-2.5 rounded-full transition-all duration-300 ease-out`}
        style={{ width: `${percent > 100 ? 100 : percent}%` }}
      ></div>
    </div>
  );
}