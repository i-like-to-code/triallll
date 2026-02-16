
import React from 'react';
import { Lead } from '../types';

interface PaymentsProps {
  leads: Lead[];
  onUpdateLead: (id: string, updates: Partial<Lead>) => void;
}

const PaymentsManager: React.FC<PaymentsProps> = ({ leads, onUpdateLead }) => {
  const financialLeads = leads.filter(l => l.totalValue > 0);

  const handleRecordPayment = (id: string, currentPaid: number, total: number) => {
    // Basic logic: if not fully paid, assume we're collecting the next milestone
    let newPaid = currentPaid;
    let nextStatus = '';
    
    if (currentPaid < total * 0.6) {
      newPaid = total * 0.6;
      nextStatus = '60% Paid';
    } else {
      newPaid = total;
      nextStatus = 'Installation Scheduled';
    }
    
    onUpdateLead(id, { paidAmount: newPaid, status: nextStatus as any });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-xl shadow-indigo-600/20">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1">Pending 60% Advance</p>
          <h3 className="text-3xl font-bold">${leads.filter(l => l.status === 'Contract Approved').reduce((s,l) => s + (l.totalValue * 0.6), 0).toLocaleString()} MXN</h3>
        </div>
        <div className="bg-emerald-500 p-6 rounded-2xl text-white shadow-xl shadow-emerald-500/20">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1">Pending 40% Final</p>
          <h3 className="text-3xl font-bold">${leads.filter(l => l.status === '60% Paid').reduce((s,l) => s + (l.totalValue * 0.4), 0).toLocaleString()} MXN</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-200">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Outstanding</p>
          <h3 className="text-3xl font-bold text-gray-800">${leads.reduce((s,l) => s + (l.totalValue - l.paidAmount), 0).toLocaleString()} MXN</h3>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Financial Records (MXN)</h2>
          <p className="text-sm text-gray-500">Tracking split payments for residential and commercial projects.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <tr>
                <th className="px-8 py-4">Client / Project</th>
                <th className="px-8 py-4">Total Value</th>
                <th className="px-8 py-4">Collected</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Progress</th>
                <th className="px-8 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {financialLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-5">
                    <p className="font-bold text-gray-900 leading-tight">{lead.name}</p>
                    <p className="text-[11px] text-gray-400 uppercase font-medium">{lead.serviceType}</p>
                  </td>
                  <td className="px-8 py-5 font-bold text-gray-800">${lead.totalValue.toLocaleString()} MXN</td>
                  <td className="px-8 py-5 font-bold text-emerald-600">${lead.paidAmount.toLocaleString()} MXN</td>
                  <td className="px-8 py-5">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${lead.paidAmount >= lead.totalValue ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="w-24">
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${lead.paidAmount >= lead.totalValue ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                          style={{ width: `${(lead.paidAmount / lead.totalValue) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      onClick={() => handleRecordPayment(lead.id, lead.paidAmount, lead.totalValue)}
                      disabled={lead.paidAmount >= lead.totalValue}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all ${lead.paidAmount >= lead.totalValue ? 'text-gray-300 border-gray-100 cursor-not-allowed' : 'text-indigo-600 border-indigo-100 hover:bg-indigo-50'}`}
                    >
                      {lead.paidAmount >= lead.totalValue ? 'Fully Paid' : 'Record Milestone'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentsManager;
