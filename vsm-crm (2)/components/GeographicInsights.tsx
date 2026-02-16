
import React from 'react';
import { Lead } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface GeoProps {
  leads: Lead[];
}

const GeographicInsights: React.FC<GeoProps> = ({ leads }) => {
  const neighborhoodDataMap: Record<string, { name: string, leads: number, value: number }> = {};
  
  leads.forEach(l => {
    if (!neighborhoodDataMap[l.neighborhood]) {
      neighborhoodDataMap[l.neighborhood] = { name: l.neighborhood, leads: 0, value: 0 };
    }
    neighborhoodDataMap[l.neighborhood].leads += 1;
    neighborhoodDataMap[l.neighborhood].value += l.totalValue;
  });

  const chartData = Object.values(neighborhoodDataMap).sort((a,b) => b.value - a.value);

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Queretaro Market Density</h2>
        <p className="text-gray-500 text-sm mb-8">Analyzing revenue in MXN across zones to optimize marketing spend.</p>
        
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 50 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: any) => [`$${value.toLocaleString()} MXN`, 'Total Value']}
              />
              <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chartData.map((item, idx) => (
          <div key={item.name} className="bg-white p-6 rounded-xl border border-gray-100 flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                <h4 className="font-bold text-gray-800">{item.name}</h4>
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.leads} Projects</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-indigo-600">${item.value.toLocaleString()} MXN</p>
              <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Market Share</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeographicInsights;
