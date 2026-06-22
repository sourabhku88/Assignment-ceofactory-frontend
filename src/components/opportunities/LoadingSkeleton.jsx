import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="w-full space-y-4 animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex-1">
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-2"></div>
            <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/2"></div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="h-6 w-20 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
