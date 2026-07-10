'use client';

import { useState } from 'react';
import { useAnalyzeTicketMutation } from '../../lib/redux/api';

export default function TicketAnalysisDashboard() {
  const [complaint, setComplaint] = useState('I sent 5000 taka to a wrong number around 2pm today');
  const [analyzeTicket, { data, isLoading }] = useAnalyzeTicketMutation();

  const handleAnalyze = async () => {
    // Constructing the payload based on your example
    const payload = {
      ticket_id: "TKT-001",
      complaint: complaint,
      language: "en",
      channel: "in_app_chat",
      user_type: "customer",
      campaign_context: "boishakh_bonanza_day_1",
      transaction_history: [
        {
          transaction_id: "TXN-9101",
          timestamp: "2026-04-14T14:08:22Z",
          type: "transfer",
          amount: 5000,
          counterparty: "+8801719876543",
          status: "completed"
        }
      ]
    };

    try {
      await analyzeTicket(payload).unwrap();
    } catch (error) {
      console.error("Failed to analyze ticket:", error);
    }
  };

  // The parsed backend response
  const analysis = data; // If your backend wraps it in { data: {...} }, change this to data?.data

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 p-4 md:p-8 font-sans relative overflow-hidden">
      
      {/* SkyMorphosom Ambient Background Blurs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-sky-300/30 rounded-full mix-blend-multiply filter blur-[120px] pointer-events-none"></div>
      <div className="fixed top-[20%] right-[-5%] w-[35rem] h-[35rem] bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[20%] w-[45rem] h-[45rem] bg-blue-300/20 rounded-full mix-blend-multiply filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        
        {/* LEFT PANEL: Ticket Input */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <h2 className="text-2xl font-black text-slate-800 mb-6 tracking-tight">
              Customer Context
            </h2>
            
            {/* Context Widget */}
            <div className="mb-6 bg-gradient-to-r from-sky-100/50 to-blue-50/50 backdrop-blur-md p-5 rounded-2xl border border-sky-200/60 shadow-inner flex flex-col gap-1">
               <div className="flex items-center gap-2 mb-1">
                 <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                 <p className="text-xs font-bold text-sky-700 uppercase tracking-widest">Attached Transaction (TXN-9101)</p>
               </div>
               <p className="text-sm font-medium text-slate-600 flex gap-3 divide-x divide-sky-200/80">
                 <span>Type: <strong className="text-slate-800">Transfer</strong></span>
                 <span className="pl-3">Amount: <strong className="text-slate-800">5000 BDT</strong></span>
                 <span className="pl-3">Status: <strong className="text-sky-600">Completed</strong></span>
               </p>
            </div>

            {/* Input Area */}
            <div className="relative group">
              <textarea
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                className="w-full h-40 p-5 bg-white/50 backdrop-blur-sm border border-white/60 rounded-2xl focus:ring-4 focus:ring-sky-200/50 focus:border-sky-300 outline-none resize-none transition-all duration-300 text-slate-700 placeholder:text-slate-400 shadow-inner text-lg leading-relaxed"
                placeholder="Enter customer complaint here..."
              />
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="mt-6 w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-all duration-300 flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Analysis...
                </>
              ) : 'Analyze Ticket'}
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: AI Analysis Results */}
        <div className="md:col-span-1">
          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80 h-full flex flex-col transition-all duration-300">
            <h2 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-indigo-600 mb-8 flex items-center gap-2">
              ✨ AI Copilot 
            </h2>

            {!analysis ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 opacity-70">
                <div className="w-16 h-16 mb-4 rounded-full bg-gradient-to-tr from-sky-100 to-indigo-100 flex items-center justify-center border border-white shadow-sm">
                  <svg className="w-8 h-8 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <p className="font-medium text-center">Awaiting context.<br/>Submit a ticket to generate insights.</p>
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Badges Section */}
                <div className="flex flex-wrap gap-2">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-sm backdrop-blur-md ${
                    analysis.severity === 'high' 
                      ? 'bg-red-50/80 text-red-600 border-red-200' 
                      : 'bg-amber-50/80 text-amber-600 border-amber-200'
                  }`}>
                    {analysis.severity} Severity
                  </span>
                  <span className="bg-blue-50/80 text-blue-600 border border-blue-200 shadow-sm backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    {analysis.department.replace('_', ' ')}
                  </span>
                  <span className="bg-emerald-50/80 text-emerald-600 border border-emerald-200 shadow-sm backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-wider">
                    {Math.round(analysis.confidence * 100)}% Match
                  </span>
                </div>

                <div className="space-y-6">
                  {/* Agent Summary */}
                  <div>
                    <h3 className="text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-4 border-t border-slate-300"></span>
                      Agent Summary
                    </h3>
                    <p className="text-sm text-slate-700 bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white shadow-sm leading-relaxed">
                      {analysis.agent_summary}
                    </p>
                  </div>

                  {/* Suggested Next Action */}
                  <div>
                    <h3 className="text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-4 border-t border-slate-300"></span>
                      Next Action
                    </h3>
                    <p className="text-sm text-slate-800 font-medium bg-gradient-to-r from-amber-50/50 to-orange-50/50 backdrop-blur-md p-4 rounded-2xl border border-amber-100/50 shadow-sm leading-relaxed">
                      {analysis.recommended_next_action}
                    </p>
                  </div>

                  {/* Draft Auto-Reply */}
                  <div>
                    <h3 className="text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-4 border-t border-slate-300"></span>
                      Draft Auto-Reply
                    </h3>
                    <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 backdrop-blur-md border border-blue-100/50 p-5 rounded-2xl relative shadow-sm">
                      <svg className="absolute top-3 right-3 w-5 h-5 text-blue-200" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                      <p className="text-sm text-blue-900/90 italic leading-relaxed pr-6 relative z-10">
                        "{analysis.customer_reply}"
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}