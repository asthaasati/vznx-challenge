import React, { useState } from 'react';
import { useAppState } from '../../context/StateContext';
import { Plus } from 'lucide-react';

export function AddProjectForm() {
  const [name, setName] = useState('');
  const { dispatch } = useAppState();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch({ type: 'ADD_PROJECT', payload: { name } });
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New project name..."
        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <Plus size={16} />
        Add
      </button>
    </form>
  );
}