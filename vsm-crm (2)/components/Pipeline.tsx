
import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';

interface PipelineProps {
  leads: Lead[];
  onAddLead: (lead: Partial<Lead>) => void;
  onUpdateLead: (id: string, updates: Partial<Lead>) => void;
}

const Pipeline: React.FC<PipelineProps> = ({ leads, onAddLead, onUpdateLead }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<Lead>>({ name: '', neighborhood: '', serviceType: 'Blinds', totalValue: 0, status: 'New Lead' });

  const stages: LeadStatus[] = ['New Lead', 'Appointment Scheduled', 'Quotation Sent', 'Contract Approved', '60% Paid', 'Installation Scheduled', 'Installed'];

  const getStatusColor = (status: LeadStatus) => {
    switch(status) {
      case 'New Lead': return 'bg-gray-100 text-gray-700';
      case 'Appointment Scheduled': return 'bg-blue-100 text-blue-700';
      case 'Quotation Sent': return 'bg-indigo-100 text-indigo-700';
      case 'Contract Approved': return 'bg-purple-100 text-purple-700';
      case '60% Paid': return 'bg-amber-100 text-amber-700';
      case 'Installation Scheduled': return 'bg-emerald-100 text-emerald-700';
      case 'Installed': return 'bg-emerald-600 text-white';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLead(formData);
    setFormData({ name: '', neighborhood: '', serviceType: 'Blinds', totalValue: 0, status: 'New Lead' });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Sales Funnel</h2>
          <p className="text-sm text-gray-500">Track project lifecycle in Mexican Pesos (MXN).</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Register Lead
        </button>
      </div>

      <div className="flex overflow-x-auto gap-4 pb-6 no-scrollbar">
        {stages.map(stage => (
          <div key={stage} className="flex-shrink-0 w-80">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center space-x-2">
                <span className={`w-2 h-2 rounded-full ${getStatusColor(stage).split(' ')[0]}`}></span>
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">{stage}</h3>
              </div>
              <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                {leads.filter(l => l.status === stage).length}
              </span>
            </div>
            
            <div className="space-y-3 min-h-[100px]">
              {leads.filter(l => l.status === stage).map(lead => (
                <div key={lead.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-tighter">
                      {lead.serviceType}
                    </span>
                    <span className="text-xs font-bold text-gray-900">${lead.totalValue.toLocaleString()} MXN</span>
                  </div>
                  <h4 className="font-bold text-gray-900 leading-tight mb-1 group-hover:text-indigo-600 transition-colors">{lead.name}</h4>
                  <div className="flex items-center text-[11px] text-gray-500 mb-3">
                    <svg className="w-3 h-3 mr-1 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {lead.neighborhood}
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                    <div className="flex -space-x-1">
                       <div className="w-5 h-5 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[8px] font-bold text-gray-600 uppercase">
                         {lead.assignedTo.charAt(0)}
                       </div>
                    </div>
                    <select 
                      value={lead.status}
                      onChange={(e) => onUpdateLead(lead.id, { status: e.target.value as LeadStatus })}
                      className="text-[10px] font-bold border-none bg-gray-50 rounded p-1 focus:ring-0"
                    >
                      {stages.map(s => <option key={s} value={s}>{s}</option>)}
                      <option value="Lost Lead">Lost Lead</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-200">
             <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
                <h3 className="text-xl font-bold">New Project Lead</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-white/70 hover:text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
             </div>
             <form onSubmit={handleSubmit} className="p-6 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Client Name</label>
                   <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" />
                 </div>
                 <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Neighborhood</label>
                   <input required value={formData.neighborhood} onChange={e => setFormData({...formData, neighborhood: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" />
                 </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Service Type</label>
                   <select value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value as any})} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500">
                      <option>Blinds</option>
                      <option>Curtains</option>
                      <option>Laminated Flooring</option>
                      <option>Upholstery</option>
                      <option>Interior Decoration</option>
                   </select>
                 </div>
                 <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Estimated Value (MXN $)</label>
                   <input type="number" value={formData.totalValue} onChange={e => setFormData({...formData, totalValue: Number(e.target.value)})} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" />
                 </div>
               </div>
               <div className="pt-4 flex justify-end">
                 <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-600/20">
                   Register Lead
                 </button>
               </div>
             </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Pipeline;
