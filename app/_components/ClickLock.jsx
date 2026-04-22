"use client";
import React from 'react';
import { useLoading } from '../_context/LoadingContext';

/**
 * ClickLock Component
 * 
 * Provides a global transparent overlay that blocks all pointer events
 * when the application is in a loading state. This prevents users from 
 * clicking buttons multiple times while operations are in progress.
 */
function ClickLock() {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <div 
      className="fixed inset-0 z-[999999] cursor-wait pointer-events-auto bg-transparent"
      aria-hidden="true"
      title="Processing..."
    />
  );
}

export default ClickLock;
