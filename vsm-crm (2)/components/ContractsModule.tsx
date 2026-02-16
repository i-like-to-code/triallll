
import React from 'react';
import { Lead } from '../types';

interface Props { 
  leads: Lead[]; 
  onUpdateLead: (id: string, updates: Partial<Lead>) => void;
}

const ContractsModule: React.FC<Props> = ({ leads, onUpdateLead }) => {
  const contracts = leads.filter(l => l.totalValue > 0);

  const handleSign = (id: string) => {
    onUpdateLead(id, { contractSigned: true, status: 'Contract Approved' });
    alert('Contract signed and status updated to Contract Approved!');
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-8 border-b border-gray-50 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold">Service Contracts</h3>
          <p className="text-sm text-gray-400">Automated document status and signature tracking.</p>
        </div>
        <button 
          onClick={() => alert('Feature: Template engine not connected in demo.')}
          className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-colors"
        >
          Generate New
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <tr>
              <th className="px-8 py-4">Contract ID</th>
              <th className="px-8 py-4">Client</th>
              <th className="px-8 py-4">Value</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4">Action Date</th>
              <th className="px-8 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {contracts.map(lead => (
              <tr key={lead.id} className="hover:bg-gray-50">
                <td className="px-8 py-5 text-sm font-bold text-gray-400">#VSM-{lead.id.slice(0, 4).toUpperCase()}</td>
                <td className="px-8 py-5">
                  <p className="font-bold text-gray-900">{lead.name}</p>
                  <p className="text-xs text-gray-400">{lead.serviceType}</p>
                </td>
                <td className="px-8 py-5 font-bold text-gray-900">${lead.totalValue.toLocaleString()}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${lead.contractSigned ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {lead.contractSigned ? 'Signed' : 'Pending'}
                  </span>
                </td>
                <td className="px-8 py-5 text-sm text-gray-500 font-medium">{lead.contractSigned ? '2023-10-15' : 'Awaiting...'}</td>
                <td className="px-8 py-5 text-right space-x-2">
                  {!lead.contractSigned && (
                    <button 
                      onClick={() => handleSign(lead.id)}
                      className="bg-emerald-500 text-white text-[10px] px-3 py-1.5 rounded-lg font-bold hover:bg-emerald-600 shadow-sm"
                    >
                      Quick Sign
                    </button>
                  )}
                  <button className="text-indigo-600 text-[10px] font-bold bg-indigo-50 px-3 py-1.5 rounded-lg">PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContractsModule;
