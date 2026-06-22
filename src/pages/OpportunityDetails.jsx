import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, User, Mail, Phone, Calendar, Clock, DollarSign, Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { getOpportunityById, updateOpportunity, deleteOpportunity } from '../services/opportunityService';
import OpportunityStageBadge from '../components/opportunities/OpportunityStageBadge';
import OpportunityPriorityBadge from '../components/opportunities/OpportunityPriorityBadge';
import OpportunityForm from '../components/opportunities/OpportunityForm';
import DeleteConfirmationModal from '../components/opportunities/DeleteConfirmationModal';
import axios from "axios";
import apiClient from '../services/apiClient';

const OpportunityDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const isEditMode = searchParams.get('edit') === 'true';

  const [opportunity, setOpportunity] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Delete Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchOpportunity();
    getCurrentUser()
  }, [id]);

  const fetchOpportunity = async () => {
    setIsLoading(true);

    try {
      const response = await getOpportunityById(id);

      if (response.success) {
        const item = response.data;
        setOpportunity({
          id: item._id,
          customer_name: item.companyName,
          contact_person_name: item.contactPerson,
          contact_email: item.createdBy?.email || "",
          contact_phone: "",
          requirement_summary: item.requirement,
          estimated_deal_value: item.dealValue,
          stage: item.stage,
          priority: item.priority,
          next_follow_up_date: item.nextFollowUpDate,
          notes: item.notes,
          created_by_id: item.createdBy?._id,
          created_by_name: item.createdBy?.name,
          created_at: item.createdAt,
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load opportunity details");
      navigate("/opportunities");
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentUser = async () => {
    try {
      const response = await apiClient.get("/auth/me");
      setCurrentUser(response.data.user);
    } catch (error) {
      console.error("Failed to get current user", error);
    }
  };

  const handleUpdate = async (data) => {
    setIsUpdating(true);

    try {
      const response = await updateOpportunity(id, data);

      if (response.success) {
        toast.success("Opportunity updated successfully");
        setSearchParams({});
        fetchOpportunity()
      } else {
        throw new Error(response.message || "Update failed");
      }

    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to update opportunity");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const response = await deleteOpportunity(id);

      if (response.success) {
        toast.success('Opportunity deleted successfully');
        navigate('/opportunities');
      } else {
        throw new Error(response.message || 'Delete failed');
      }

    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to delete opportunity');
    } finally {
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
      </div>
    );
  }

  if (!opportunity) return null;
  const isOwner =
    currentUser &&
    opportunity &&
    String(currentUser.id) === String(opportunity.created_by_id);

  if (isEditMode) {
    if (!isOwner) {
      toast.error('You do not have permission to edit this opportunity');
      setSearchParams({});
      return null;
    }

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <button
          onClick={() => setSearchParams({})}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-primary transition-colors mb-6"
        >
          <ArrowLeft size={16} />
          Back to Details
        </button>

        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Edit Opportunity</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{opportunity.customer_name}</p>
          </div>
        </div>

        <OpportunityForm
          initialData={opportunity}
          onSubmit={handleUpdate}
          isLoading={isUpdating}
          isEditMode={true}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <Link
        to="/opportunities"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Back to Opportunities
      </Link>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
        <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{opportunity.customer_name}</h1>
              {isOwner && (
                <span className="px-2 py-0.5 rounded text-xs uppercase font-bold bg-brand-primary text-white tracking-wider">
                  My Opp
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <OpportunityStageBadge stage={opportunity.stage} />
              <OpportunityPriorityBadge priority={opportunity.priority} />
            </div>
          </div>

          <div className="text-left md:text-right">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Estimated Value</div>
            <div className="text-3xl font-bold text-brand-primary">
              ${Number(opportunity.estimated_deal_value).toLocaleString()}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Building2 size={20} className="text-brand-primary" />
                Requirement Summary
              </h3>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                {opportunity.requirement_summary}
              </div>
            </section>

            {opportunity.notes && (
              <section>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Notes</h3>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                  {opportunity.notes}
                </div>
              </section>
            )}
          </div>

          <div className="space-y-6 bg-slate-50 dark:bg-slate-800/30 p-6 rounded-xl border border-slate-100 dark:border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <User size={18} className="text-slate-400" />
                  <span>{opportunity.contact_person_name}</span>
                </div>
                {opportunity.contact_email && (
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                    <Mail size={18} className="text-slate-400" />
                    <a href={`mailto:${opportunity.contact_email}`} className="hover:text-brand-primary transition-colors">
                      {opportunity.contact_email}
                    </a>
                  </div>
                )}
                {opportunity.contact_phone && (
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                    <Phone size={18} className="text-slate-400" />
                    <a href={`tel:${opportunity.contact_phone}`} className="hover:text-brand-primary transition-colors">
                      {opportunity.contact_phone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Timeline</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-1">
                    <Calendar size={16} />
                    Next Follow-up
                  </div>
                  <div className="font-medium text-slate-900 dark:text-slate-200 pl-6">
                    {opportunity.next_follow_up_date ? format(new Date(opportunity.next_follow_up_date), 'MMMM d, yyyy') : 'Not set'}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-1">
                    <Clock size={16} />
                    Created On
                  </div>
                  <div className="font-medium text-slate-900 dark:text-slate-200 pl-6">
                    {format(new Date(opportunity.created_at || new Date()), 'MMMM d, yyyy')}
                  </div>
                  <div className="text-sm text-slate-500 pl-6 mt-1">
                    by {isOwner ? 'You' : opportunity.created_by?.name || opportunity.created_by_name || 'Unknown'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {isOwner && (
          <div className="bg-slate-50 dark:bg-slate-800/80 p-6 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-4">
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="px-4 py-2 rounded-lg font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2 border border-transparent hover:border-red-200 dark:hover:border-red-800"
            >
              <Trash2 size={18} /> Delete
            </button>
            <button
              onClick={() => setSearchParams({ edit: 'true' })}
              className="px-6 py-2 bg-brand-primary hover:bg-brand-hover text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Edit size={18} /> Edit Opportunity
            </button>
          </div>
        )}
      </div>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default OpportunityDetails;
