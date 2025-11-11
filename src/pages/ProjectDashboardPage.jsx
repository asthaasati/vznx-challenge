import React from 'react';
import { ProjectList } from '../components/projects/ProjectList';
import { AddProjectForm } from '../components/projects/AddProjectForm';
import { useAppState } from '../context/StateContext';
import { ManagerHub } from '../components/dashboard/ManagerHub'; // 1. IMPORT

function ProjectDashboardPage() {
  const { state } = useAppState();
  // 2. GET ALL DATA (projects, tasks, AND users)
  const { projects, tasks, users } = state;

  return (
    <div className="space-y-6">
      
      {/* 3. ADD THE NEW MANAGER HUB COMPONENT */}
      <ManagerHub projects={projects} tasks={tasks} users={users} />

      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        {/* 4. Renamed title for better hierarchy */}
        <h1 className="text-3xl font-bold text-gray-900">All Projects</h1>
        <AddProjectForm />
      </div>
      <ProjectList projects={projects} tasks={tasks} />
    </div>
  );
}

export default ProjectDashboardPage;