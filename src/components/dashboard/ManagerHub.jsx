import React from 'react';
import { AlertTriangle, Clock, Users } from 'lucide-react';

// --- HELPER FUNCTIONS ---

// Calculates the number of days ago an ISO date string was
function daysAgo(isoDate) {
  const dayInMs = 1000 * 60 * 60 * 24;
  const date = new Date(isoDate);
  const today = new Date();
  // Use Math.floor to ensure we get a whole number of days
  const diff = Math.floor(today.getTime() - date.getTime());
  return Math.floor(diff / dayInMs);
}

// Calculates progress percentage for a project
function getProjectProgress(project, allTasks) {
  const projectTasks = allTasks.filter((t) => t.projectId === project.id);
  if (projectTasks.length === 0) return 0;
  
  const completedTasks = projectTasks.filter((t) => t.isComplete).length;
  return Math.round((completedTasks / projectTasks.length) * 100);
}


// --- MAIN COMPONENT ---

export function ManagerHub({ projects, tasks, users }) {
  
  // --- INSIGHT LOGIC ---

  // Insight 1: Find At-Risk Projects
  // Logic: 0% complete AND created more than 7 days ago.
  const atRiskProjects = projects.filter(project => {
    const progress = getProjectProgress(project, tasks);
    return progress === 0 && daysAgo(project.createdAt) > 7;
  });

  // Insight 2: Find Overloaded Team Members
  // Logic: More than 3 ACTIVE tasks. (Adjust '3' as needed)
  const overloadedUsers = users.map(user => {
    const activeTasks = tasks.filter(
      t => t.assignedTo === user.id && !t.isComplete
    ).length;
    return { name: user.name, taskCount: activeTasks };
  }).filter(user => user.taskCount > 3);

  // Insight 3: Find Stale Tasks (Bottlenecks)
  // Logic: Not complete AND created more than 14 days ago.
  const staleTasks = tasks.filter(task => {
    return !task.isComplete && daysAgo(task.createdAt) > 14;
  });

  return (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-5">Manager's Hub</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* At Risk Card */}
        <InsightCard
          icon={<AlertTriangle className="text-red-500" />}
          title="At-Risk Projects"
          count={atRiskProjects.length}
          items={atRiskProjects.map(p => p.name)}
          color="red"
          tooltip="Projects with 0% progress, started over 7 days ago."
        />

        {/* Overloaded Card */}
        <InsightCard
          icon={<Users className="text-orange-500" />}
          title="Overloaded Team"
          count={overloadedUsers.length}
          items={overloadedUsers.map(u => `${u.name} (${u.taskCount} tasks)`)}
          color="orange"
          tooltip="Team members with more than 3 active tasks."
        />

        {/* Stale Tasks Card */}
        <InsightCard
          icon={<Clock className="text-blue-500" />}
          title="Stale Tasks"
          count={staleTasks.length}
          items={staleTasks.map(t => t.name)}
          color="blue"
          tooltip="Tasks not completed for over 14 days."
        />
      </div>
    </div>
  );
}

// --- HELPER SUB-COMPONENT ---

function InsightCard({ icon, title, count, items, color, tooltip }) {
  // We must use full class names, not string interpolation,
  // so Tailwind's JIT compiler can find them.
  const colorMap = {
    red: {
      border: 'border-red-500',
      text: 'text-red-600',
      bg: 'bg-red-50',
    },
    orange: {
      border: 'border-orange-500',
      text: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    blue: {
      border: 'border-blue-500',
      text: 'text-blue-600',
      bg: 'bg-blue-50',
    },
  };

  const selectedColor = colorMap[color] || colorMap.red;

  return (
    <div className={`p-4 rounded-lg shadow-inner ${selectedColor.bg} ${selectedColor.border} border-l-4`}>
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-xs text-gray-500 mt-1">{tooltip}</p>
      
      <p className={`text-4xl font-bold mt-2 ${selectedColor.text}`}>{count}</p>
      
      {count > 0 && (
        <ul className="mt-2 space-y-1 list-disc list-inside text-sm text-gray-700">
          {items.slice(0, 3).map((item, i) => (
            <li key={i} className="truncate" title={item}>{item}</li>
          ))}
          {items.length > 3 && (
            <li className="text-xs italic mt-1">...and {items.length - 3} more</li>
          )}
        </ul>
      )}
    </div>
  );
}