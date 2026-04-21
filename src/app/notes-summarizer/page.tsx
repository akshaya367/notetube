"use client";

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Loader2, ArrowRight } from 'lucide-react';

export default function NotesSummarizerPage() {
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [isDetailed, setIsDetailed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState<null | any>(null);

  const handleSave = async () => {
    if (!result) return;
    setIsSaving(true);
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: "Text Summary",
          tldr: result.tldr,
          content: result.detailedAnalysis 
            ? [result.detailedAnalysis, ...(Array.isArray(result.notes) ? result.notes : [JSON.stringify(result.notes)])] 
            : (Array.isArray(result.notes) ? result.notes : [JSON.stringify(result.notes)]),
          tag: "Text"
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save. Make sure you are signed in.");
      alert("Note successfully saved to your library! 📚");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSummarize = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = textRef.current?.value;
    if (!text?.trim()) return;
    
    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/summarize-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, isDetailed })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to summarize text');

      setResult(data);
    } catch (error: any) {
      alert(error.message || "An error occurred analyzing the text.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-start pt-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            Notes <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500 drop-shadow-[0_0_20px_rgba(52,211,153,0.3)]">Summarizer</span>
          </h1>
          <p className="text-gray-400">Paste your raw text, articles, or transcripts to extract AI-powered smart notes.</p>
        </div>

        <form onSubmit={handleSummarize} className="relative glass-dark p-6 rounded-3xl mb-12 shadow-2xl transition-all focus-within:ring-2 focus-within:ring-emerald-500/50">
          <div className="flex items-center gap-3 mb-4 text-emerald-400">
            <FileText className="w-6 h-6" />
            <h3 className="font-semibold">Raw Text Input</h3>
          </div>
          <textarea 
             ref={textRef}
             required
             rows={8}
             placeholder="Paste your massive text block here..."
             className="w-full bg-black/40 border border-white/10 rounded-2xl text-white text-lg p-6 focus:outline-none focus:border-emerald-500/50 placeholder-gray-500 resize-none custom-scrollbar"
          />
          <div className="flex justify-between items-center mt-4">
            <label className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-300 cursor-pointer transition-colors ml-2">
              <input 
                type="checkbox" 
                checked={isDetailed} 
                onChange={(e) => setIsDetailed(e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 bg-black/40 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-gray-900" 
              />
              Enable In-Depth Detailed Analysis
            </label>
            <button 
               type="submit" 
               disabled={isLoading}
               className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-600/50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {isLoading ? 'Processing...' : 'Summarize Text'}
            </button>
          </div>
        </form>

        {/* Results Container */}
        {result && (
           <motion.div 
             initial={{ opacity: 0, scale: 0.95, y: 20 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             className="glass p-8 rounded-3xl relative overflow-hidden"
           >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-500"></div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-emerald-400" />
                  Text Analysis Results
                </h2>
                <button
                   onClick={handleSave}
                   disabled={isSaving}
                   className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-4 py-2 rounded-lg font-semibold transition-all text-sm flex items-center gap-2"
                >
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {isSaving ? 'Saving...' : 'Save to Library'}
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-emerald-400 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                     TL;DR
                  </h3>
                  <p className="text-gray-300 leading-relaxed bg-black/20 p-5 rounded-2xl border border-white/5 shadow-inner">
                    {typeof result.tldr === 'string' ? result.tldr : JSON.stringify(result.tldr)}
                  </p>
                </div>
                
                {result.detailedAnalysis && (
                  <div>
                    <h3 className="text-blue-400 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                       <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                       In-Depth Analysis
                    </h3>
                    <div className="text-gray-300 leading-relaxed bg-black/20 p-6 rounded-2xl border border-white/5 shadow-inner whitespace-pre-wrap">
                      {typeof result.detailedAnalysis === 'string' ? result.detailedAnalysis : JSON.stringify(result.detailedAnalysis)}
                    </div>
                  </div>
                )}
                
                <div>
                  <h3 className="text-cyan-400 font-semibold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                     <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                     Key Notes
                  </h3>
                  <ul className="space-y-3">
                    {Array.isArray(result.notes) ? result.notes.map((note: any, i: number) => (
                      <li key={i} className="flex flex-start gap-4 text-gray-300 bg-black/20 p-4 rounded-2xl border border-white/5 shadow-inner transition-colors hover:bg-black/30">
                        <ArrowRight className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{typeof note === 'string' ? note : JSON.stringify(note)}</span>
                      </li>
                    )) : (
                      <li className="text-gray-300 leading-relaxed bg-black/20 p-4 rounded-2xl border border-white/5">{typeof result.notes === 'string' ? result.notes : JSON.stringify(result.notes)}</li>
                    )}
                  </ul>
                </div>
              </div>
           </motion.div>
        )}
      </motion.div>
    </div>
  );
}
