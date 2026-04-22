"use client";
import React, { createContext, useContext, useState } from 'react';

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    // Fallback only — the bar completes via pathname change in LoadingBar.jsx
    // This long timeout prevents a stuck bar if navigation somehow fails
    setTimeout(() => setLoading(false), 15000); 
  };

  const stopLoading = () => {
    setLoading(false);
  };

  return (
    <LoadingContext.Provider value={{ loading, triggerLoading, stopLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => useContext(LoadingContext);
