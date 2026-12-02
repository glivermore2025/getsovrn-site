// components/WaitlistForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';

const audienceOptions = [
  { value: 'sell', label: 'I want to contribute data' },
  { value: 'buy', label: 'I want to buy data' },
  { value: 'partner', label: 'I’m interested in partnering' },
];

export default function WaitlistForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [audience, setAudience] = useState('sell');
  const [dataInterest, setDataInterest] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please provide your name and email.');
      return;
    }

    if (audience === 'buy' && !company.trim()) {
      setError('Buyers should tell us their company so we can follow up with the right pilot plan.');
      return;
    }

    setLoading(true);

    try {
      await fetch('https://script.google.com/macros/s/AKfycbyR1GOdjL3npozWeSYyJBrFpX3GMn59tR9RTaZUJtdW-z1pu6aFcPUnTHQQcwYOiz04/exec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, audience, dataInterest }),
      });

      await fetch('/api/send-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      setSubmitted(true);
      await router.push('/thank-you');
    } catch (_err) {
      setError('Something went wrong. Please try again.');
    }

    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="sovrn-panel-raised p-6 text-center text-white sm:p-8">
        <p className="sovrn-kicker">Request received</p>
        <h2 className="mt-3 text-2xl font-semibold">You&apos;re on the waitlist.</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
          Thanks for joining. We’ll keep you updated as Sovrn grows and share the first access details soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="sovrn-panel-raised space-y-5 p-5 sm:p-8">
      <div>
        <p className="sovrn-kicker">Early access</p>
        <h2 className="text-2xl font-semibold text-white">Join the Sovrn waitlist</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Choose your path and we’ll keep you updated as the marketplace grows.
        </p>
      </div>

      {error ? <p id="waitlist-error" role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200">{error}</p> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span className="font-medium">Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="sovrn-input"
            placeholder="Full name"
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'waitlist-error' : undefined}
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="font-medium">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="sovrn-input"
            placeholder="you@example.com"
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'waitlist-error' : undefined}
          />
        </label>
      </div>

      <label className="space-y-2 text-sm text-slate-300">
        <span className="font-medium">Audience</span>
        <select
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          className="sovrn-input"
        >
          {audienceOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      <label className="space-y-2 text-sm text-slate-300">
        <span className="font-medium">Company {audience === 'buy' ? '(required for buyers)' : '(optional)'}</span>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="sovrn-input"
          placeholder={audience === 'buy' ? 'Company name for buyer follow-up' : 'Optional company or project name'}
          required={audience === 'buy'}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'waitlist-error' : undefined}
        />
      </label>

      <label className="space-y-2 text-sm text-slate-300">
        <span className="font-medium">What data are you interested in? <span className="font-normal text-slate-500">(optional)</span></span>
        <input
          type="text"
          value={dataInterest}
          onChange={(e) => setDataInterest(e.target.value)}
          className="sovrn-input"
          placeholder="e.g. mobility signals, network coverage, consumer trends"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="sovrn-button-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Joining the waitlist…' : 'Join the Waitlist'}
      </button>
    </form>
  );
}
