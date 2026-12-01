import Link from 'next/link';
import { useEffect, useState } from 'react';

const privacyNoticeKey = 'sovrn-privacy-notice-accepted';

export default function PrivacyNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(window.localStorage.getItem(privacyNoticeKey) !== 'true');
  }, []);

  const accept = () => {
    window.localStorage.setItem(privacyNoticeKey, 'true');
    window.dispatchEvent(new Event('sovrn-privacy-notice-dismissed'));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/70 p-4 sm:items-center sm:justify-center" role="dialog" aria-modal="true" aria-labelledby="privacy-notice-title">
      <div className="w-full max-w-lg rounded-lg border border-gray-700 bg-gray-950 p-6 shadow-2xl">
        <p className="text-sm font-medium text-blue-300">Your privacy choices</p>
        <h2 id="privacy-notice-title" className="mt-2 text-2xl font-semibold text-white">Sovrn starts with consent.</h2>
        <p className="mt-3 text-sm leading-6 text-gray-300">
          Review how Sovrn handles contributor controls, privacy-safe aggregation, and account deletion before you continue.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link href="/privacy" onClick={accept} className="inline-flex items-center justify-center rounded-full border border-gray-700 px-4 py-2.5 text-sm font-semibold text-white hover:border-blue-400 hover:text-blue-200">
            Review privacy policy
          </Link>
          <button type="button" onClick={accept} className="rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
