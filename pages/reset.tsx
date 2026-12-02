// pages/reset.tsx

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getSupabaseClient } from '../lib/supabaseClient';
import Head from 'next/head';
import Link from 'next/link';

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = getSupabaseClient();

  useEffect(() => {
    // Supabase handles the session automatically on redirect
    supabase.auth.getSession().then(({ data, error }) => {
      if (error || !data.session) {
        setError('Invalid or expired reset link.');
      }
    });
  }, []);

  const handleReset = async (e: any) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 8) {
      setError('Use at least 8 characters for your new password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) {
      setError(error.message);
    } else {
      setConfirmed(true);
      setTimeout(() => router.push('/login'), 3000);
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
        <h1 className="mt-3 text-3xl font-bold">Choose a new password.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Use at least 8 characters and keep it unique to your Sovrn account.</p>

        <form onSubmit={handleReset} className="mt-7 space-y-5">
          <label className="block space-y-2 text-sm text-slate-300" htmlFor="new-password">
            <span className="font-medium">New password</span>
            <input
              id="new-password"
              type="password"
              placeholder="Create a new password"
              autoComplete="new-password"
              className="sovrn-input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'reset-error' : undefined}
            />
          </label>

          <label className="block space-y-2 text-sm text-slate-300" htmlFor="confirm-password">
            <span className="font-medium">Confirm password</span>
            <input
              id="confirm-password"
              type="password"
              placeholder="Repeat your new password"
              autoComplete="new-password"
              className="sovrn-input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'reset-error' : undefined}
            />
          </label>

          {confirmed && <p role="status" className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm leading-6 text-emerald-200">Password reset. Redirecting to sign in…</p>}
          {error && <p id="reset-error" role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200">{error}</p>}

          <button type="submit" disabled={loading || confirmed} className="sovrn-button-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Updating password…' : 'Reset password'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">Back to <Link href="/login" className="font-medium text-[#e2bd6a] hover:text-white">sign in</Link></p>
      </section>
    </div>
  );
}
