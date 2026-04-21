"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, UserPlus, KeyRound, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

type AuthMode = 'login' | 'signup' | 'forgot';

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const router = useRouter();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const callback = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (callback?.error) {
      setError(callback.error);
      setIsLoading(false);
    } else if (callback?.ok) {
      router.push('/dashboard');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password
        }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      // Automatically log them in after registration
      const callback = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (callback?.ok) {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center py-12">
      <motion.div 
        layout
        className="w-full max-w-md glass-dark p-10 rounded-3xl relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-fuchsia-500"></div>

        <AnimatePresence mode="wait">
          {mode === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-brand-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-brand-500/30">
                   <LogIn className="w-8 h-8 text-brand-400" />
                </div>
                <h1 className="text-3xl font-bold mb-2 text-white">Welcome Back</h1>
                <p className="text-gray-400 text-sm">Sign in to save and view your smart notes</p>
                {error && <p className="text-red-400 text-sm mt-3 font-semibold">{error}</p>}
              </div>

              <div className="space-y-4 mb-6">
                <button 
                  onClick={() => { setIsLoading(true); signIn('google', { callbackUrl: '/summarizer' }); }}
                  disabled={isLoading}
                  className="w-full bg-white text-black hover:bg-gray-100 px-6 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    <path d="M1 1h22v22H1z" fill="none"/>
                  </svg>
                  Continue with Google
                </button>

                <div className="flex items-center gap-4 py-2">
                  <div className="h-px bg-white/10 flex-1"></div>
                  <span className="text-gray-500 text-sm font-semibold">OR</span>
                  <div className="h-px bg-white/10 flex-1"></div>
                </div>

              <form className="space-y-4" onSubmit={handleLogin}>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" required className="w-full bg-black/40 border border-white/10 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-brand-500 transition-colors placeholder-gray-500" />
                </div>
                
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required className="w-full bg-black/40 border border-white/10 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-brand-500 transition-colors placeholder-gray-500" />
                </div>

                <div className="flex justify-end">
                  <button type="button" onClick={() => { setMode('forgot'); setError(''); }} className="text-sm font-medium text-brand-400 hover:text-brand-300 hover:underline transition-colors">
                    Forgot password?
                  </button>
                </div>

                <button type="submit" disabled={isLoading} className="w-full bg-brand-600 hover:bg-brand-500 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] mt-2 disabled:opacity-50">
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
              </div>

              <div className="mt-8 text-center text-sm text-gray-400">
                Don't have an account?{' '}
                <button onClick={() => { setMode('signup'); setError(''); }} className="font-semibold text-white hover:text-brand-400 transition-colors">
                  Create one now
                </button>
              </div>
            </motion.div>
          )}

          {mode === 'signup' && (
            <motion.div
              key="signup"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-fuchsia-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-fuchsia-500/30">
                   <UserPlus className="w-8 h-8 text-fuchsia-400" />
                </div>
                <h1 className="text-3xl font-bold mb-2 text-white">Create Account</h1>
                <p className="text-gray-400 text-sm">Start supercharging your learning instantly.</p>
                {error && <p className="text-red-400 text-sm mt-3 font-semibold">{error}</p>}
              </div>

              <form className="space-y-4 mb-6" onSubmit={handleRegister}>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required className="w-full bg-black/40 border border-white/10 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-brand-500 transition-colors placeholder-gray-500" />
                </div>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" required className="w-full bg-black/40 border border-white/10 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-brand-500 transition-colors placeholder-gray-500" />
                </div>
                
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create Password" minLength={6} required className="w-full bg-black/40 border border-white/10 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-brand-500 transition-colors placeholder-gray-500" />
                </div>

                <button type="submit" disabled={isLoading} className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(192,38,211,0.4)] mt-4 disabled:opacity-50">
                  {isLoading ? 'Creating Account...' : 'Register Account'}
                </button>
              </form>

              <div className="mt-8 text-center text-sm text-gray-400">
                Already have an account?{' '}
                <button onClick={() => { setMode('login'); setError(''); }} className="font-semibold text-white hover:text-brand-400 transition-colors">
                  Sign in instead
                </button>
              </div>
            </motion.div>
          )}

          {mode === 'forgot' && (
            <motion.div
              key="forgot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <button 
                 onClick={() => setMode('login')}
                 className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors"
              >
                 <ArrowLeft className="w-6 h-6" />
              </button>

              <div className="text-center mb-8 mt-4">
                <div className="w-16 h-16 bg-brand-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-brand-500/30">
                   <KeyRound className="w-8 h-8 text-brand-400" />
                </div>
                <h1 className="text-3xl font-bold mb-2 text-white">Reset Password</h1>
                <p className="text-gray-400 text-sm">Enter your email and we'll send you a recovery link.</p>
              </div>

              <form className="space-y-4 mb-6" onSubmit={(e) => { e.preventDefault(); setMode('login'); }}>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="email" placeholder="Recovery Email Address" required className="w-full bg-black/40 border border-white/10 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-brand-500 transition-colors placeholder-gray-500" />
                </div>

                <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] mt-2">
                  Send Reset Link
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
