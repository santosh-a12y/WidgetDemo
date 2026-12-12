import { useEffect, useRef, useState, useCallback } from 'react';
import { AppState } from 'react-native';
import { POLLING_INTERVAL } from '../utils/constants';
import { hasDataChanged } from '../utils/compareData';

/**
 * Custom Hook for 3nd polling
 * Stops when app is in background, resumes when active.
 */
const usePolling = (fetchFn, dependency = null) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date().toISOString());
  
  const timerRef = useRef(null);
  const appState = useRef(AppState.currentState);
  const previousDataRef = useRef([]);

  const fetchData = useCallback(async (isInitial = false) => {
    if (isInitial) setLoading(true);
    try {
      const result = await fetchFn(dependency);
      
      // Safety check: Only update if result is a non-empty array 
      // or if it's the initial load
      if (Array.isArray(result) && (result.length > 0 || isInitial)) {
        // Only update state if data has actually changed (deep comparison)
        if (hasDataChanged(previousDataRef.current, result)) {
          setData(result);
          previousDataRef.current = result;
          setLastUpdated(new Date().toISOString());
        }
      }
      
      setError(null);
    } catch (err) {
      console.error('Polling Fetch Error:', err);
      // Keep previous data on error
      setError(err.message || 'Network Error');
    } finally {
      if (isInitial) setLoading(false);
    }
  }, [fetchFn, dependency]);

  useEffect(() => {
    // Initial fetch
    fetchData(true);

    // Set up polling interval
    const startPolling = () => {
      timerRef.current = setInterval(() => {
        if (appState.current === 'active') {
          fetchData();
        }
      }, POLLING_INTERVAL);
    };

    const stopPolling = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    startPolling();

    // AppState listener to stop/resume polling
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        fetchData(); // Fetch immediately on resume
        startPolling();
      } else if (nextAppState.match(/inactive|background/)) {
        stopPolling();
      }
      appState.current = nextAppState;
    });

    return () => {
      stopPolling();
      subscription.remove();
    };
  }, [fetchData]);

  return { data, loading, error, lastUpdated, refetch: () => fetchData(true) };
};

export default usePolling;
