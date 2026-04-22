"use client";
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Progress } from "@/components/ui/progress"
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

function LoadingDialog({ loadingBox, progress = 10 }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!loadingBox || !mounted) return null;

  // Ensure progress starts at minimum 10%
  const displayProgress = Math.max(10, progress);

  const content = (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 w-full backdrop-blur-sm ">
      {/* Full screen backdrop blur: white/90 backdrop-blur-3xl to hide background */}
      <div className="fixed inset-0 bg-white/90 backdrop-blur-3xl transition-opacity duration-500 pointer-events-none"></div>

      {/* Professional Centered White Card */}
      <div className="relative z-[10001] bg-white dark:bg-slate-950 w-full max-w-[380px] rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.2)] border border-gray-100/50 overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Top Decorative bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-pink-500 to-primary"></div>
        
        <div className="p-8 md:p-10 flex flex-col items-center">
          {/* Animated AI Icon/Image */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="relative bg-gray-100 dark:bg-slate-900 p-2 rounded-full border border-gray-200 dark:border-gray-800 shadow-inner">
              <Image
                src="/giphy.gif"
                width={200}
                height={200}
                alt="AI Loading"
                className="w-40 h-40  rounded-full object-cover mix-blend-multiply dark:mix-blend-normal"
              />
            </div>
            
            {/* Circular Progress Overlay */}
            <div className="absolute -inset-2">
              <CircularProgress 
                variant="determinate" 
                value={displayProgress}
                size="100%"
                thickness={2.5}
                sx={{
                  '& .MuiCircularProgress-circle': {
                    stroke: 'url(#progressGradient)',
                    strokeLinecap: 'round',
                    transition: 'stroke-dashoffset 0.8s ease-in-out',
                  },
                }}
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center space-y-3 mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white flex items-center justify-center">
              Generating
              <span className="flex ml-1 space-x-1 mt-5">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed max-w-[240px] mx-auto">
              Please wait while <span className="text-primary font-bold">Nova AI</span> builds your custom learning path.
            </p>
          </div>

          {/* Progress Section */}
          <div className="w-full space-y-4">
            <div className="flex justify-between items-center px-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Progress</span>
              <span className="text-xs font-black text-primary bg-primary/10 px-2 py-0.5 rounded-full">{Math.round(displayProgress)}%</span>
            </div>
            
            <div className="relative h-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden border border-gray-50 dark:border-gray-700">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-pink-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(135,91,249,0.4)]"
                style={{ width: `${displayProgress}%` }}
              ></div>
            </div>
            
            <p className="text-[10px] text-center text-gray-400 font-medium italic animate-pulse">
              Finalizing your curriculum structure...
            </p>
          </div>
          
        </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-white-100 via-gray-300 to-white-100"></div>
      </div>
      
      {/* Re-define Gradient for SVG */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#875bf9" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      
    </div>
  );

  return createPortal(content, document.body);
}

export default LoadingDialog;
