"use client";

import React from 'react';
import { WifiOff, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';
import ClerkErrorOverlay from '../_components/ClerkErrorOverlay';

export default function NetworkErrorPage() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden w-full">
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-100/50 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-purple-100/50 rounded-full blur-3xl animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full bg-white rounded-[2rem] shadow-2xl shadow-blue-900/10 p-12 text-center border border-gray-100 relative z-10"
      >
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-red-100 rounded-full blur-xl animate-ping opacity-50" />
            <div className="p-6 bg-red-50 rounded-full relative">
              <WifiOff className="w-16 h-16 text-red-500" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
          Oops! <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Connection</span> Issue
        </h1>
        
        <p className="text-gray-500 text-lg leading-relaxed mb-10">
          It seems like your network is taking a break. We couldn't load the necessary authentication services to keep you signed in securely.
        </p>

        <div className="grid gap-4">
          <button
            onClick={handleRefresh}
            className="flex items-center justify-center gap-3 w-full py-5 px-8 bg-black hover:bg-gray-800 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-gray-200"
          >
            <RefreshCcw className="w-6 h-6" />
            Reload Everything
          </button>
          
        
        </div>
      </motion.div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
          Powered by LearnNova AI Error Handling System
        </p>
      </div>

   
    </div>
  );
}
