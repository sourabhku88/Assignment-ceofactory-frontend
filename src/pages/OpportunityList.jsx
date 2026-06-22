import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { getAllOpportunities, deleteOpportunity } from '../services/opportunityService';
import OpportunityTable from '../components/opportunities/OpportunityTable';
import OpportunityCard from '../components/opportunities/OpportunityCard';
import OpportunityFilters from '../components/opportunities/OpportunityFilters';
import DeleteConfirmationModal from '../components/opportunities/DeleteConfirmationModal';
import LoadingSkeleton from '../components/opportunities/LoadingSkeleton';
import EmptyState from '../components/opportunities/EmptyState';
import axios from "axios";
import apiClient from '../services/apiClient';



const OpportunityList = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', stage: '', priority: '' });
  const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });

  // Delete Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [opportunityToDelete, setOpportunityToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchOpportunities();
    getCurrentUser()
  }, []);

  const fetchOpportunities = async () => {
    setIsLoading(true);

    try {
      const response = await getAllOpportunities();

      if (response.success) {
        const formattedOpportunities = response.data.map((item) => ({
          id: item._id,
          customer_name: item.companyName,
          contact_person_name: item.contactPerson,
          estimated_deal_value: item.dealValue,
          stage: item.stage,
          priority: item.priority,
          next_follow_up_date: item.nextFollowUpDate,
          created_by_id: item.createdBy?._id,
          created_by_name: item.createdBy?.name,
          created_at: item.createdAt,
          requirement: item.requirement,
          notes: item.notes,
        }));

        setOpportunities(formattedOpportunities);
      }
    } catch (error) {
      console.error("Fetch opportunities error:", error);
      toast.error("Failed to fetch opportunities");
    } finally {
      setIsLoading(false);
    }
  };
  const getCurrentUser = async () => {
    try {
      const response = await apiClient.get('/auth/me');
      setCurrentUser(response.data.user);
    } catch (error) {
      console.error("Failed to get current user", error);
    }
  };
  const handleDeleteConfirm = async () => {
    if (!opportunityToDelete) return;

    setIsDeleting(true);
    try {
      await deleteOpportunity(opportunityToDelete.id || opportunityToDelete._id);
      setOpportunities(opportunities.filter(opp => (opp.id || opp._id) !== (opportunityToDelete.id || opportunityToDelete._id)));
      toast.success('Opportunity deleted successfully');
    } catch (error) {
      toast.error('Failed to delete opportunity');
    } finally {
      setIsDeleting(false);
      setOpportunityToDelete(null);
      setIsDeleteModalOpen(false);
    }
  };

  const openDeleteModal = (opp) => {
    setOpportunityToDelete(opp);
    setIsDeleteModalOpen(true);
  };

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter(opp => {
      const searchMatch = (opp.customer_name?.toLowerCase() || '').includes(filters.search.toLowerCase()) ||
        (opp.contact_person_name?.toLowerCase() || '').includes(filters.search.toLowerCase());
      const stageMatch = filters.stage ? opp.stage === filters.stage : true;
      const priorityMatch = filters.priority ? opp.priority === filters.priority : true;

      return searchMatch && stageMatch && priorityMatch;
    }).sort((a, b) => {
      // Basic sorting logic
      let valA = a[sortConfig.key];
      let valB = b[sortConfig.key];

      if (sortConfig.key === 'estimated_deal_value') {
        valA = Number(valA);
        valB = Number(valB);
      }

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [opportunities, filters, sortConfig]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Opportunities</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage and track your sales pipeline.</p>
        </div>
        <Link
          to="/opportunities/create"
          className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-hover text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span>New Opportunity</span>
        </Link>
      </div>

      <OpportunityFilters filters={filters} setFilters={setFilters} />

      {/* Sorting Controls */}
      <div className="flex items-center gap-4 mb-4 text-sm text-slate-600 dark:text-slate-400">
        <span className="font-medium text-slate-900 dark:text-slate-200">Sort by:</span>
        <select
          className="bg-transparent border-none focus:ring-0 font-medium cursor-pointer text-brand-primary"
          value={`${sortConfig.key}-${sortConfig.direction}`}
          onChange={(e) => {
            const [key, direction] = e.target.value.split('-');
            setSortConfig({ key, direction });
          }}
        >
          <option value="created_at-desc">Newest First</option>
          <option value="estimated_deal_value-desc">Highest Deal Value</option>
          <option value="estimated_deal_value-asc">Lowest Deal Value</option>
          <option value="next_follow_up_date-asc">Closest Follow-up</option>
        </select>
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : filteredOpportunities.length === 0 ? (
        <EmptyState searchQuery={filters.search} hasFilters={filters.stage || filters.priority} />
      ) : (
        <>
          <div className="hidden md:block">
            <OpportunityTable
              opportunities={filteredOpportunities}
              currentUser={currentUser}
              onDeleteClick={openDeleteModal}
            />
          </div>
          <div className="md:hidden space-y-4">
            {filteredOpportunities.map(opp => (
              <OpportunityCard
                key={opp.id || opp._id}
                opp={opp}
                currentUser={currentUser}
                onDeleteClick={openDeleteModal}
              />
            ))}
          </div>
        </>
      )}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default OpportunityList;
