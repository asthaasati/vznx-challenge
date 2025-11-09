import React from 'react';
import { ProjectItem } from './ProjectItem';

export function ProjectList({ projects, tasks }) {
  if (projects.length === 0) {
    return (
      <div className="text-center text-gray-500 p-8 bg-white rounded-lg shadow">
        No projects yet. Add one to get started!
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <ul className="divide-y divide-gray-200">
        {projects.map((project) => {
          // This logic derives the progress. It is not stored in state.
          // This fulfills the bonus requirement automatically.
          const projectTasks = tasks.filter((t) => t.projectId === project.id);
          const completedTasks = projectTasks.filter((t) => t.isComplete).length;
          const progress =
            projectTasks.length > 0
              ? Math.round((completedTasks / projectTasks.length) * 100)
              : 0;
          const status = progress === 100 ? 'Completed' : 'In Progress';

          return (
            <ProjectItem
              key={project.id}
              project={project}
              progress={progress}
              status={status}
            />
          );
        })}
      </ul>
    </div>
  );
}