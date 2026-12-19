import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Globe, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import logo from '../../assets/anabtawi-logo.png';

export default function LoginPage() {
  const { user, loading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(() => new URLSearchParams(window.location.search).get('error') === 'session-expired' ? 'Your session expired. Please sign in again.' : '');
  const handleGoogleLogin = async () => {
    try {
      setSubmitting(true); setError('');
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback`, queryParams: { prompt: 'select_account' } } });
      if (error) throw error;
    } catch (err) {
      console.error(err); setError('Unable to sign in with Google. Please try again.'); setSubmitting(false);
    }
  };
  if (loading) return <div className="grid min-h-screen place-items-center bg-[#E8DEC8]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F3ECE0] border-t-[#B88A3E]" /></div>;
  if (user) return <Navigate to="/" replace />;
  return <main className="min-h-screen bg-[#E8DEC8] p-4 sm:p-8"><div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-[#F3ECE0] shadow-2xl lg:grid-cols-[1.05fr_.95fr]">
    <section className="relative hidden flex-col justify-between overflow-hidden bg-[#3B2314] p-12 text-[#F3ECE0] lg:flex xl:p-16"><div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#B88A3E]/40"/><div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full border border-[#B88A3E]/30"/><img src={logo} alt="Al-Anabtawi Sweets" className="relative h-24 w-24 rounded-2xl bg-white object-contain p-2"/><div className="relative max-w-lg"><p className="mb-4 text-xs font-semibold uppercase tracking-[.28em] text-[#C59B27]">Al-Anabtawi Sweets Berlin</p><h1 className="mb-5 text-4xl font-semibold leading-tight xl:text-5xl">A thoughtful way to care for every order.</h1><p className="text-lg leading-relaxed text-[#E8DEC8]">Your workspace for products, customers, orders, and the daily details behind every sweet moment.</p></div><p className="relative text-xs tracking-wide text-[#E8DEC8]/70">Made with care · Berlin</p></section>
    <section className="flex items-center justify-center px-6 py-12 sm:px-12"><div className="w-full max-w-md"><div className="mb-9 flex items-center gap-4 lg:hidden"><img src={logo} alt="Al-Anabtawi Sweets" className="h-16 w-16 rounded-xl bg-white object-contain p-1"/><div><p className="font-bold tracking-wide text-[#3B2314]">AL-ANABTAWI</p><p className="text-sm text-[#765f4e]">Admin workspace</p></div></div><div className="mb-8"><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-[#B88A3E]">Welcome back</p><h2 className="text-3xl font-semibold text-[#3B2314] sm:text-4xl">Sign in to continue</h2><p className="mt-3 leading-relaxed text-[#765f4e]">Use your authorized Google account to access the management dashboard.</p></div>
      {error && <div role="alert" className="mb-5 rounded-xl border border-[#B88A3E] bg-[#E8DEC8] p-4 text-sm text-[#3B2314]">{error}</div>}<button type="button" onClick={handleGoogleLogin} disabled={submitting} className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#B88A3E] px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-[#3B2314] disabled:cursor-not-allowed disabled:opacity-60"><Globe size={20}/>{submitting ? 'Connecting…' : 'Continue with Google'}</button><div className="my-8 flex items-center gap-4"><div className="h-px flex-1 bg-[#E8DEC8]"/><span className="text-[11px] font-semibold uppercase tracking-wider text-[#765f4e]">Secure access</span><div className="h-px flex-1 bg-[#E8DEC8]"/></div><div className="flex items-center justify-center gap-2 text-sm text-[#765f4e]"><ShieldCheck size={17} className="text-[#B88A3E]"/><span>Protected administrative access</span></div><p className="mt-12 text-center text-xs text-[#765f4e]">© {new Date().getFullYear()} Al-Anabtawi. All rights reserved.</p>
    </div></section></div></main>;
}
