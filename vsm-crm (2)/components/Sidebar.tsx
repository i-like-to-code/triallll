
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', hasArrow: false },
    { id: 'installations', label: 'Calendar', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', hasArrow: false },
    { id: 'whatsapp', label: 'Whatsapp', icon: 'M17.431 15.42c-.296-.149-1.755-.867-2.027-.966-.273-.1-.471-.15-.67.15-.198.298-.768.966-.941 1.165-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.371-.025-.52-.075-.148-.67-1.611-.918-2.207-.242-.588-.487-.508-.67-.517-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.756-.717 2.004-1.412.248-.695.248-1.29.173-1.412-.074-.124-.272-.198-.57-.347z', hasArrow: false },
    { id: 'marketing', label: 'Marketing', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z', hasArrow: true },
    { id: 'customers', label: 'Customers', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', hasArrow: false },
    { id: 'tasks', label: 'Tasks', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01', hasArrow: true },
    { id: 'pipeline', label: 'Sales', icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3', hasArrow: true },
    { id: 'payments', label: 'Expenses', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', hasArrow: false },
    { id: 'service-contracts', label: 'Service Contracts', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z', hasArrow: false },
    { id: 'projects', label: 'Projects', icon: 'M4 6h16M4 12h16M4 18h16', hasArrow: false },
    { id: 'tickets', label: 'Tickets', icon: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z', hasArrow: false },
    { id: 'mailbox', label: 'Mailbox', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', hasArrow: false },
    { id: 'ai-assistant', label: 'Magic AI Extractor', icon: 'M13 10V3L4 14h7v7l9-11h-7z', hasArrow: false },
    { id: 'geographic', label: 'Geo Analysis', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', hasArrow: false },
  ];

  if (!isOpen) return null;

  return (
    <aside className="w-[280px] bg-black h-full flex flex-col transition-all duration-300 ease-in-out border-r border-white/5 overflow-y-auto no-scrollbar">
      <div className="p-6 mb-2">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/10">
            <span className="text-white font-bold text-xl italic">V</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-lg tracking-tight leading-none">VSM CRM</span>
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-1">Unified System</span>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-0.5 pb-10">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-white/10 text-white shadow-lg' 
                : 'text-white/60 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center space-x-4">
              <svg className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-white/40 group-hover:text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
              </svg>
              <span className="font-medium text-[15px]">{item.label}</span>
            </div>
            {item.hasArrow && (
              <svg className="w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t border-white/10 bg-black/40 sticky bottom-0">
        <div className="flex items-center space-x-3 px-2 py-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-indigo-500/20">
            DU
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">Demo User</p>
            <p className="text-[10px] text-white/30 truncate font-bold uppercase tracking-tighter">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
