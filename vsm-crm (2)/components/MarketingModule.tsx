
import React, { useState } from 'react';
import { Campaign } from '../types';

interface Props { 
  campaigns: Campaign[]; 
  onAddCampaign: (camp: Partial<Campaign>) => void;
}

const MarketingModule: React.FC<Props> = ({ campaigns, onAddCampaign }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCampaign({ name, budget });
    setName('');
    setBudget(0);
    setIsFormVisible(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Ad Spend</p>
          <h3 className="text-2xl font-bold">${campaigns.reduce((acc, c) => acc + c.budget, 0).toLocaleString()}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Leads from Ads</p>
          <h3 className="text-2xl font-bold">{campaigns.reduce((acc, c) => acc + c.leadsGenerated, 0)}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Active Campaigns</p>
          <h3 className="text-2xl font-bold text-emerald-500">{campaigns.filter(c => c.status === 'Active').length}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">ROI Est.</p>
          <h3 className="text-2xl font-bold text-indigo-600">~3.2x</h3>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-lg font-bold">Active Campaigns</h3>
          <button 
            onClick={() => setIsFormVisible(!isFormVisible)}
            className="text-indigo-600 text-sm font-bold bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            {isFormVisible ? 'Cancel' : '+ Create Campaign'}
          </button>
        </div>

        {isFormVisible && (
          <form onSubmit={handleSubmit} className="p-6 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-end animate-in fade-in slide-in-from-top-2">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Campaign Name</label>
              <input 
                required 
                value={name} 
                onChange={e => setName(e.target.value)} 
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20 outline-none" 
                placeholder="e.g. Winter Sale"
              />
            </div>
            <div className="w-40">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Budget ($)</label>
              <input 
                type="number" 
                required 
                value={budget} 
                onChange={e => setBudget(Number(e.target.value))} 
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20 outline-none" 
              />
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold">Start Campaign</button>
          </form>
        )}

        <div className="divide-y divide-gray-50">
          {campaigns.map(camp => (
            <div key={camp.id} className="p-6 flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-gray-900">{camp.name}</p>
                  <p className="text-xs text-gray-400 font-medium">{camp.platform} • ${camp.budget.toLocaleString()} Budget</p>
                </div>
              </div>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">{camp.leadsGenerated}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Leads</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${camp.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {camp.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketingModule;
