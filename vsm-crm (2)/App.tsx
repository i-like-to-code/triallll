
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar.tsx';
import Header from './components/Header.tsx';
import Dashboard from './components/Dashboard.tsx';
import Pipeline from './components/Pipeline.tsx';
import InstallationCalendar from './components/InstallationCalendar.tsx';
import PaymentsManager from './components/PaymentsManager.tsx';
import GeographicInsights from './components/GeographicInsights.tsx';
import AIAssistant from './components/AIAssistant.tsx';
import Customers from './components/Customers.tsx';
import WhatsappModule from './components/WhatsappModule.tsx';
import MarketingModule from './components/MarketingModule.tsx';
import TasksModule from './components/TasksModule.tsx';
import ContractsModule from './components/ContractsModule.tsx';
import ProjectsModule from './components/ProjectsModule.tsx';
import TicketsModule from './components/TicketsModule.tsx';
import MailboxModule from './components/MailboxModule.tsx';
import { Lead, Task, Ticket, Campaign, LeadStatus } from './types.ts';

const INITIAL_LEADS: Lead[] = [
  { id: '1', name: 'Ricardo Mendez', email: 'ricardo@mail.com', phone: '442-123-4567', neighborhood: 'Juriquilla', propertyType: 'House', serviceType: 'Blinds', status: '60% Paid', source: 'WhatsApp', totalValue: 15000, paidAmount: 9000, assignedTo: 'Sarah Connor', createdAt: '2023-10-01', lastFollowUp: '2023-10-05', contractSigned: true },
  { id: '2', name: 'Elena Gomez', email: 'elena@corp.com', phone: '442-987-6543', neighborhood: 'El Campanario', propertyType: 'House', serviceType: 'Curtains', status: 'Quotation Sent', source: 'Website', totalValue: 28000, paidAmount: 0, assignedTo: 'James Bond', createdAt: '2023-10-02', lastFollowUp: '2023-10-06', contractSigned: false },
  { id: '3', name: 'Corporate Office X', email: 'admin@x.com', phone: '442-555-0199', neighborhood: 'Centro Sur', propertyType: 'Office', serviceType: 'Laminated Flooring', status: 'Installation Scheduled', source: 'Referral', totalValue: 85000, paidAmount: 85000, assignedTo: 'Sarah Connor', createdAt: '2023-09-15', lastFollowUp: '2023-10-07', contractSigned: true, installationDate: '2023-10-25' },
  { id: '4', name: 'Sofia Ruiz', email: 'sofia@home.com', phone: '442-111-2222', neighborhood: 'Zibatá', propertyType: 'Apartment', serviceType: 'Interior Decoration', status: 'Appointment Scheduled', source: 'Instagram', totalValue: 5000, paidAmount: 0, assignedTo: 'James Bond', createdAt: '2023-10-05', lastFollowUp: '2023-10-07', contractSigned: false, appointmentDate: '2023-10-22' },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Call Ricardo for measurement', dueDate: '2023-10-20', priority: 'High', status: 'Pending' },
  { id: 't2', title: 'Prepare quotation for office project', dueDate: '2023-10-21', priority: 'Medium', status: 'Pending' },
];

const INITIAL_TICKETS: Ticket[] = [
  { id: 'tk1', subject: 'Adjustment needed for blinds', clientName: 'Ricardo Mendez', status: 'Open', priority: 'Normal', createdAt: '2023-10-18' },
];

const INITIAL_CAMPAIGNS: Campaign[] = [
  { id: 'c1', name: 'Autumn Blinds Promo', platform: 'Google Ads', leadsGenerated: 45, budget: 1200, status: 'Active' },
  { id: 'c2', name: 'Luxury Curtains Awareness', platform: 'Instagram', leadsGenerated: 28, budget: 800, status: 'Active' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Leads Handlers
  const handleAddLead = (newLead: Partial<Lead>) => {
    const lead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      name: newLead.name || 'Unknown',
      email: newLead.email || '',
      phone: newLead.phone || '',
      neighborhood: newLead.neighborhood || 'Not specified',
      propertyType: newLead.propertyType || 'House',
      serviceType: newLead.serviceType || 'Blinds',
      status: (newLead.status as any) || 'New Lead',
      source: newLead.source || 'Manual',
      totalValue: newLead.totalValue || 0,
      paidAmount: newLead.paidAmount || 0,
      assignedTo: 'Unassigned',
      createdAt: new Date().toISOString().split('T')[0],
      lastFollowUp: new Date().toISOString().split('T')[0],
      contractSigned: newLead.contractSigned || false,
    };
    setLeads([lead, ...leads]);
  };

  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads(leads.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  // Tasks Handlers
  const addTask = (title: string) => {
    if (!title.trim()) return;
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      dueDate: new Date().toISOString().split('T')[0],
      priority: 'Medium',
      status: 'Pending',
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t));
  };

  // Tickets Handlers
  const addTicket = (ticket: Partial<Ticket>) => {
    const newTicket: Ticket = {
      id: 'tk-' + Math.random().toString(36).substr(2, 5),
      subject: ticket.subject || 'New Inquiry',
      clientName: ticket.clientName || 'Unknown Client',
      status: 'Open',
      priority: ticket.priority || 'Normal',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTickets([newTicket, ...tickets]);
  };

  // Marketing Handlers
  const addCampaign = (camp: Partial<Campaign>) => {
    const newCamp: Campaign = {
      id: 'c' + Math.random().toString(36).substr(2, 5),
      name: camp.name || 'New Campaign',
      platform: camp.platform || 'Google Ads',
      leadsGenerated: 0,
      budget: camp.budget || 0,
      status: 'Active',
    };
    setCampaigns([newCamp, ...campaigns]);
  };

  return (
    <div className="flex h-screen bg-[#F8F9FD] overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          activeTab={activeTab} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10">
          {activeTab === 'dashboard' && <Dashboard leads={leads} />}
          {activeTab === 'pipeline' && (
            <Pipeline 
              leads={leads} 
              onAddLead={handleAddLead} 
              onUpdateLead={updateLead} 
            />
          )}
          {activeTab === 'installations' && <InstallationCalendar leads={leads} onUpdateLead={updateLead} />}
          {activeTab === 'payments' && <PaymentsManager leads={leads} onUpdateLead={updateLead} />}
          {activeTab === 'geographic' && <GeographicInsights leads={leads} />}
          {activeTab === 'ai-assistant' && <AIAssistant leads={leads} onAddLead={handleAddLead} />}
          {activeTab === 'customers' && <Customers leads={leads} />}
          
          {activeTab === 'whatsapp' && <WhatsappModule leads={leads} />}
          {activeTab === 'marketing' && <MarketingModule campaigns={campaigns} onAddCampaign={addCampaign} />}
          {activeTab === 'tasks' && <TasksModule tasks={tasks} onAddTask={addTask} onToggleTask={toggleTask} />}
          {activeTab === 'service-contracts' && <ContractsModule leads={leads} onUpdateLead={updateLead} />}
          {activeTab === 'projects' && <ProjectsModule leads={leads} />}
          {activeTab === 'tickets' && <TicketsModule tickets={tickets} onAddTicket={addTicket} />}
          {activeTab === 'mailbox' && <MailboxModule />}
        </main>
      </div>
    </div>
  );
};

export default App;
