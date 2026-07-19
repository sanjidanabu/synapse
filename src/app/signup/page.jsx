'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { FaEnvelope, FaLock, FaUser, FaSpinner, FaGoogle } from 'react-icons/fa';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  // Basic validation credentials process block
  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await authClient.signUp.email({
        email,
        password,
        name,
      });

      if (authError) {
        setError(authError.message || 'Failed to create account. Please try again.');
      } else {
        router.push('/'); 
        router.refresh();
      }
    } catch (err) {
      setError('An unexpected error occurred during signup.');
    } finally {
      setLoading(false);
    }
  };

  // Google Sign-up context provider routing callback
  const handleGoogleSignup = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/'
      });
    } catch (err) {
      setError('Google account linking failed.');
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute bottom-1/4 right-1/2 translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="max-w-md w-full space-y-8 bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl border border-slate-900 shadow-xl relative z-10">
        <div>
          <h2 className="mt-2 text-center text-3xl font-black bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent tracking-wide">
            Create an Account
          </h2>
          <p className="mt-2 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-emerald-400 hover:text-emerald-300 transition-colors">
              Log in here
            </Link>
          </p>
        </div>

        {error && (
          <div className="bg-rose-950/20 border-l-4 border-rose-500 p-4 mb-4 rounded">
            <p className="text-sm text-rose-400">{error}</p>
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSignup}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Full Name</label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-slate-500" />
                </div>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-950/60 border border-slate-800 focus:border-violet-500 block w-full pl-10 py-3 text-sm rounded-xl text-slate-200 focus:outline-none transition-all"
                  placeholder="Sanjida Akther"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address</label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-slate-500" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-950/60 border border-slate-800 focus:border-violet-500 block w-full pl-10 py-3 text-sm rounded-xl text-slate-200 focus:outline-none transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Password</label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-slate-500" />
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950/60 border border-slate-800 focus:border-violet-500 block w-full pl-10 py-3 text-sm rounded-xl text-slate-200 focus:outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-3 px-4 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? <FaSpinner className="animate-spin text-xl" /> : 'Register Account'}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-950 px-2 text-slate-500 tracking-widest">Or Register With</span></div>
        </div>

        {/* Google Registration integration flow alternative option click */}
        <button
          type="button"
          disabled={googleLoading}
          onClick={handleGoogleSignup}
          className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-slate-800 bg-slate-900/20 hover:bg-slate-900/60 text-slate-200 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
        >
          {googleLoading ? <FaSpinner className="animate-spin" /> : <FaGoogle className="text-rose-500" />}
          Sign up with Google
        </button>
      </div>
    </div>
  );
}