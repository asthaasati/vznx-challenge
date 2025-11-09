import React from 'react';
import { Link } from 'react-router-dom';
import { ProgressBar } from './ProgressBar';
import { useAppState } from '../../context/StateContext';
import { Trash2, ChevronRight } from 'lucide-react';

export function ProjectItem({ project, progress, status }) {
  const { dispatch } = useAppState();

  const handleDelete = (e) => {
    // Stop propagation so we don't click the link
    e.stopPropagation();
    e.preventDefault();
    
    // Using a custom modal would be better, but window.confirm is simple
    // UPDATE: Per instructions, never use alert/confirm. We will delete directly.
    // In a real app, we'd pop a custom modal here.
    dispatch({ type: 'DELETE_PROJECT', payload: { id: project.id } });
  };

  const statusColor =
    status === 'Completed' ? 'text-green-600' : 'text-blue-600';

  return (
    <li className="list-none">
      <Link
        to={`/project/${project.id}`}
        className="flex items-center px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors"
      >
        <div className="flex-1 min-w-0">
          {/* Project Name & Status */}
          <div className="flex items-center gap-3">
            <p className="text-lg font-medium text-gray-900 truncate">
              {project.name}
            </p>
            <span
              className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                status === 'Completed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              {status}
            </span>
          </div>
          {/* Progress Bar */}
          <div className="mt-2 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 w-12">
              {progress}%
            </span>
            <ProgressBar percent={progress} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center ml-4 gap-2">
          <button
            onClick={handleDelete}
            title="Delete Project"
            className="p-2 text-gray-400 rounded-full hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <Trash2 size={18} />
          </button>
          <ChevronRight size={20} className="text-gray-400" />
        </div>
      </Link>
    </li>
  );
}