"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Video, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    fetch('/api/notes')
      .then(res => {
         if (!res.ok) throw new Error("Please log in to view your library.");
         return res.json();
      })
      .then(data => {
         // data should be an array
         if (Array.isArray(data)) {
           setNotes(data);
         } else {
           setNotes([]);
         }
      })
      .catch(err => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  const [selectedNote, setSelectedNote] = useState<any | null>(null);

  // Close modal when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNote(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="pt-8 relative">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">My Library</h1>
            <p className="text-gray-400">View and manage all your securely saved video notes.</p>
          </div>
          
          <div className="flex gap-3">
            <Link href="/notes-summarizer" className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-xl font-semibold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]">
              + Text Summary
            </Link>
            <Link href="/summarizer" className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-3 rounded-xl font-semibold transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_20px_rgba(99,102,241,0.6)]">
              + YouTube Summary
            </Link>
          </div>
       </div>

       <div className="relative mb-10 w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search summaries..." 
            className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-500 transition-colors shadow-inner"
          />
       </div>

       {isLoading ? (
          <div className="flex justify-center my-20">
             <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          </div>
       ) : error ? (
          <div className="text-red-400 text-center my-20 font-semibold">{error}</div>
       ) : notes.length === 0 ? (
          <div className="text-center my-20">
             <h2 className="text-2xl font-bold text-white mb-2">No notes yet</h2>
             <p className="text-gray-400">Start summarizing videos to build your library!</p>
          </div>
       ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note, i) => (
               <motion.div 
                 key={note.id}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 onClick={() => setSelectedNote(note)}
                 className="glass p-6 flex flex-col justify-between rounded-2xl hover:scale-[1.03] transition-transform duration-300 cursor-pointer group"
               >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-brand-500/20 transition-colors">
                         <Video className="w-5 h-5 text-brand-300" />
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                        {note.tag || "Youtube"}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 leading-snug tracking-tight">{note.title}</h3>
                    <p className="text-sm text-gray-400 line-clamp-3 mb-4">{note.tldr}</p>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-500 border-t border-white/10 pt-4 mt-auto">
                     <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                     <ArrowRight className="w-4 h-4 group-hover:text-brand-400 group-hover:translate-x-1 transition-all" />
                  </div>
               </motion.div>
            ))}
          </div>
       )}

       {/* Detailed Note Modal Popup */}
       {selectedNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setSelectedNote(null)}
               className="absolute inset-0 bg-black/60 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 20 }}
               className="glass-dark relative z-10 w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10"
             >
                <button 
                  onClick={() => setSelectedNote(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>

                <div className="mb-8">
                  <div className="inline-block px-3 py-1 bg-brand-500/20 border border-brand-500/30 rounded-full text-brand-300 text-sm font-semibold mb-4">
                    {selectedNote.tag || "Summary"}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">{selectedNote.title}</h2>
                  <div className="flex items-center gap-4 text-sm text-gray-400 border-b border-white/10 pb-6">
                    <span>{new Date(selectedNote.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="mb-10">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-400">⚡</span>
                     TLDR;
                  </h3>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-gray-300 leading-relaxed text-lg shadow-inner">
                    {selectedNote.tldr}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-400">📑</span>
                    Key Takeaways
                  </h3>
                  <div className="space-y-4">
                    {Array.isArray(selectedNote.content) ? selectedNote.content.map((point: any, idx: number) => (
                       <div key={idx} className="flex gap-4 items-start p-5 rounded-2xl bg-black/40 border border-white/5 hover:border-brand-500/30 transition-colors group">
                          <div className="w-8 h-8 rounded-full bg-brand-600/20 text-brand-400 flex items-center justify-center font-bold text-sm shrink-0 border border-brand-500/30 group-hover:bg-brand-500 group-hover:text-white transition-all">
                             {idx + 1}
                          </div>
                          <div className="flex-1">
                             <div className="text-gray-200 leading-relaxed break-words whitespace-pre-wrap">
                               {typeof point === 'object' && point !== null ? JSON.stringify(point, null, 2) : String(point)}
                             </div>
                          </div>
                       </div>
                    )) : (
                       <div className="p-5 rounded-2xl bg-black/40 border border-white/5 text-gray-200 whitespace-pre-wrap">
                         {String(selectedNote.content)}
                       </div>
                    )}
                  </div>
                </div>
             </motion.div>
          </div>
       )}
    </div>
  );
}
