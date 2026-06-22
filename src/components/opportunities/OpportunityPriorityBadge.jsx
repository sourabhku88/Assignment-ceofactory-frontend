import React from 'react';
import { ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';

const OpportunityPriorityBadge = ({ priority }) => {
  const config = {
    'High': {
      color: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
      icon: <ArrowUp size={14} />
    },
    'Medium': {
      color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
      icon: <ArrowRight size={14} />
    },
    'Low': {
      color: 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
      icon: <ArrowDown size={14} />
    }
  };

  const selected = config[priority] || config['Low'];

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${selected.color}`}>
      {selected.icon}
      {priority}
    </span>
  );
};

export default OpportunityPriorityBadge;
