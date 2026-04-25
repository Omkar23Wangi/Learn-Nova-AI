"use client";
import React, { createContext, useContext, useState, useEffect, Suspense, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loading) {
      NProgress.start();
    } else {
      NProgress.done();
    }
  }, [loading]);

  const triggerLoading = useCallback(() => {
    setLoading(prev => {
      if (prev) return prev;
      return true;
    });
  }, []);

  const stopLoading = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <LoadingContext.Provider value={{ loading, triggerLoading, stopLoading }}>
      <Suspense fallback={null}>
        <RouteChangeListener />
      </Suspense>
      {children}
    </LoadingContext.Provider>
  );
};

/**
 * Component that listens for route changes and resets the loading state.
 */
function RouteChangeListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { stopLoading } = useLoading();

  useEffect(() => {
    stopLoading();
  }, [pathname, searchParams]); // Remove stopLoading from dependencies to prevent reset on state change

  return null;
}

export const useLoading = () => useContext(LoadingContext);
