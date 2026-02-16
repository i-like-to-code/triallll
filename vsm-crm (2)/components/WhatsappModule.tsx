
import React, { useState } from 'react';
import { Lead } from '../types';

interface Props { leads: Lead[]; }

const WhatsappModule: React.FC<Props> = ({ leads }) => {
  const [selectedLeadId, setSelectedLeadId] = useState(leads[0]?.id);
  const selectedLead = leads.find(l => l.id === selectedLeadId);

  return (
    <div className="flex h-[calc(100vh-160px)] bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="w-1/3 border-r border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold">Active Conversations</h3>
        </div>
        <div className="flex-1 overflow-y-auto">
          {leads.map(lead => (
            <button
              key={lead.id}
              onClick={() => setSelectedLeadId(lead.id)}
              className={`w-full p-4 flex items-center space-x-3 hover:bg-gray-50 transition-colors ${selectedLeadId === lead.id ? 'bg-indigo-50 border-r-4 border-indigo-500' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold uppercase">
                {lead.name.slice(0, 2)}
              </div>
              <div className="text-left overflow-hidden">
                <p className="font-bold text-gray-900 truncate">{lead.name}</p>
                <p className="text-xs text-gray-500 truncate">{lead.serviceType} inquiry...</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col bg-gray-50/50">
        {selectedLead ? (
          <>
            <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                  {selectedLead.name[0]}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{selectedLead.name}</p>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online</p>
                </div>
              </div>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm">View CRM Record</button>
            </div>
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              <div className="max-w-[70%] bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-sm border border-gray-100">
                Hi! I'm interested in some {selectedLead.serviceType} for my house in {selectedLead.neighborhood}.
              </div>
              <div className="max-w-[70%] ml-auto bg-indigo-600 text-white p-4 rounded-2xl rounded-tr-none shadow-md text-sm">
                Hello {selectedLead.name.split(' ')[0]}! We'd love to help. Would you like to schedule a measurement visit?
              </div>
            </div>
            <div className="p-4 bg-white border-t border-gray-100 flex space-x-4">
              <input className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none ring-0 border-none" placeholder="Type a message..." />
              <button className="bg-indigo-600 text-white p-3 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsappModule;
