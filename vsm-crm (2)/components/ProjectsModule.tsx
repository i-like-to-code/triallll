
import React from 'react';
import { Lead } from '../types';

interface Props { leads: Lead[]; }

const ProjectsModule: React.FC<Props> = ({ leads }) => {
  const activeProjects = leads.filter(l => !['Lost Lead', 'Installed'].includes(l.status));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">In Measurement</p>
          <h3 className="text-2xl font-bold">{leads.filter(l => l.status === 'Appointment Scheduled').length}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Orders in Factory</p>
          <h3 className="text-2xl font-bold">{leads.filter(l => l.status === '60% Paid').length}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Ready for Delivery</p>
          <h3 className="text-2xl font-bold">{leads.filter(l => l.status === 'Installation Scheduled').length}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Avg. Cycle Time</p>
          <h3 className="text-2xl font-bold">14 Days</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {activeProjects.map(project => (
          <div key={project.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="text-lg font-bold text-gray-900">{project.name}</h4>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">{project.serviceType} Project</p>
              </div>
              <div className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                {project.status}
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-gray-500">Project Completion</span>
                <span className="font-bold text-indigo-600">65%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[65%]"></div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-50 text-center">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Materials</p>
                  <p className="text-xs font-bold text-green-500 uppercase">Ordered</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Production</p>
                  <p className="text-xs font-bold text-amber-500 uppercase">In Progress</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Est. Date</p>
                  <p className="text-xs font-bold text-gray-800 uppercase">Oct 28</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsModule;
