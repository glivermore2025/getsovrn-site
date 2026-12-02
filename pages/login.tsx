// pages/login.tsx
import { FormEvent, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { getSupabaseClient } from '../lib/supabaseClient';
import { useAuth } from '../lib/authContext';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const supabase = getSupabaseClient();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      await router.push('/dashboard');
    } catch {
      setError('We could not sign you in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // If user is already logged in, redirect
  if (user) {
    router.push('/dashboard');
    return null;
  }

  return (
    <div className="sovrn-shell flex min-h-[70vh] items-center justify-center px-4 py-10 sm:px-6">
      <Head><title>Login – Sovrn</title></Head>

      <section className="sovrn-panel-raised w-full max-w-md p-6 sm:p-8">
        <p className="sovrn-kicker">Contributor and buyer access</p>
        <h1 className="mt-3 text-3xl font-bold">Welcome back.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Sign in to manage your data, marketplace activity, and purchases.</p>

        <form onSubmit={handleLogin} className="mt-7 space-y-5" noValidate={false}>
          <label className="block space-y-2 text-sm text-slate-300" htmlFor="login-email">
            <span className="font-medium">Email</span>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'login-error' : undefined}
              className="sovrn-input"
            />
          </label>

          <label className="block space-y-2 text-sm text-slate-300" htmlFor="login-password">
            <span className="font-medium">Password</span>
            <input
              id="login-password"
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'login-error' : undefined}
              className="sovrn-input"
            />
          </label>

          {error && <p id="login-error" role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200">{error}</p>}

          <button type="submit" disabled={loading} className="sovrn-button-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <Link href="/forgot-password" className="font-medium text-[#e2bd6a] hover:text-white">Forgot password?</Link>
          <Link href="/signup" className="text-slate-400 hover:text-white">Create an account</Link>
        </div>
      </section>
    </div>
  );
}
