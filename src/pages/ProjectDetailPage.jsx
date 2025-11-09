import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppState } from '../context/StateContext';
import { TaskList } from '../components/tasks/TaskList';
import { AddTaskForm } from '../components/tasks/AddTaskForm';
import { ArrowLeft } from 'lucide-react';

function ProjectDetailPage() {
  const { projectId } = useParams();
  const { state } = useAppState();
  const { projects, tasks, users } = state;

  const project = projects.find((p) => p.id === projectId);
  const projectTasks = tasks.filter((t) => t.projectId === projectId);

  if (!project) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to all projects
      </Link>
      
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
        <AddTaskForm projectId={projectId} users={users} />
      </div>

      <TaskList tasks={projectTasks} users={users} />
    </div>
  );
}

export default ProjectDetailPage;