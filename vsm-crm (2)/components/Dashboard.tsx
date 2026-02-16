
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Lead } from '../types';
import StatsCard from './StatsCard';

interface DashboardProps {
  leads: Lead[];
}

const Dashboard: React.FC<DashboardProps> = ({ leads }) => {
  const totalPipelineValue = leads.reduce((sum, l) => sum + l.totalValue, 0);
  const totalPaid = leads.reduce((sum, l) => sum + l.paidAmount, 0);
  const activeLeads = leads.filter(l => !['Installed', 'Lost Lead'].includes(l.status)).length;
  const installationCount = leads.filter(l => l.status === 'Installation Scheduled').length;

  const serviceData = [
    { name: 'Blinds', value: leads.filter(l => l.serviceType === 'Blinds').length },
    { name: 'Curtains', value: leads.filter(l => l.serviceType === 'Curtains').length },
    { name: 'Flooring', value: leads.filter(l => l.serviceType === 'Laminated Flooring').length },
    { name: 'Other', value: leads.filter(l => ['Upholstery', 'Interior Decoration'].includes(l.serviceType)).length },
  ].filter(d => d.value > 0);

  const pipelineStages = [
    'New Lead', 'Appointment Scheduled', 'Quotation Sent', 'Contract Approved', '60% Paid', 'Installation Scheduled', 'Installed'
  ];

  const pipelineData = pipelineStages.map(stage => ({
    name: stage,
    count: leads.filter(l => l.status === stage).length
  }));

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Pipeline Value" value={`$${totalPipelineValue.toLocaleString()} MXN`} trend="+15%" type="revenue" />
        <StatsCard title="Collected Revenue" value={`$${totalPaid.toLocaleString()} MXN`} trend="+8.2%" type="deal" />
        <StatsCard title="Active Projects" value={activeLeads.toString()} trend="+3" type="leads" />
        <StatsCard title="Upcoming Installs" value={installationCount.toString()} trend="Same" type="rate" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Commercial Journey Funnel</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={150} tick={{fill: '#64748b', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any) => [`${value} leads`, 'Count']}
                />
                <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Service Demand Distribution</h3>
          <div className="flex flex-col h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center flex-wrap gap-4 mt-4">
              {serviceData.map((s, idx) => (
                <div key={s.name} className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
