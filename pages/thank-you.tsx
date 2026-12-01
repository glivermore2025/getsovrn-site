import Head from 'next/head';
import Link from 'next/link';

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4 py-16 text-center">
      <Head>
        <title>Thank You | Sovrn</title>
        <meta name="description" content="Sovrn has received your request." />
      </Head>
      <section className="max-w-xl rounded-lg border border-gray-800 bg-gray-900 p-8 shadow-xl sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-300">Request received</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Thank you for your interest in Sovrn.</h1>
        <p className="mt-4 leading-7 text-gray-300">We have your details and will follow up with the next relevant opportunity.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/for-consumers" className="rounded-full border border-gray-700 px-5 py-3 text-sm font-semibold text-white hover:border-blue-400">For contributors</Link>
          <Link href="/for-buyers" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">For buyers</Link>
        </div>
      </section>
    </div>
  );
}
