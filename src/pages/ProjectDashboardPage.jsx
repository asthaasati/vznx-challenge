import React from 'react';
import { ProjectList } from '../components/projects/ProjectList';
import { AddProjectForm } from '../components/projects/AddProjectForm';
import { useAppState } from '../context/StateContext';

function ProjectDashboardPage() {
  const { state } = useAppState();
  const { projects, tasks } = state;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
        <AddProjectForm />
      </div>
      <ProjectList projects={projects} tasks={tasks} />
    </div>
  );
}

export default ProjectDashboardPage;