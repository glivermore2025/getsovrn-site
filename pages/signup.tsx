import { FormEvent, useState } from 'react';
import Head from 'next/head';
import { getSupabaseClient } from '../lib/supabaseClient';
import { useRouter } from 'next/router';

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
    <div className="min-h-screen bg-gray-950 text-white p-8 max-w-sm mx-auto">
      <Head><title>Sign Up – Sovrn</title></Head>

      <h1 className="text-3xl font-bold mb-6">Create Account</h1>

      <form onSubmit={handleSignup} noValidate={false}>
        <label className="sr-only" htmlFor="signup-email">Email address</label>
        <input
          id="signup-email"
          type="email"
          placeholder="Email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'signup-error' : undefined}
          className="w-full p-2 mb-4 bg-gray-800 rounded"
        />

        <label className="sr-only" htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          minLength={8}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'signup-error' : 'signup-password-help'}
          className="w-full p-2 mb-1 bg-gray-800 rounded"
        />
        <p id="signup-password-help" className="mb-4 text-sm text-gray-400">Use at least 8 characters.</p>

        <button type="submit" disabled={loading} className="bg-blue-600 py-2 w-full rounded mb-4 disabled:opacity-60">
          {loading ? 'Creating account…' : 'Sign Up'}
        </button>
      </form>

      {error && <p id="signup-error" role="alert" className="text-red-400">{error}</p>}
    </div>
  );
}
