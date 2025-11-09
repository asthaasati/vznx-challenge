import React from 'react';
import { CapacityBar } from './CapacityBar';

export function TeamMemberItem({ user, taskCount, maxCapacity }) {
  const avatarUrl = `https://api.dicebear.com/8.x/avataaars-neutral/svg?seed=${user.name}`;
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center space-x-4">
        <img src={avatarUrl} alt={user.name} className="h-16 w-16 rounded-full bg-gray-200" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
          <p className="text-gray-600">
            {taskCount} {taskCount === 1 ? 'active task' : 'active tasks'}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Capacity</span>
          <span>{taskCount} / {maxCapacity}</span>
        </div>
        <CapacityBar count={taskCount} max={maxCapacity} />
      </div>
    </div>
  );
}