
import React, { useState } from 'react';

const MailboxModule: React.FC = () => {
  const [activeMailIndex, setActiveMailIndex] = useState<number | null>(0);
  const [emails, setEmails] = useState([
    { id: 1, from: 'contracts@vsm-crm.com', subject: 'Digital Signature Completed - Mendez Project', preview: 'The client has signed the document electronically...', time: '10:45 AM', content: 'Digital signature for the Mendez residence (Juriquilla) has been verified. The 60% payment link has been automatically triggered to their WhatsApp.' },
    { id: 2, from: 'google-ads@noreply.com', subject: 'Weekly Performance Report', preview: 'Your campaign ROI has increased by 15% this week...', time: '09:12 AM', content: 'Your primary campaign "Autumn Blinds Promo" generated 45 leads this week at a cost of $26.60 per lead. Conversion to measurement visits is currently at 42%.' },
    { id: 3, from: 'notification@vsm-crm.com', subject: 'New Lead: Maria Lopez', preview: 'A new lead has been captured from your website form...', time: 'Yesterday', content: 'Lead details captured:\nName: Maria Lopez\nService: Laminated Flooring\nArea: Zibata\nStatus: New Lead' },
  ]);

  const handleArchive = (id: number) => {
    setEmails(emails.filter(e => e.id !== id));
    setActiveMailIndex(emails.length > 1 ? 0 : null);
    alert('Email archived.');
  };

  const handleReply = () => {
    alert('Reply window simulated. Message drafted.');
  };

  return (
    <div className="flex h-[calc(100vh-160px)] bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="w-1/3 border-r border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
          <h3 className="text-lg font-bold">Inbox</h3>
          <div className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded-full">{emails.length} Messages</div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {emails.map((email, idx) => (
            <button
              key={email.id}
              onClick={() => setActiveMailIndex(idx)}
              className={`w-full p-6 text-left hover:bg-gray-50 transition-all ${activeMailIndex === idx ? 'bg-indigo-50 border-r-4 border-indigo-500' : ''}`}
            >
              <div className="flex justify-between mb-1">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{email.from.split('@')[0]}</span>
                <span className="text-[10px] text-gray-400 font-bold">{email.time}</span>
              </div>
              <p className="font-bold text-gray-900 text-sm truncate mb-1">{email.subject}</p>
              <p className="text-xs text-gray-500 line-clamp-2">{email.preview}</p>
            </button>
          ))}
          {emails.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic text-sm">You've reached Inbox Zero!</div>
          )}
        </div>
      </div>
      <div className="flex-1 bg-gray-50/20 flex flex-col">
        {activeMailIndex !== null && emails[activeMailIndex] ? (
          <div className="p-10 flex-1 overflow-y-auto animate-in fade-in duration-300">
            <div className="flex justify-between items-start mb-8">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">{emails[activeMailIndex].subject}</h2>
                <div className="flex items-center space-x-2">
                   <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shadow-md">
                     {emails[activeMailIndex].from[0].toUpperCase()}
                   </div>
                   <div>
                    <p className="text-sm font-bold text-gray-900">{emails[activeMailIndex].from}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Received via VSM SMTP</p>
                   </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={handleReply}
                  className="p-2.5 bg-white hover:bg-indigo-50 rounded-xl border border-gray-100 shadow-sm transition-all group"
                  title="Reply"
                >
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                </button>
                <button 
                  onClick={() => handleArchive(emails[activeMailIndex].id)}
                  className="p-2.5 bg-white hover:bg-emerald-50 rounded-xl border border-gray-100 shadow-sm transition-all group"
                  title="Archive"
                >
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                </button>
                <button 
                  onClick={() => handleArchive(emails[activeMailIndex].id)}
                  className="p-2.5 bg-white hover:bg-rose-50 rounded-xl border border-gray-100 shadow-sm transition-all group"
                  title="Delete"
                >
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
            <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl shadow-indigo-500/5 min-h-[400px]">
               <p className="text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
                 {emails[activeMailIndex].content}
               </p>
               <div className="mt-12 pt-8 border-t border-gray-50 text-gray-300 text-xs italic">
                 Sent via VSM CRM Automated Messaging Hub. Confidential.
               </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-300 space-y-4">
            <svg className="w-20 h-20 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="font-bold uppercase tracking-widest text-[10px]">Select a message to view content</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MailboxModule;
