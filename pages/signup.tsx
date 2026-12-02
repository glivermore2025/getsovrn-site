import { FormEvent, useState } from 'react';
import Head from 'next/head';
import { getSupabaseClient } from '../lib/supabaseClient';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const supabase = getSupabaseClient();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({ email: email.trim(), password });
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      await router.push('/dashboard');
    } catch {
      setError('We could not create your account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sovrn-shell flex min-h-[70vh] items-center justify-center px-4 py-10 sm:px-6">
      <Head><title>Sign Up – Sovrn</title></Head>

      <section className="sovrn-panel-raised w-full max-w-md p-6 sm:p-8">
        <p className="sovrn-kicker">Create your Sovrn account</p>
        <h1 className="mt-3 text-3xl font-bold">Start with control.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Create an account to manage consented data and enter the marketplace.</p>

        <form onSubmit={handleSignup} className="mt-7 space-y-5" noValidate={false}>
          <label className="block space-y-2 text-sm text-slate-300" htmlFor="signup-email">
            <span className="font-medium">Email</span>
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'signup-error' : undefined}
              className="sovrn-input"
            />
          </label>

          <label className="block space-y-2 text-sm text-slate-300" htmlFor="signup-password">
            <span className="font-medium">Password</span>
            <input
              id="signup-password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'signup-error' : 'signup-password-help'}
              className="sovrn-input"
            />
            <p id="signup-password-help" className="text-xs leading-5 text-slate-500">Use at least 8 characters.</p>
          </label>

          {error && <p id="signup-error" role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200">{error}</p>}
          <button type="submit" disabled={loading} className="sovrn-button-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">Already have an account? <Link href="/login" className="font-medium text-[#e2bd6a] hover:text-white">Sign in</Link></p>
      </section>
    </div>
  );
}
