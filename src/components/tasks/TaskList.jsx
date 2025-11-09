import React from 'react';
import { TaskItem } from './TaskItem';

export function TaskList({ tasks, users }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center text-gray-500 p-8 bg-white rounded-lg shadow">
        No tasks for this project yet.
      </div>
    );
  }

  // Create a quick lookup map for user names
  const userMap = users.reduce((acc, user) => {
    acc[user.id] = user.name;
    return acc;
  }, {});

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <ul className="divide-y divide-gray-200">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            assignedUserName={userMap[task.assignedTo] || 'Unassigned'}
          />
        ))}
      </ul>
    </div>
  );
}