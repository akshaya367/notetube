"use client";

import Link from 'next/link';
import { PlaySquare, LogIn, LogOut, LayoutDashboard, Sparkles, FileText } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
        
        {/* Left Side: Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-brand-500 rounded-lg group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <PlaySquare className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-400 group-hover:to-fuchsia-500 transition-colors">
            NoteTube<span className="text-brand-400">.AI</span>
          </span>
        </Link>
        
        {/* Center: Main Navigation Pages */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-6">
           <Link href="/summarizer" className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors flex items-center gap-1.5">
             <Sparkles className="w-4 h-4" />
             YouTube Summarizer
           </Link>
           <Link href="/notes-summarizer" className="text-sm font-medium text-gray-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5">
             <FileText className="w-4 h-4" />
             Text Summarizer
           </Link>
        </div>

        {/* Right Side: Auth / Dashboard */}
        <div className="flex items-center gap-4">
          {session ? (
            <>
              <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium border border-white/10 text-white">
                <LayoutDashboard className="w-4 h-4 text-brand-300" />
                <span className="hidden sm:inline">My Library</span>
              </Link>
              <button 
                onClick={() => signOut({ callbackUrl: '/' })} 
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-colors text-sm font-medium border border-red-500/20 text-red-400"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <Link href="/login" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] text-sm font-bold text-white">
              <LogIn className="w-4 h-4" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
