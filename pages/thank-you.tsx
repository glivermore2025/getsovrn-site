import Head from 'next/head';
import Link from 'next/link';

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4 py-16 text-center">
      <Head>
        <title>Thank You | Sovrn</title>
        <meta name="description" content="Sovrn has received your request." />
      </Head>
      <section className="sovrn-panel-raised max-w-xl p-8 sm:p-12">
        <p className="sovrn-kicker">Request received</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Thank you for your interest in Sovrn.</h1>
        <p className="mt-4 leading-7 text-slate-300">We have your details and will follow up with the next relevant opportunity.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/for-consumers" className="sovrn-button-secondary">For contributors</Link>
          <Link href="/for-buyers" className="sovrn-button-primary">For buyers</Link>
        </div>
      </section>
    </div>
  );
}
