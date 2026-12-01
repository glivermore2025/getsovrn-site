import Link from 'next/link';
import { useEffect, useState } from 'react';

const cookieConsentKey = 'sovrn-cookie-consent';
const privacyNoticeKey = 'sovrn-privacy-notice-accepted';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const privacyNoticeAccepted = window.localStorage.getItem(privacyNoticeKey) === 'true';
      setVisible(privacyNoticeAccepted && window.localStorage.getItem(cookieConsentKey) === null);
    };

    updateVisibility();
    window.addEventListener('sovrn-privacy-notice-dismissed', updateVisibility);
    return () => window.removeEventListener('sovrn-privacy-notice-dismissed', updateVisibility);
  }, []);

  const accept = () => {
    window.localStorage.setItem(cookieConsentKey, 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl rounded-lg border border-gray-700 bg-gray-950/95 p-4 shadow-xl backdrop-blur" aria-label="Cookie notice">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-gray-300">
          Sovrn uses essential browser storage to remember privacy and cookie choices. We do not use advertising cookies on this site.{' '}
          <Link href="/privacy" className="text-blue-300 underline hover:text-blue-200">Learn more</Link>.
        </p>
        <button type="button" onClick={accept} className="shrink-0 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          Accept essential cookies
        </button>
      </div>
    </aside>
  );
}
