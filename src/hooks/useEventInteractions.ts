import { useState, useEffect } from 'react';

interface EventInteractions {
  attending: Set<string>;
  saved: Set<string>;
}

const STORAGE_KEY = 'avx_event_interactions';

// Load interactions from localStorage
const loadInteractions = (): EventInteractions => {
  if (typeof window === 'undefined') {
    return { attending: new Set(), saved: new Set() };
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        attending: new Set(parsed.attending || []),
        saved: new Set(parsed.saved || []),
      };
    }
  } catch (error) {
    console.error('Failed to load event interactions:', error);
  }
  
  return { attending: new Set(), saved: new Set() };
};

// Save interactions to localStorage
const saveInteractions = (interactions: EventInteractions) => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      attending: Array.from(interactions.attending),
      saved: Array.from(interactions.saved),
    }));
  } catch (error) {
    console.error('Failed to save event interactions:', error);
  }
};

// Custom event name for syncing across components
const STORAGE_EVENT = 'avx_event_interactions_changed';

export const useEventInteractions = () => {
  const [interactions, setInteractions] = useState<EventInteractions>(loadInteractions);
  const [version, setVersion] = useState(0);

  // Load from localStorage on mount and listen for changes
  useEffect(() => {
    const loadAndSet = () => {
      setInteractions(loadInteractions());
      setVersion(prev => prev + 1);
    };

    loadAndSet();

    // Listen to storage events (from other tabs/windows)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        loadAndSet();
      }
    };

    // Listen to custom events (from same window)
    const handleCustomEvent = () => {
      loadAndSet();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener(STORAGE_EVENT, handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener(STORAGE_EVENT, handleCustomEvent);
    };
  }, []);

  const toggleAttending = (eventId: string) => {
    setInteractions((prev) => {
      const newInteractions = {
        attending: new Set(prev.attending),
        saved: new Set(prev.saved),
      };
      
      if (newInteractions.attending.has(eventId)) {
        newInteractions.attending.delete(eventId);
      } else {
        newInteractions.attending.add(eventId);
        // Remove from saved when attending is activated
        newInteractions.saved.delete(eventId);
      }
      
      saveInteractions(newInteractions);
      // Dispatch custom event to sync other components
      window.dispatchEvent(new CustomEvent(STORAGE_EVENT));
      return newInteractions;
    });
  };

  const toggleSaved = (eventId: string) => {
    setInteractions((prev) => {
      const newInteractions = {
        attending: new Set(prev.attending),
        saved: new Set(prev.saved),
      };
      
      if (newInteractions.saved.has(eventId)) {
        newInteractions.saved.delete(eventId);
      } else {
        newInteractions.saved.add(eventId);
        // Remove from attending when saved is activated
        newInteractions.attending.delete(eventId);
      }
      
      saveInteractions(newInteractions);
      // Dispatch custom event to sync other components
      window.dispatchEvent(new CustomEvent(STORAGE_EVENT));
      return newInteractions;
    });
  };

  const isAttending = (eventId: string): boolean => {
    return interactions.attending.has(eventId);
  };

  const isSaved = (eventId: string): boolean => {
    return interactions.saved.has(eventId);
  };

  return {
    isAttending,
    isSaved,
    toggleAttending,
    toggleSaved,
    version, // Return version to use as dependency
  };
};
