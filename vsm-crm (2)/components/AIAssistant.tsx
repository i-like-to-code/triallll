
import React, { useState } from 'react';
import { parseLeadFromText, getSalesInsights } from '../services/geminiService';
import { Lead } from '../types';

interface AIAssistantProps {
  leads: Lead[];
  onAddLead: (lead: Partial<Lead>) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ leads, onAddLead }) => {
  const [inputText, setInputText] = useState('');
  const [parsing, setParsing] = useState(false);
  const [insightLoading, setInsightLoading] = useState(false);
  const [insights, setInsights] = useState<string | null>(null);
  const [parsedResult, setParsedResult] = useState<any>(null);

  const handleParse = async () => {
    if (!inputText.trim()) return;
    setParsing(true);
    try {
      const result = await parseLeadFromText(inputText);
      setParsedResult(result);
    } catch (error) {
      console.error(error);
      alert('Failed to parse lead. Ensure API key is valid.');
    } finally {
      setParsing(false);
    }
  };

  const handleApply = () => {
    if (parsedResult) {
      onAddLead(parsedResult);
      setParsedResult(null);
      setInputText('');
      alert('Lead added to VSM CRM Pipeline!');
    }
  };

  const handleGetInsights = async () => {
    setInsightLoading(true);
    try {
      const text = await getSalesInsights(leads);
      setInsights(text);
    } catch (error) {
      console.error(error);
    } finally {
      setInsightLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl border border-white/10">
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
             <div className="bg-indigo-500/30 p-2 rounded-lg backdrop-blur-sm border border-white/20">
               <svg className="w-6 h-6 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
               </svg>
             </div>
             <h2 className="text-3xl font-bold tracking-tight">Magic AI Extractor</h2>
          </div>
          <p className="text-indigo-200 mb-8 text-lg max-w-xl">
            VSM AI identifies decoration services, neighborhoods in Querétaro, and project value in MXN automatically.
          </p>
          
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 ring-1 ring-white/20">
            <textarea
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-white/30 min-h-[160px] text-lg leading-relaxed"
              placeholder="e.g. Just got a WhatsApp from Mrs. Garcia. She wants luxury curtains for her penthouse in Juriquilla. Estimated budget $35,000 MXN. Need to visit next Tuesday."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <div className="flex justify-between items-center mt-6">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Powered by Gemini 3 Flash</span>
              <button
                onClick={handleParse}
                disabled={parsing || !inputText}
                className={`px-8 py-3 rounded-xl font-bold flex items-center space-x-3 transition-all transform active:scale-95 ${
                  parsing ? 'bg-indigo-400 cursor-not-allowed' : 'bg-white text-indigo-900 hover:bg-indigo-50 shadow-xl shadow-white/10'
                }`}
              >
                {parsing && (
                  <svg className="animate-spin h-5 w-5 text-indigo-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                <span>{parsing ? 'Extracting...' : 'Process Intelligence'}</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl -ml-20 -mb-20"></div>
      </div>

      {parsedResult && (
        <div className="bg-white border-2 border-indigo-100 rounded-2xl p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center space-x-4 mb-8">
            <div className="bg-indigo-100 p-3 rounded-xl">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Extracted Intelligence</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Client</label>
              <p className="text-lg font-bold text-gray-900">{parsedResult.name}</p>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Neighborhood</label>
              <p className="text-lg font-bold text-indigo-600">{parsedResult.neighborhood}</p>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Service</label>
              <p className="text-lg font-bold text-gray-900">{parsedResult.serviceType}</p>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Est. Value</label>
              <p className="text-xl font-bold text-emerald-600">${parsedResult.totalValue?.toLocaleString() || '0'} MXN</p>
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-8 border-t border-gray-100">
            <button 
              onClick={() => setParsedResult(null)}
              className="px-6 py-2 text-gray-500 font-bold hover:bg-gray-50 rounded-xl"
            >
              Discard
            </button>
            <button 
              onClick={handleApply}
              className="px-10 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 transform transition-transform hover:scale-105"
            >
              Add to CRM Pipeline
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl p-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 tracking-tight">Market Growth Advisor</h3>
            <p className="text-gray-500 font-medium">Strategic insights for VSM CRM users in Mexico.</p>
          </div>
          <button 
            onClick={handleGetInsights}
            disabled={insightLoading}
            className="flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10"
          >
             {insightLoading ? (
               <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24"></svg>
             ) : (
               <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
               </svg>
             )}
            <span>Analyze Market Performance</span>
          </button>
        </div>

        {insights ? (
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-8 text-indigo-900 leading-relaxed font-medium">
            <div className="flex items-start space-x-4">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="whitespace-pre-wrap italic">
                {insights}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl">
            <svg className="w-16 h-16 mb-4 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="font-bold uppercase tracking-widest text-[10px]">Strategic recommendations will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;
