import { useState, useEffect, useCallback, useMemo } from 'react';
import { extractSpaceItems } from '../utils/spaces';
import { PORTFOLIO_API_URL } from '../config/api';
import { PortfolioContext } from './portfolioContextInstance';

export const PortfolioProvider = ({ children }) => {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPortfolioData = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(PORTFOLIO_API_URL, { signal });

      if (!response.ok) {
        throw new Error(`Failed to fetch portfolio data: ${response.statusText}`);
      }

      const data = await response.json();
      const items = Array.isArray(data) ? data : data.projects || [];
      setPortfolioItems([...items].sort((a, b) => Number(b.id) - Number(a.id)));
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Failed to load portfolio data. Please try again later.');
      console.error('Portfolio fetch error:', err);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchPortfolioData(controller.signal);
    return () => controller.abort();
  }, [fetchPortfolioData]);

  const refetch = useCallback(() => {
    fetchPortfolioData();
  }, [fetchPortfolioData]);

  const getSpaceItems = useCallback(
    (spaceFilter = 'all') => extractSpaceItems(portfolioItems, spaceFilter),
    [portfolioItems]
  );

  const value = useMemo(
    () => ({
      portfolioItems,
      loading,
      error,
      refetch,
      getSpaceItems,
    }),
    [portfolioItems, loading, error, refetch, getSpaceItems]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};
