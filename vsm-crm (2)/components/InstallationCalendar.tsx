
import React from 'react';
import { Lead } from '../types';

interface CalendarProps {
  leads: Lead[];
  onUpdateLead: (id: string, updates: Partial<Lead>) => void;
}

const InstallationCalendar: React.FC<CalendarProps> = ({ leads, onUpdateLead }) => {
  const scheduledProjects = leads.filter(l => l.status === 'Installation Scheduled' || l.status === 'Appointment Scheduled');

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-8 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Installation & Visits</h2>
          <p className="text-gray-500 text-sm">Managing field team assignments and project completions.</p>
        </div>
        <div className="flex items-center space-x-2 bg-gray-50 p-1 rounded-lg">
           <button className="px-4 py-1 text-sm font-bold text-gray-600 bg-white rounded shadow-sm">Upcoming</button>
           <button className="px-4 py-1 text-sm font-bold text-gray-400 hover:text-gray-600">Past</button>
        </div>
      </div>

      <div className="p-8">
        {scheduledProjects.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">No installations scheduled</h3>
            <p className="text-gray-500 max-w-xs mx-auto">Once leads reach the installation stage or appointments are booked, they will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scheduledProjects.map(project => (
              <div key={project.id} className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50 hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${project.status.includes('Install') ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {project.status.includes('Install') ? 'Installation' : 'Measure Visit'}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Date</p>
                    <p className="text-sm font-bold text-gray-900">{project.installationDate || project.appointmentDate || 'TBD'}</p>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">{project.name}</h4>
                <p className="text-sm text-gray-500 mb-4">{project.neighborhood} • {project.serviceType}</p>
                
                <div className="bg-white p-3 rounded-xl border border-gray-100 mb-6">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400 font-bold uppercase">Assigned Technician</span>
                    <span className="text-indigo-600 font-bold">Unassigned</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-0"></div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => onUpdateLead(project.id, { status: 'Installed' })}
                    className="flex-1 bg-white border border-gray-200 text-gray-700 py-2 rounded-lg font-bold text-xs hover:bg-gray-50"
                  >
                    Confirm Work
                  </button>
                  <button className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InstallationCalendar;
