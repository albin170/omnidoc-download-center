import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Download, ExternalLink, Menu, ShieldCheck, X } from 'lucide-react';

export function usePageMeta(title: string, description: string, path: string): void {
  useEffect(() => {
    document.title = title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', description);
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl && typeof window !== 'undefined') {
      canonicalEl.setAttribute('href', `${window.location.origin}${path}`);
    }
  }, [title, description, path]);
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col text-slate-100">
      <header className="sticky top-0 z-50 border-b border-sky-200/10 bg-[#050914]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/brand/auron-emblem.svg?v=260"
              alt="AURON emblem"
              className="w-9 h-9 rounded-xl shadow-md border border-sky-300/20"
            />
            <div>
              <span className="font-semibold tracking-tight text-white text-sm sm:text-base block leading-none">
                AURON
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-sky-300/80">
                Download Center
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <Link to="/#features" className="hover:text-sky-200 transition-colors">
              Features
            </Link>
            <Link to="/#platforms" className="hover:text-sky-200 transition-colors">
              Platforms
            </Link>
            <NavLink
              to="/whats-new"
              className={({ isActive }) =>
                isActive ? 'text-sky-300 font-medium' : 'hover:text-sky-200 transition-colors'
              }
            >
              What&apos;s New
            </NavLink>
            <NavLink
              to="/security"
              className={({ isActive }) =>
                isActive ? 'text-sky-300 font-medium' : 'hover:text-sky-200 transition-colors'
              }
            >
              Security
            </NavLink>
            <NavLink
              to="/releases"
              className={({ isActive }) =>
                isActive ? 'text-sky-300 font-medium' : 'hover:text-sky-200 transition-colors'
              }
            >
              Releases
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/#platforms"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 text-slate-950 font-semibold text-sm hover:bg-sky-300 transition-colors shadow-[0_0_25px_-5px_rgba(56,189,248,0.6)]"
            >
              <Download className="w-4 h-4" />
              Download
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-xl border border-sky-200/15 bg-slate-900/70 text-slate-200 hover:border-sky-300/40"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-sky-200/10 bg-[#070D1D]/95 backdrop-blur-2xl px-4 py-4 space-y-2">
            <Link to="/#features" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              Features
            </Link>
            <Link to="/#platforms" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              Platforms
            </Link>
            <Link to="/whats-new" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              What&apos;s New
            </Link>
            <Link to="/security" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              Security
            </Link>
            <Link to="/releases" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              Release History
            </Link>
            <Link to="/install/android" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              Android Install Guide
            </Link>
            <Link to="/install/ios" className="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-sky-400/10">
              iOS Install Guide
            </Link>
            <Link
              to="/#platforms"
              className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-semibold text-sm"
            >
              <Download className="w-4 h-4" />
              Download
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-sky-200/10 bg-[#040711] mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold">
              <img src="/brand/auron-emblem.svg?v=260" alt="AURON" className="w-5 h-5 rounded-md" />
              AURON · soulframe.origin
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Independent official download center distributing verified signed binaries for AURON
              (OmniDoc Studio Mobile), connected to the shared OmniDoc Studio platform.
            </p>
            <a
              href="https://omnidoc-studio-jet.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-sky-200"
            >
              Launch Web Studio <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Distribution</h2>
            <ul className="space-y-1.5 text-slate-300 text-xs">
              <li><Link to="/" className="hover:text-sky-200">Downloads Overview</Link></li>
              <li><Link to="/releases" className="hover:text-sky-200">Release History</Link></li>
              <li><Link to="/whats-new" className="hover:text-sky-200">What&apos;s New</Link></li>
              <li><Link to="/install/android" className="hover:text-sky-200">Android Install Guide</Link></li>
              <li><Link to="/install/ios" className="hover:text-sky-200">iOS Install Guide</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Trust &amp; Support</h2>
            <ul className="space-y-1.5 text-slate-300 text-xs">
              <li><Link to="/security" className="hover:text-sky-200">Security &amp; Checksums</Link></li>
              <li><Link to="/faq" className="hover:text-sky-200">FAQ</Link></li>
              <li><Link to="/support" className="hover:text-sky-200">Contact / Support</Link></li>
              <li><Link to="/privacy" className="hover:text-sky-200">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-sky-200">Terms of Use</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Source Repositories</h2>
            <ul className="space-y-1.5 text-slate-300 text-xs">
              <li>
                <a
                  href="https://github.com/albin170/omnidoc-studio-mobile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-200 inline-flex items-center gap-1"
                >
                  Mobile App Repo <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/albin170/omnidoc-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-200 inline-flex items-center gap-1"
                >
                  Web &amp; Backend Repo <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/albin170/omnidoc-download-center"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-200 inline-flex items-center gap-1"
                >
                  Download Center Repo <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-sky-200/10 py-4 text-center text-[11px] text-slate-500 px-4">
          <ShieldCheck className="w-3.5 h-3.5 inline-block mr-1 text-sky-400 -mt-0.5" />
          AURON (OmniDoc Studio Mobile) · Developed by soulframe.origin · Always verify published SHA-256 checksums.
        </div>
      </footer>
    </div>
  );
};
