// A simple, custom state management store inspired by Zustand

// 1. Define the initial state from project specifications
const initialState = {
  personalInfo: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  template: 'modern',
  colors: {
    primary: '#1e293b',
    secondary: '#64748b',
    accent: '#3b82f6'
  },
  fonts: {
    heading: 'Playfair Display',
    body: 'Inter'
  }
};

// 2. Function to load state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('resumeState');
    if (serializedState === null) {
      return initialState;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Could not load state from localStorage", err);
    return initialState;
  }
};

// 3. Function to save state to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('resumeState', serializedState);
  } catch (err) {
    console.error("Could not save state to localStorage", err);
  }
};

// 4. Create the store
let state = loadState();
const listeners = new Set();

const store = {
  // Method to update the state
  setState(updater) {
    // updater can be an object or a function (prevState => newState)
    const newState = typeof updater === 'function' ? updater(state) : updater;
    state = { ...state, ...newState };
    saveState(state); // Persist state on every update
    // Notify all subscribers
    listeners.forEach(listener => listener(state));
  },

  // Method to subscribe to state changes
  subscribe(listener) {
    listeners.add(listener);
    // Return an unsubscribe function
    return () => {
      listeners.delete(listener);
    };
  },

  // Method to get the current state
  getState() {
    return state;
  }
};

// Make the store globally accessible (or export it for module-based approach)
window.resumeStore = store;

// Initial save in case localStorage was empty
saveState(state);