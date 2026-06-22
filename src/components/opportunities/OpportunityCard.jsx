import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Edit, Trash2, Eye } from 'lucide-react';
import OpportunityStageBadge from './OpportunityStageBadge';
import OpportunityPriorityBadge from './OpportunityPriorityBadge';

const OpportunityCard = ({ opp, currentUser, onDeleteClick }) => {
  const navigate = useNavigate();
  const isOwner = opp.created_by_id === currentUser?.id;

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-xl shadow-sm border ${isOwner ? 'border-brand-primary/50 ring-1 ring-brand-primary/20' : 'border-slate-200 dark:border-slate-800'} p-5 flex flex-col`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
            {opp.customer_name}
            {isOwner && (
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-brand-primary text-white tracking-wider">
                My Opp
              </span>
            )}
          </div>
          <div className="text-sm text-slate-500">{opp.contact_person_name}</div>
        </div>
        <div className="font-bold text-lg text-slate-900 dark:text-white">
          ${Number(opp.estimated_deal_value).toLocaleString()}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <OpportunityStageBadge stage={opp.stage} />
        <OpportunityPriorityBadge priority={opp.priority} />
      </div>

      <div className="grid grid-cols-2 gap-y-2 text-sm mb-4 flex-1">
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-xs">Follow-up Date</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">
            {opp.next_follow_up_date ? format(new Date(opp.next_follow_up_date), 'MMM d, yyyy') : '-'}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-xs">Created By</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">
            {isOwner ? 'You' : opp.created_by?.name || opp.created_by_name || 'Unknown'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
        <button 
          onClick={() => navigate(`/opportunities/${opp.id || opp._id}`)}
          className="p-2 text-slate-500 hover:text-brand-primary transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex-1 flex justify-center items-center gap-2 font-medium"
        >
          <Eye size={18} /> View
        </button>
        
        {isOwner && (
          <>
            <button 
              onClick={() => navigate(`/opportunities/${opp.id || opp._id}?edit=true`)}
              className="p-2 text-slate-500 hover:text-amber-500 transition-colors rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 flex-1 flex justify-center items-center gap-2 font-medium"
            >
              <Edit size={18} /> Edit
            </button>
            <button 
              onClick={() => onDeleteClick(opp)}
              className="p-2 text-slate-500 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 flex-1 flex justify-center items-center gap-2 font-medium"
            >
              <Trash2 size={18} /> Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default OpportunityCard;
