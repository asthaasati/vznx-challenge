import React from 'react';
import { TeamMemberItem } from './TeamMemberItem';

// We'll set a max capacity for the bonus
const MAX_CAPACITY_PER_MEMBER = 5;

export function TeamMemberList({ users, tasks }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => {
        // This logic calculates task count per user
        const taskCount = tasks.filter((t) => t.assignedTo === user.id).length;

        return (
          <TeamMemberItem
            key={user.id}
            user={user}
            taskCount={taskCount}
            maxCapacity={MAX_CAPACITY_PER_MEMBER}
          />
        );
      })}
    </div>
  );
}