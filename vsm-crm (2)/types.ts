
export type LeadStatus = 
  | 'New Lead' 
  | 'Appointment Scheduled' 
  | 'Quotation Sent' 
  | 'Contract Approved' 
  | '60% Paid' 
  | 'Installation Scheduled' 
  | 'Installed' 
  | 'Lost Lead';

export type ServiceType = 'Blinds' | 'Curtains' | 'Laminated Flooring' | 'Upholstery' | 'Interior Decoration';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  neighborhood: string;
  propertyType: 'House' | 'Apartment' | 'Office';
  serviceType: ServiceType;
  status: LeadStatus;
  source: string;
  totalValue: number;
  paidAmount: number;
  assignedTo: string;
  appointmentDate?: string;
  installationDate?: string;
  createdAt: string;
  lastFollowUp: string;
  contractSigned: boolean;
  notes?: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Pending' | 'Completed';
  relatedLeadId?: string;
}

export interface Ticket {
  id: string;
  subject: string;
  clientName: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Normal' | 'Urgent';
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  platform: 'Google Ads' | 'Facebook' | 'Instagram' | 'Email';
  leadsGenerated: number;
  budget: number;
  status: 'Active' | 'Paused';
}
