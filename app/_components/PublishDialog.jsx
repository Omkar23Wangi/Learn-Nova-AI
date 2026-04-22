"use client";
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { RxRocket } from "react-icons/rx";

function PublishDialog({ 
  open, 
  onClose, 
  onConfirm, 
  selectedPrice, 
  setSelectedPrice, 
  pointOptions, 
  chapterCount 
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!open || !mounted) return null;

  const content = (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-1  backdrop-blur-sm w-full shadow-xl">
      <div 
        className="fixed inset-0 bg-white/90 backdrop-blur-3xl transition-opacity duration-500 pointer-events-auto cursor-default"
        onClick={onClose}
      ></div>

      <div className="relative z-[10001] bg-white dark:bg-slate-950 w-full max-w-[420px] rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.2)] border border-gray-100/50 overflow-hidden animate-in zoom-in-95 duration-300">
        
        <div className="h-2 w-full bg-gradient-to-r from-violet-600 via-pink-500 to-violet-600"></div>
        
        <div className="p-8 sm:p-10 flex flex-col items-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-violet-500/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="relative bg-violet-50 dark:bg-slate-900 p-6 rounded-full border border-violet-100 dark:border-violet-800 shadow-inner">
               <RxRocket className="w-10 h-10 text-violet-600" />
            </div>
          </div>

          <div className="text-center space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Set Course Price
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed px-2">
              Choose the value of your course. Other users will pay this amount in credits to access your content.
            </p>
          </div>

          <div className="w-full space-y-3 mb-10">
            <div className="flex justify-between items-center px-1">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Price (Credits)</span>
              <span className={`text-xs font-black px-2.5 py-1 rounded-full ${selectedPrice === 0 ? 'bg-green-100 text-green-700' : 'bg-violet-100 text-violet-700'}`}>
                {selectedPrice === 0 ? "FREE" : `${selectedPrice} POINTS`}
              </span>
            </div>
            
            <div className="relative group">
              <select 
                className="w-full appearance-none bg-gray-50 dark:bg-slate-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl p-4 pr-12 text-gray-800 dark:text-gray-100 font-bold outline-none focus:border-violet-500/50 transition-all cursor-pointer shadow-sm group-hover:border-gray-200"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(Number(e.target.value))}
              >
                {pointOptions.map(pts => (
                  <option key={pts} value={pts}>
                    {pts === 0 ? "Free (0 points)" : `${pts} Points`}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-violet-500 transition-colors">
               
              </div>
            </div>
            <p className="text-[10px] text-gray-400 text-center font-medium">
              Maximum {chapterCount * 10} points allowed for this course
            </p>
          </div>

          <div className="w-full flex flex-col gap-3">
            <button 
              onClick={onConfirm} 
              className="w-full py-4.5 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-2xl font-black text-sm uppercase tracking-wider shadow-[0_8px_20px_rgba(139,92,246,0.3)] hover:shadow-[0_12px_25px_rgba(139,92,246,0.4)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              Publish to Explore
            </button>
            <button 
              onClick={onClose} 
              className="w-full py-3 bg-transparent text-gray-400 hover:text-gray-600 font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export default PublishDialog;
