import React from 'react';
import { FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({ searchQuery, hasFilters }) => {
  if (searchQuery || hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-400">
          <FolderOpen size={32} />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No matches found</h3>
        <p className="text-slate-500 max-w-md">
          We couldn't find any opportunities matching your current filters and search query. Try adjusting them.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
      <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4 text-brand-primary">
        <FolderOpen size={32} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No opportunities yet</h3>
      <p className="text-slate-500 max-w-md mb-6">
        Get started by creating your first opportunity. Keep track of your deals and close more sales.
      </p>
      <Link 
        to="/opportunities/create" 
        className="px-4 py-2 bg-brand-primary hover:bg-brand-hover text-white rounded-lg font-medium transition-colors"
      >
        Create Opportunity
      </Link>
    </div>
  );
};

export default EmptyState;
