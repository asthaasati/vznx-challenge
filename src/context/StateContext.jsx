import React, { createContext, useContext, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { usePersistentReducer } from '../hooks/usePersistentReducer';

// 1. Initial Data Structure
const initialState = {
  projects: [
    { id: 'p1', name: 'Coastal Residence' },
    { id: 'p2', name: 'Downtown Plaza' },
    { id: 'p3', name: 'Midtown Tower Renovation' },
  ],
  tasks: [
    { id: 't1', projectId: 'p1', name: 'Finalize 3D model', isComplete: true, assignedTo: 'u1' },
    { id: 't2', projectId: 'p1', name: 'Submit permit drawings', isComplete: false, assignedTo: 'u1' },
    { id: 't3', projectId: 'p1', name: 'Client meeting re: finishes', isComplete: false, assignedTo: 'u2' },
    { id: 't4', projectId: 'p2', name: 'Initial concept sketches', isComplete: true, assignedTo: 'u2' },
    { id: 't5', projectId: 'p2', name: 'Feasibility study', isComplete: false, assignedTo: 'u3' },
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
      // Used by the persistence hook to load from local storage
      return action.payload;

    case 'ADD_PROJECT': {
      const newProject = {
        id: uuidv4(),
        name: action.payload.name,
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
        // Delete the project
        projects: state.projects.filter((p) => p.id !== projectId),
        // ALSO delete all its associated tasks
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
  // Use our custom hook instead of useReducer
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