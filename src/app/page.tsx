"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center text-center">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-dark p-1 rounded-2xl mb-8"
      >
        <div className="bg-brand-500/20 text-brand-200 px-4 py-2 rounded-xl text-sm font-medium border border-brand-500/30 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
             <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Next-generation AI Models Activated
        </div>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
      >
        Watch Less. <br />
        <span className="text-gradient drop-shadow-[0_0_30px_rgba(99,102,241,0.5)]">Learn More.</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 font-light leading-relaxed"
      >
        NoteTube AI extracts transcripts, generates stunning smart notes, and provides actionable insights from any YouTube video in seconds.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-5 w-full justify-center"
      >
        <Link 
          href="/summarizer" 
          className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-bold text-lg transition-all shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:shadow-[0_0_50px_rgba(99,102,241,0.8)] hover:-translate-y-1"
        >
          Get Started — It's Free
        </Link>
        <Link href="/login" className="px-8 py-4 glass hover:bg-white/10 rounded-2xl font-bold text-white text-lg transition-all shadow-lg hover:-translate-y-1">
          View Dashboard
        </Link>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left"
      >
        {[
          { title: 'Smart Summaries', desc: 'Get TLDRs and detailed bullet notes generated instantly using top-tier LLMs.' },
          { title: 'Actionable Insights', desc: 'Extract key takeaways, timestamps, and action items automatically.' },
          { title: 'Personal Library', desc: 'Save, tag, and export your personal knowledge vault to PDF securely.' }
        ].map((feature, i) => (
          <div key={i} className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 cursor-default group relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="h-14 w-14 bg-white/5 rounded-2xl border border-white/10 mb-6 flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
               {["🧠", "⚡", "📚"][i]}
             </div>
             <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
             <p className="text-gray-400 font-medium leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
