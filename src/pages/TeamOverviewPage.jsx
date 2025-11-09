import React from 'react';
import { useAppState } from '../context/StateContext';
import { TeamMemberList } from '../components/team/TeamMemberList';

function TeamOverviewPage() {
  const { state } = useAppState();
  const { users, tasks } = state;

  // For capacity, we only care about *active* (incomplete) tasks
  const activeTasks = tasks.filter(task => !task.isComplete);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Team Overview</h1>
      <TeamMemberList users={users} tasks={activeTasks} />
    </div>
  );
}

export default TeamOverviewPage;