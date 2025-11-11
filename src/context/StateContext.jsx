import React, { createContext, useContext, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { usePersistentReducer } from '../hooks/usePersistentReducer';

// --- HELPER FUNCTION TO CREATE PAST DATES ---
// This helps create realistic data for the Manager Hub
function getPastDate(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
}

// 1. Initial Data Structure (NOW WITH TIMESTAMPS)
const initialState = {
  projects: [
    { id: 'p1', name: 'Coastal Residence', createdAt: getPastDate(2) },
    { id: 'p2', name: 'Downtown Plaza', createdAt: getPastDate(8) }, // At-risk
    { id: 'p3', name: 'Midtown Tower Renovation', createdAt: getPastDate(20) },
    { id: 'p4', name: 'Airport Hangar', createdAt: getPastDate(9) }, // At-risk
  ],
  tasks: [
    { id: 't1', projectId: 'p1', name: 'Finalize 3D model', isComplete: true, assignedTo: 'u1', createdAt: getPastDate(10) },
    { id: 't2', projectId: 'p1', name: 'Submit permit drawings', isComplete: false, assignedTo: 'u1', createdAt: getPastDate(3) },
    { id: 't3', projectId: 'p1', name: 'Client meeting re: finishes', isComplete: false, assignedTo: 'u2', createdAt: getPastDate(1) },
    
    // Stale task (older than 14 days)
    { id: 't4', projectId: 'p3', name: 'Initial concept sketches', isComplete: false, assignedTo: 'u2', createdAt: getPastDate(15) }, 
    { id: 't5', projectId: 'p3', name: 'Feasibility study', isComplete: false, assignedTo: 'u3', createdAt: getPastDate(5) },
    { id: 't6', projectId: 'p3', name: 'Structural analysis', isComplete: false, assignedTo: 'u1', createdAt: getPastDate(2) },
    
    // Tasks for Overloading user 'u1'
    { id: 't7', projectId: 'p3', name: 'Review HVAC plan', isComplete: false, assignedTo: 'u1', createdAt: getPastDate(1) },
    { id: 't8', projectId: 'p1', name: 'Check zoning codes', isComplete: false, assignedTo: 'u1', createdAt: getPastDate(4) },

    // Tasks for at-risk projects (no tasks complete)
    { id: 't9', projectId: 'p2', name: 'Site visit', isComplete: false, assignedTo: 'u3', createdAt: getPastDate(8) },
    { id: 't10', projectId: 'p4', name: 'Define project scope', isComplete: false, assignedTo: 'u2', createdAt: getPastDate(9) },
  ],
  users: [
    { id: 'u1', name: 'Alex Chen' },
    { id: 'u2', name: 'Maria Garcia' },
    { id: 'u3', name: 'Sam Jenkins' },
  ],
};

// 2. The Reducer Function (handles all state logic)
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_STATE':
      return action.payload;

    case 'ADD_PROJECT': {
      const newProject = {
        id: uuidv4(),
        name: action.payload.name,
        createdAt: new Date().toISOString(), // <-- ADDED TIMESTAMP
      };
      return {
        ...state,
        projects: [...state.projects, newProject],
      };
    }

    case 'DELETE_PROJECT': {
      const projectId = action.payload.id;
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== projectId),
        tasks: state.tasks.filter((t) => t.projectId !== projectId),
      };
    }

    case 'ADD_TASK': {
      const { name, projectId, assignedTo } = action.payload;
      const newTask = {
        id: uuidv4(),
        projectId,
        name,
        assignedTo,
        isComplete: false,
        createdAt: new Date().toISOString(), // <-- ADDED TIMESTAMP
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
      };
    }

    case 'TOGGLE_TASK': {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, isComplete: !task.isComplete }
            : task
        ),
      };
    }
    
    case 'DELETE_TASK': {
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload.id)
      }
    }

    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

// 3. Create the Context
const StateContext = createContext();

// 4. The Provider Component
export function StateProvider({ children }) {
  const [state, dispatch] = usePersistentReducer('vznx-state', appReducer, initialState);

  return (
    <StateContext.Provider value={{ state, dispatch }}>
      {children}
    </StateContext.Provider>
  );
}

// 5. Custom Hook to easily access state
export function useAppState() {
  const context = useContext(StateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
}