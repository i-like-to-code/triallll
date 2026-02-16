
import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';

interface LeadsProps {
  leads: Lead[];
  onAddLead: (lead: Partial<Lead>) => void;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
}

const Leads: React.FC<LeadsProps> = ({ leads, onAddLead, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Fix: Use totalValue instead of value to match the Lead interface
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '', totalValue: 0 });

  // Fix: Map statusColors keys to the exact LeadStatus union type values defined in types.ts
  const statusColors: Record<LeadStatus, string> = {
    'New Lead': 'bg-blue-100 text-blue-700',
    'Appointment Scheduled': 'bg-indigo-100 text-indigo-700',
    'Quotation Sent': 'bg-purple-100 text-purple-700',
    'Contract Approved': 'bg-amber-100 text-amber-700',
    '60% Paid': 'bg-orange-100 text-orange-700',
    'Installation Scheduled': 'bg-emerald-100 text-emerald-700',
    'Installed': 'bg-emerald-600 text-white',
    'Lost Lead': 'bg-rose-100 text-rose-700',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLead(formData);
    setIsModalOpen(false);
    // Reset using totalValue
    setFormData({ name: '', company: '', email: '', phone: '', totalValue: 0 });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Lead Pipeline</h2>
          <p className="text-sm text-gray-500">Manage and track your active sales opportunities</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Lead
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Lead Info</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Value</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned To</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Created</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold mr-3">
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-sm text-gray-500">{lead.company}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[lead.status]}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {/* Fix: access totalValue instead of value */}
                  ${lead.totalValue.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {lead.assignedTo}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {lead.createdAt}
                </td>
                <td className="px-6 py-4 text-right">
                  <select 
                    onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
                    className="text-sm border-gray-200 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    value={lead.status}
                  >
                    {/* Fix: Option values must match LeadStatus type values */}
                    <option value="New Lead">New Lead</option>
                    <option value="Appointment Scheduled">Appointment Scheduled</option>
                    <option value="Quotation Sent">Quotation Sent</option>
                    <option value="Contract Approved">Contract Approved</option>
                    <option value="60% Paid">60% Paid</option>
                    <option value="Installation Scheduled">Installation Scheduled</option>
                    <option value="Installed">Installed</option>
                    <option value="Lost Lead">Lost Lead</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="text-xl font-bold text-gray-800">New Sales Lead</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Potential Value ($)</label>
                  <input 
                    type="number" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    // Fix: use totalValue instead of value
                    value={formData.totalValue}
                    onChange={(e) => setFormData({...formData, totalValue: Number(e.target.value)})}
                  />
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700"
                >
                  Create Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;
