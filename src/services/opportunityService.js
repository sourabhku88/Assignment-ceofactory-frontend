import apiClient from "./apiClient";

export const getAllOpportunities = async () => {
  const response = await apiClient.get(`/opportunities`);
  return response.data;
};

export const getOpportunityById = async (id) => {
  const response = await apiClient.get(`/opportunities/${id}`);
  return response.data;
};

export const createOpportunity = async (data) => {
  const payload = {
    companyName: data.customer_name,
    contactPerson: data.contact_person_name,
    contactEmail: data.contact_email,
    contactPhone: data.contact_phone,
    requirement: data.requirement_summary,
    dealValue: Number(data.estimated_deal_value),
    stage: data.stage,
    priority: data.priority,
    nextFollowUpDate: data.next_follow_up_date || null,
    notes: data.notes,
  };
  const response = await apiClient.post(`/opportunities`, payload);
  return response.data;
};

export const updateOpportunity = async (id, data) => {
  const payload = {
    companyName: data.customer_name,
    contactPerson: data.contact_person_name,
    contactEmail: data.contact_email,
    contactPhone: data.contact_phone,
    requirement: data.requirement_summary,
    dealValue: Number(data.estimated_deal_value),
    stage: data.stage,
    priority: data.priority,
    nextFollowUpDate: data.next_follow_up_date || null,
    notes: data.notes,
  };
  const response = await apiClient.put(`/opportunities/${id}`, payload);
  return response.data;
};

export const deleteOpportunity = async (id) => {
  const response = await apiClient.delete(`/opportunities/${id}`);
  return response.data;
};
