import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { getSupabaseClient } from '../lib/supabaseClient';
import { useAuth } from '../lib/authContext';
import { getCurrentUserIsAdmin } from '../lib/roleAccess';
import SiteMeta from './SiteMeta';

const supabase = getSupabaseClient();

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [buyerMenuOpen, setBuyerMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const mobileCta = router.pathname === '/for-buyers'
    ? { href: '/buyer/marketplace', label: 'Explore the marketplace' }
    : router.pathname === '/for-consumers'
      ? { href: '/#waitlist', label: 'Join as a contributor' }
      : router.pathname === '/'
        ? { href: '/#waitlist', label: 'Join the waitlist' }
        : null;

  useEffect(() => {
    let active = true;

    if (!user) {
      setIsAdmin(false);
      return;
    }

    getCurrentUserIsAdmin().then((admin) => {
      if (active) setIsAdmin(admin);
    });

    return () => {
      active = false;
    };
  }, [user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const handleAccountClick = () => {
    if (user) {
      router.push('/profile');
    } else {
      router.push('/login');
    }
  };

  return (
    <div className="sovrn-shell">
      <SiteMeta />
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#23324a] bg-[#07101f]/95 p-4 backdrop-blur md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <img src="/logo.png" alt="Sovrn logo" className="h-11 w-24 object-contain md:h-12 md:w-28" />
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop navigation */}
        <div className="hidden md:flex flex-1 items-center justify-end space-x-6">
          <nav className="flex items-center space-x-8 text-base font-medium">
            <Link href="/#how-it-works" className="hover:text-blue-400">How It Works</Link>
            <Link href="/for-consumers" className="hover:text-blue-400">For Contributors</Link>
            <Link href="/for-buyers" className="hover:text-blue-400">For Buyers</Link>
            <div
              className="relative flex items-center"
              onMouseEnter={() => setBuyerMenuOpen(true)}
              onMouseLeave={() => setBuyerMenuOpen(false)}
              onFocus={() => setBuyerMenuOpen(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setBuyerMenuOpen(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setBuyerMenuOpen(false);
                  event.currentTarget.querySelector<HTMLButtonElement>('button')?.focus();
                }
              }}
            >
              <Link href="/buyer" className="hover:text-blue-400">
                Buyer Portal
              </Link>
              <button
                type="button"
                aria-label="Toggle Buyer Portal menu"
                aria-haspopup="menu"
                aria-expanded={buyerMenuOpen}
                aria-controls="buyer-portal-menu"
                onClick={() => setBuyerMenuOpen((open) => !open)}
                className="ml-1 inline-flex rounded p-1 text-gray-300 hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <span aria-hidden="true">⌄</span>
              </button>
              <div
                id="buyer-portal-menu"
                role="menu"
                className={`absolute left-0 top-full z-40 w-64 pt-2 transition ${buyerMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
              >
                <div className="rounded-lg border border-gray-700 bg-gray-950 p-2 shadow-2xl">
                  <Link role="menuitem" href="/buyer/marketplace?mode=packages" className="block rounded-md px-3 py-2 text-sm text-gray-200 hover:bg-gray-800 hover:text-white">Packaged datasets</Link>
                  <Link role="menuitem" href="/buyer/marketplace?mode=builder" className="block rounded-md px-3 py-2 text-sm text-gray-200 hover:bg-gray-800 hover:text-white">Build a data slice</Link>
                  <Link role="menuitem" href="/buyer/dashboard" className="block rounded-md px-3 py-2 text-sm text-gray-200 hover:bg-gray-800 hover:text-white">Buyer Dashboard</Link>
                  <Link role="menuitem" href="/buyer/purchased-data" className="block rounded-md px-3 py-2 text-sm text-gray-200 hover:bg-gray-800 hover:text-white">Purchased Data</Link>
                </div>
              </div>
            </div>
            <Link href="/market" className="hover:text-blue-400">Market Insights</Link>
            <Link href="/faq" className="hover:text-blue-400">FAQ</Link>
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link href="/dashboard" className="sovrn-button-secondary px-4 py-2 text-sm">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-full px-4 py-2 text-sm font-medium text-white hover:text-blue-400 transition">
                  Sign In
                </Link>
                <Link href="/" className="sovrn-button-primary px-4 py-2 text-sm">
                  Join Waitlist
                </Link>
              </>
            )}
            {isAdmin && (
              <Link href="/admin/metrics" className="rounded-full bg-yellow-600 px-4 py-2 text-sm font-medium text-black hover:bg-yellow-700 transition">
                Admin
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile navigation menu */}
      {mobileMenuOpen && (
        <div className="border-b border-[#23324a] bg-[#0c1729] md:hidden">
          <nav className="px-4 py-4 space-y-4">
            <Link href="/#how-it-works" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
              How It Works
            </Link>
            <Link href="/for-consumers" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
              For Contributors
            </Link>
            <Link href="/for-buyers" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
              For Buyers
            </Link>
            <Link href="/buyer" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
              Buyer Portal
            </Link>
            <div className="space-y-2 border-l border-gray-800 pl-4 text-sm">
              <Link href="/buyer/marketplace?mode=packages" className="block text-gray-300 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Packaged datasets</Link>
              <Link href="/buyer/marketplace?mode=builder" className="block text-gray-300 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Build a data slice</Link>
              <Link href="/buyer/dashboard" className="block text-gray-300 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Buyer Dashboard</Link>
              <Link href="/buyer/purchased-data" className="block text-gray-300 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Purchased Data</Link>
            </div>
            <Link href="/market" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
              Market Insights
            </Link>
            <Link href="/faq" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
              FAQ
            </Link>
            {user ? (
              <>
                <Link href="/dashboard" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
                  Dashboard
                </Link>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full text-left text-base font-medium hover:text-blue-400 bg-transparent border-none cursor-pointer">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
                  Sign In
                </Link>
                <Link href="/" className="block text-base font-medium hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>
                  Join Waitlist
                </Link>
              </>
            )}
            <div className="pt-4 border-t border-gray-800 flex flex-col space-y-2">
              {isAdmin && (
                <Link href="/admin/metrics" className="bg-yellow-600 hover:bg-yellow-700 py-2 px-4 rounded text-sm text-center" onClick={() => setMobileMenuOpen(false)}>
                  Admin
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}

      <main className={`p-4 md:p-8 max-w-screen-2xl mx-auto ${mobileCta ? 'pb-24 md:pb-8' : ''}`}>{children}</main>

      <footer className="border-t border-[#23324a] py-10 text-center text-sm text-gray-500">
        <div className="space-x-4">
          <Link href="/privacy" className="hover:text-blue-300">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-300">Terms</Link>
          <Link href="/account-deletion" className="hover:text-blue-300">Account deletion</Link>
        </div>
        <p className="mt-3">&copy; {new Date().getFullYear()} Sovrn. All rights reserved.</p>
      </footer>

      {mobileCta && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#23324a] bg-[#07101f]/95 p-3 backdrop-blur md:hidden">
          <Link href={mobileCta.href} className="sovrn-button-primary flex w-full px-4 py-3 text-sm">
            {mobileCta.label}
          </Link>
        </div>
      )}
    </div>
  );
}

