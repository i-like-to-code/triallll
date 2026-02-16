
import React from 'react';

interface HeaderProps {
  activeTab: string;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onToggleSidebar }) => {
  const getTitle = () => {
    switch(activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'pipeline': return 'Sales Pipeline';
      case 'installations': return 'Installation Schedule';
      case 'payments': return 'Financial Tracking';
      case 'customers': return 'Customer Directory';
      case 'geographic': return 'Market Analysis';
      case 'ai-assistant': return 'Magic AI Extractor';
      case 'whatsapp': return 'WhatsApp Communications';
      case 'marketing': return 'Marketing Hub';
      case 'tasks': return 'Team Tasks';
      case 'service-contracts': return 'Contract Repository';
      case 'projects': return 'Project Oversight';
      case 'tickets': return 'Service Tickets';
      case 'mailbox': return 'Inbox';
      default: return 'VSM CRM';
    }
  };

  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-30">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 rounded-xl hover:bg-gray-50 lg:hidden"
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{getTitle()}</h1>
      </div>

      <div className="flex items-center space-x-6">
        <div className="relative hidden xl:block">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            className="block w-80 pl-11 pr-4 py-2.5 border border-gray-100 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-sm transition-all"
            placeholder="Search everything..."
            type="search"
          />
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-2.5 right-2.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
          <div className="h-8 w-px bg-gray-100 mx-2"></div>
          <div className="flex items-center space-x-3 cursor-pointer p-1 pr-3 hover:bg-gray-50 rounded-xl transition-all">
            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-600/20">
              V
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-gray-900 leading-none">VSM User</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">HQ Central</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
