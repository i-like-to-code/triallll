
import React, { useState } from 'react';
import { Task } from '../types';

interface Props { 
  tasks: Task[]; 
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void; 
}

const TasksModule: React.FC<Props> = ({ tasks, onAddTask, onToggleTask }) => {
  const [newTitle, setNewTitle] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onAddTask(newTitle);
      setNewTitle('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-bold">Team Tasks</h3>
          <div className="flex space-x-2">
            <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">Today</span>
            <span className="bg-gray-100 text-gray-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase cursor-pointer hover:bg-gray-200">Upcoming</span>
          </div>
        </div>
        <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
          {tasks.map(task => (
            <div key={task.id} className="p-6 flex items-center space-x-4 hover:bg-gray-50 group">
              <button 
                onClick={() => onToggleTask(task.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.status === 'Completed' ? 'bg-indigo-600 border-indigo-600' : 'border-gray-200 hover:border-indigo-400'}`}
              >
                {task.status === 'Completed' && <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
              </button>
              <div className="flex-1">
                <p className={`font-bold transition-all ${task.status === 'Completed' ? 'text-gray-300 line-through' : 'text-gray-900'}`}>{task.title}</p>
                <p className="text-xs text-gray-400">Due: {task.dueDate}</p>
              </div>
              <div className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${task.priority === 'High' ? 'bg-red-50 text-red-600' : task.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                {task.priority}
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="p-10 text-center text-gray-400 text-sm italic">No pending tasks. Great job!</div>
          )}
        </div>
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <input 
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm" 
            placeholder="Type a new task and press enter..." 
          />
        </div>
      </div>
    </div>
  );
};

export default TasksModule;
