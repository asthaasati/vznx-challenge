import { useReducer, useEffect } from 'react';

// This custom hook wraps useReducer and syncs its state to Local Storage
export function usePersistentReducer(key, reducer, initialState) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    // This initializer function runs on mount
    // It tries to load state from Local Storage
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : init;
    } catch (error) {
      console.error("Failed to parse localStorage:", error);
      return init;
    }
  });

  // This effect runs every time the 'state' changes
  useEffect(() => {
    // It saves the new state to Local Storage
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }, [state, key]);

  return [state, dispatch];
}