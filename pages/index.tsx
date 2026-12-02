import Head from 'next/head';
import Link from 'next/link';
import WaitlistForm from '../components/WaitlistForm';
import TrustStrip from '../components/TrustStrip';

const trustPoints = [
  'You control what you share',
  'Buyers request access',
  'Data is packaged for privacy, quality, and transparency',
  'Revoke access anytime',
  'No hidden resale',
];

const howItWorks = [
  'Connect your data',
  'Choose what to share',
  'Sovrn transforms it into buyer-ready datasets',
  'Buyers request access',
  'Value is estimated when contributions support buyer datasets',
];

const contributorControls = [
  { title: 'Data categories', description: 'Control which data categories you share and keep private.' },
  { title: 'Buyer access', description: 'Buyers request access before any dataset export is shared.' },
  { title: 'Marketplace participation', description: 'Opt in only when you are ready to make contributions available.' },
  { title: 'Value preferences', description: 'See estimated value from approved, aggregated dataset participation.' },
  { title: 'Revocation and deletion', description: 'Leave or remove your data from the marketplace at any time.' },
];

const buyerBenefits = [
  { title: 'Aggregated datasets', description: 'Access decision-ready insights without individual-level records.' },
  { title: 'Transparent coverage', description: 'See region, contributor scale, and use case signals clearly.' },
  { title: 'Freshness indicators', description: 'Choose datasets by latency, refresh cadence, and recent activity.' },
  { title: 'Consent-backed sourcing', description: 'Every product is built from explicit contributor opt-in.' },
  { title: 'Sample previews', description: 'Review privacy-safe sample data before requesting access.' },
  { title: 'Use-case filters', description: 'Search by analytics need, geography, and business intent.' },
];

export default function Home() {
  return (
    <div className="sovrn-shell">
      <Head>
        <title>GetSovrn - Control your data. Share on your terms.</title>
        <meta
          name="description"
          content="Sovrn helps individuals control consented, privacy-protected data while giving buyers access to transparent, aggregated datasets."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
        <section className="grid items-start gap-10 border-b border-[#23324a] pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:pb-16">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="sovrn-kicker">Consent-led data exchange</p>
              <div className="sovrn-gold-rule" />
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Personal data, made accountable.</h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Sovrn helps individuals manage consented, privacy-protected contributions while giving buyers access to transparent, high-quality aggregated datasets.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold text-slate-200">Choose your path</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/for-consumers" className="sovrn-button-primary">
                Become a contributor
              </Link>
              <Link href="/buyer/marketplace" className="sovrn-button-secondary">
                Browse data products
              </Link>
              </div>
              <Link href="/privacy" className="inline-flex text-sm font-semibold text-[#e2bd6a] underline hover:text-[#f3d98e]">
                How Sovrn protects your privacy
              </Link>
            </div>

            <div className="grid gap-x-6 gap-y-3 border-t border-[#23324a] pt-6 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#d4a94f]" aria-hidden="true" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <aside className="sovrn-panel-raised p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#2b3d58] pb-5">
              <p className="sovrn-kicker">Market signal</p>
              <span className="rounded-full border border-[#d4a94f]/40 px-3 py-1 text-xs font-semibold text-[#e2bd6a]">Buyer-safe</span>
            </div>
            <h2 className="mt-5 text-2xl font-semibold sm:text-3xl">Connectivity Daily Summaries</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Aggregated device and network context from opted-in contributors, packaged for privacy-safe buyer analysis.
            </p>
            <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-[#23324a] bg-[#23324a] text-sm sm:grid-cols-2">
              <div className="bg-[#0c1729] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Region</p>
                <p className="mt-2 font-semibold text-white">Houston Metro</p>
              </div>
              <div className="bg-[#0c1729] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Refresh</p>
                <p className="mt-2 font-semibold text-white">Daily</p>
              </div>
              <div className="bg-[#0c1729] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Privacy</p>
                <p className="mt-2 font-semibold text-white">Aggregated</p>
              </div>
              <div className="bg-[#0c1729] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Use cases</p>
                <p className="mt-2 font-semibold text-white">Mobility, network planning</p>
              </div>
            </div>
            <Link href="/buyer/marketplace" className="sovrn-button-gold mt-6 w-full">Inspect live inventory</Link>
          </aside>
        </section>

        <section id="how-it-works" className="mt-16 space-y-8 lg:mt-24">
          <div>
            <p className="sovrn-kicker">How Sovrn works</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A simple flow for contributors and buyers.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {howItWorks.map((step, idx) => (
              <div key={step} className="border-t border-[#2b3d58] pt-5">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-[#1c4e9d] text-sm font-bold text-white">
                  {idx + 1}
                </div>
                <p className="text-sm leading-6 text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 space-y-8">
          <div>
            <h2 className="text-3xl font-bold">What you control</h2>
            <p className="mt-3 max-w-2xl text-gray-400 leading-7">
              Contributors stay in charge of the data shared, the buyers who request access, and how they participate in the marketplace.
            </p>
          </div>
          <div className="grid gap-3 lg:grid-cols-3">
              {contributorControls.map((item) => (
              <div key={item.title} className="sovrn-panel p-5">
                <p className="text-sm font-semibold text-[#e2bd6a]">{item.title}</p>
                <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 space-y-8">
          <div>
            <h2 className="text-3xl font-bold">What buyers get</h2>
            <p className="mt-3 max-w-2xl text-gray-400 leading-7">
              Buyers can discover datasets with clear sourcing, freshness, privacy treatment, and use case alignment.
            </p>
          </div>
          <div className="grid gap-3 lg:grid-cols-3">
            {buyerBenefits.map((item) => (
              <div key={item.title} className="sovrn-panel p-5">
                <p className="text-xl font-semibold text-white">{item.title}</p>
                <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <TrustStrip items={trustPoints} />
        </section>

        <section id="waitlist" className="sovrn-panel-raised mt-16 scroll-mt-24 p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div>
              <h2 className="text-3xl font-bold">Join the Sovrn waitlist</h2>
              <p className="mt-3 text-gray-400 max-w-xl leading-7">
                Choose your path and we’ll keep you updated as the marketplace grows.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>
    </div>
  );
}
