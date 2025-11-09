import React from 'react';
import { useAppState } from '../../context/StateContext';
import { Trash2 } from 'lucide-react';

export function TaskItem({ task, assignedUserName }) {
  const { dispatch } = useAppState();

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_TASK', payload: { id: task.id } });
  };
  
  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: { id: task.id } });
  };

  return (
    <li className="flex items-center justify-between px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.isComplete}
          onChange={handleToggle}
          className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <div className="flex flex-col">
          <span
            className={`text-base text-gray-900 ${
              task.isComplete ? 'line-through text-gray-500' : ''
            }`}
          >
            {task.name}
          </span>
          <span className="text-sm text-gray-500">{assignedUserName}</span>
        </div>
      </div>
      <button
        onClick={handleDelete}
        title="Delete Task"
        className="p-2 text-gray-400 rounded-full hover:bg-red-100 hover:text-red-600 focus:outline-none"
      >
        <Trash2 size={16} />
      </button>
    </li>
  );
}