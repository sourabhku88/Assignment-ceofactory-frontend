import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OpportunityForm = ({ initialData, onSubmit, isLoading, isEditMode }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_name: initialData?.customer_name || '',
    contact_person_name: initialData?.contact_person_name || '',
    contact_email: initialData?.contact_email || '',
    contact_phone: initialData?.contact_phone || '',
    requirement_summary: initialData?.requirement_summary || '',
    estimated_deal_value: initialData?.estimated_deal_value || '',
    stage: initialData?.stage || 'New',
    priority: initialData?.priority || 'Medium',
    next_follow_up_date: initialData?.next_follow_up_date ? new Date(initialData.next_follow_up_date).toISOString().split('T')[0] : '',
    notes: initialData?.notes || ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!isEditMode && !formData.customer_name) newErrors.customer_name = 'Company name is required';
    if (!isEditMode && !formData.contact_person_name) newErrors.contact_person_name = 'Contact person name is required';
    if (!isEditMode && !formData.requirement_summary) newErrors.requirement_summary = 'Requirement summary is required';
    
    if (!formData.estimated_deal_value) {
      newErrors.estimated_deal_value = 'Estimated deal value is required';
    } else if (Number(formData.estimated_deal_value) <= 0) {
      newErrors.estimated_deal_value = 'Deal value must be positive';
    }

    if (!formData.stage) newErrors.stage = 'Stage is required';
    if (!formData.priority) newErrors.priority = 'Priority is required';
    
    if (formData.contact_email && !/\S+@\S+\.\S+/.test(formData.contact_email)) {
      newErrors.contact_email = 'Invalid email format';
    }

    if (formData.contact_phone && !/^\+?[0-9\s\-()]+$/.test(formData.contact_phone)) {
      newErrors.contact_phone = 'Invalid phone format';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    
    // In edit mode, we only send editable fields according to requirements
    const payload = isEditMode ? {
      stage: formData.stage,
      priority: formData.priority,
      estimated_deal_value: Number(formData.estimated_deal_value),
      next_follow_up_date: formData.next_follow_up_date,
      notes: formData.notes
    } : {
      ...formData,
      estimated_deal_value: Number(formData.estimated_deal_value)
    };
    
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
      
      {!isEditMode && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Customer / Company Name *</label>
              <input 
                type="text" 
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.customer_name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
                value={formData.customer_name}
                onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
              />
              {errors.customer_name && <span className="text-red-500 text-xs mt-1 block">{errors.customer_name}</span>}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Contact Person Name *</label>
              <input 
                type="text" 
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.contact_person_name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
                value={formData.contact_person_name}
                onChange={(e) => setFormData({...formData, contact_person_name: e.target.value})}
              />
              {errors.contact_person_name && <span className="text-red-500 text-xs mt-1 block">{errors.contact_person_name}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Contact Email</label>
              <input 
                type="email" 
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.contact_email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
                value={formData.contact_email}
                onChange={(e) => setFormData({...formData, contact_email: e.target.value})}
              />
              {errors.contact_email && <span className="text-red-500 text-xs mt-1 block">{errors.contact_email}</span>}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Contact Phone</label>
              <input 
                type="tel" 
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.contact_phone ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
                value={formData.contact_phone}
                onChange={(e) => setFormData({...formData, contact_phone: e.target.value})}
              />
              {errors.contact_phone && <span className="text-red-500 text-xs mt-1 block">{errors.contact_phone}</span>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Requirement / Need Summary *</label>
            <textarea 
              rows="3"
              className={`w-full px-4 py-2.5 rounded-lg border ${errors.requirement_summary ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
              value={formData.requirement_summary}
              onChange={(e) => setFormData({...formData, requirement_summary: e.target.value})}
            />
            {errors.requirement_summary && <span className="text-red-500 text-xs mt-1 block">{errors.requirement_summary}</span>}
          </div>
        </>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Estimated Deal Value ($) *</label>
          <input 
            type="number" 
            step="0.01"
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.estimated_deal_value ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
            value={formData.estimated_deal_value}
            onChange={(e) => setFormData({...formData, estimated_deal_value: e.target.value})}
          />
          {errors.estimated_deal_value && <span className="text-red-500 text-xs mt-1 block">{errors.estimated_deal_value}</span>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Next Follow-up Date</label>
          <input 
            type="date" 
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            value={formData.next_follow_up_date}
            onChange={(e) => setFormData({...formData, next_follow_up_date: e.target.value})}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Stage *</label>
          <select 
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.stage ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
            value={formData.stage}
            onChange={(e) => setFormData({...formData, stage: e.target.value})}
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Won">Won</option>
            <option value="Lost">Lost</option>
          </select>
          {errors.stage && <span className="text-red-500 text-xs mt-1 block">{errors.stage}</span>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Priority *</label>
          <select 
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.priority ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50`}
            value={formData.priority}
            onChange={(e) => setFormData({...formData, priority: e.target.value})}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          {errors.priority && <span className="text-red-500 text-xs mt-1 block">{errors.priority}</span>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Notes</label>
        <textarea 
          rows="4"
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          placeholder="Add any additional context or follow-up notes..."
        />
      </div>

      <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button 
          type="button"
          onClick={() => navigate(-1)}
          className="px-6 py-2.5 rounded-lg font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          disabled={isLoading}
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="px-6 py-2.5 rounded-lg font-medium bg-brand-primary hover:bg-brand-hover text-white transition-colors flex items-center disabled:opacity-70 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          {isLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>}
          {isEditMode ? (isLoading ? 'Updating...' : 'Update Opportunity') : (isLoading ? 'Creating...' : 'Create Opportunity')}
        </button>
      </div>
    </form>
  );
};

export default OpportunityForm;
