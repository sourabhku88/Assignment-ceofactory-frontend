import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { createOpportunity } from '../services/opportunityService';
import OpportunityForm from '../components/opportunities/OpportunityForm';

const CreateOpportunity = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await createOpportunity(data);

      if (response.success) {
        toast.success("Opportunity created successfully!");
        navigate("/opportunities");
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
        "Failed to create opportunity"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Back to Opportunities
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create Opportunity</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Add a new deal to your pipeline.</p>
      </div>

      <OpportunityForm
        onSubmit={handleSubmit}
        isLoading={isLoading}
        isEditMode={false}
      />
    </div>
  );
};

export default CreateOpportunity;
