
import React, { useState } from 'react';
import { Ticket } from '../types';

interface Props { 
  tickets: Ticket[]; 
  onAddTicket: (ticket: Partial<Ticket>) => void;
}

const TicketsModule: React.FC<Props> = ({ tickets, onAddTicket }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [client, setClient] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTicket({ subject, clientName: client, priority: 'Normal' });
    setSubject('');
    setClient('');
    setIsFormOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">Support & Feedback</h3>
            <p className="text-sm text-gray-400">Post-installation support and service requests.</p>
          </div>
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-black transition-colors"
          >
            {isFormOpen ? 'Cancel' : 'Open New Ticket'}
          </button>
        </div>

        {isFormOpen && (
          <form onSubmit={handleAdd} className="p-8 bg-gray-50 border-b border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-4 items-end animate-in fade-in slide-in-from-top-2">
            <div className="md:col-span-1">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-widest">Issue Subject</label>
              <input required value={subject} onChange={e => setSubject(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20" placeholder="e.g. Scratched flooring" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-widest">Client Name</label>
              <input required value={client} onChange={e => setClient(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20" placeholder="Client Name" />
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold">Submit Ticket</button>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <tr>
                <th className="px-8 py-4">Ticket</th>
                <th className="px-8 py-4">Client</th>
                <th className="px-8 py-4">Priority</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tickets.map(ticket => (
                <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-5">
                    <p className="font-bold text-gray-900">{ticket.subject}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">#{ticket.id}</p>
                  </td>
                  <td className="px-8 py-5 text-sm font-medium text-gray-700">{ticket.clientName}</td>
                  <td className="px-8 py-5">
                    <span className={`text-[10px] font-bold uppercase ${ticket.priority === 'Urgent' ? 'text-red-600' : 'text-gray-500'}`}>{ticket.priority}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${ticket.status === 'Open' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-indigo-600 text-xs font-bold hover:underline bg-indigo-50 px-3 py-1 rounded-md">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {tickets.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic">No support tickets currently active.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketsModule;
