"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { WifiOff, RefreshCcw, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ClerkErrorOverlay = () => {
  const { isLoaded } = useAuth();
  const [isOnline, setIsOnline] = useState(true);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    setIsOnline(navigator.onLine);

    const timer = setTimeout(() => {
      if (!isLoaded) {
        setShowError(true);
      }
    }, 8000); // 8 seconds timeout for Clerk to load

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearTimeout(timer);
    };
  }, [isLoaded]);

  const handleRefresh = () => {
    window.location.reload();
  };

  const shouldShow = !isOnline || (showError && !isLoaded);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md w-full"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-8 max-w-md w-[90%] shadow-2xl border border-gray-100 dark:border-gray-800 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
            
            <div className="mb-6 flex justify-center">
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-full">
                {!isOnline ? (
                  <WifiOff className="w-12 h-12 text-red-500" />
                ) : (
                  <AlertTriangle className="w-12 h-12 text-orange-500" />
                )}
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {!isOnline ? 'Connection Lost' : 'Loading Problem'}
            </h2>
            
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              {!isOnline 
                ? "It looks like your network is poor or disconnected. Please check your connection." 
                : "We're having trouble connecting to our authentication service. This might be due to a slow network."}
              <br />
              <span className="font-semibold block mt-2">Please refresh the page to try again.</span>
            </p>

            <button
              onClick={handleRefresh}
              className="group relative flex items-center justify-center gap-2 w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              Refresh Page
            </button>

          
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ClerkErrorOverlay;
