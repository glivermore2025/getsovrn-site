// pages/forgot-password.tsx

import { useState } from 'react';
import { getSupabaseClient } from '../lib/supabaseClient';
import Head from 'next/head';
import Link from 'next/link';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: any) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const supabase = getSupabaseClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://getsovrn.com/reset'
    });

    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }
    setLoading(false);
  };

  return (
    <div className="sovrn-shell flex min-h-[70vh] items-center justify-center px-4 py-10 sm:px-6">
      <Head>
        <title>Reset Password – Sovrn</title>
      </Head>

      <section className="sovrn-panel-raised w-full max-w-md p-6 sm:p-8">
        <p className="sovrn-kicker">Account recovery</p>
        <h1 className="mt-3 text-3xl font-bold">Reset your password.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Enter the email associated with your Sovrn account. We&apos;ll send a secure reset link.</p>

        <form onSubmit={handleReset} className="mt-7 space-y-5">
          <label className="block space-y-2 text-sm text-slate-300" htmlFor="recovery-email">
            <span className="font-medium">Email</span>
            <input
              id="recovery-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              className="sovrn-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'recovery-error' : undefined}
            />
          </label>

          {sent && <p role="status" className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm leading-6 text-emerald-200">Reset link sent. Check your email to continue.</p>}
          {error && <p id="recovery-error" role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200">{error}</p>}

          <button type="submit" disabled={loading} className="sovrn-button-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Sending reset link…' : 'Send reset link'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">Remembered it? <Link href="/login" className="font-medium text-[#e2bd6a] hover:text-white">Sign in</Link></p>
      </section>
    </div>
  );
}
