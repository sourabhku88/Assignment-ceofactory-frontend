import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Edit, Trash2, Eye } from 'lucide-react';
import OpportunityStageBadge from './OpportunityStageBadge';
import OpportunityPriorityBadge from './OpportunityPriorityBadge';

const OpportunityTable = ({ opportunities, currentUser, onDeleteClick }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500 dark:text-slate-400">
              <th className="p-4">Company / Contact</th>
              <th className="p-4">Value</th>
              <th className="p-4">Stage</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Follow-up</th>
              <th className="p-4">Created By</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {opportunities.map((opp) => {
              const isOwner = opp.created_by_id === currentUser?.id;
              
              return (
                <tr 
                  key={opp.id || opp._id} 
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group ${isOwner ? 'bg-brand-primary/5 dark:bg-brand-primary/10' : ''}`}
                >
                  <td className="p-4">
                    <div className="flex flex-col">
                      <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        {opp.customer_name}
                        {isOwner && (
                          <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-brand-primary text-white tracking-wider">
                            My Opp
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-slate-500">{opp.contact_person_name}</div>
                    </div>
                  </td>
                  <td className="p-4 font-medium">
                    ${Number(opp.estimated_deal_value).toLocaleString()}
                  </td>
                  <td className="p-4">
                    <OpportunityStageBadge stage={opp.stage} />
                  </td>
                  <td className="p-4">
                    <OpportunityPriorityBadge priority={opp.priority} />
                  </td>
                  <td className="p-4 text-sm text-slate-600 dark:text-slate-300">
                    {opp.next_follow_up_date ? format(new Date(opp.next_follow_up_date), 'MMM d, yyyy') : '-'}
                  </td>
                  <td className="p-4 text-sm text-slate-600 dark:text-slate-300">
                    {isOwner ? 'You' : opp.created_by?.name || opp.created_by_name || 'Unknown'}
                    <div className="text-xs text-slate-400">
                      {format(new Date(opp.created_at || opp.createdAt || new Date()), 'MMM d, yyyy')}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => navigate(`/opportunities/${opp.id || opp._id}`)}
                        className="p-2 text-slate-400 hover:text-brand-primary transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="View Details"
                      >
                        <Eye size={18} />
                      </button>
                      
                      {isOwner && (
                        <>
                          <button 
                            onClick={() => navigate(`/opportunities/${opp.id || opp._id}?edit=true`)}
                            className="p-2 text-slate-400 hover:text-amber-500 transition-colors rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20"
                            title="Edit"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => onDeleteClick(opp)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OpportunityTable;
