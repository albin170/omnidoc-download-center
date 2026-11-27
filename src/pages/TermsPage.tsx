import React from 'react';
import { usePageMeta } from '../components/Layout';

export const TermsPage: React.FC = () => {
  usePageMeta(
    'Terms of Use — OmniDoc Studio Download Center',
    'Terms governing downloads and use of OmniDoc Studio Mobile builds distributed via official channels.',
    '/terms'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Legal &amp; Distribution</p>
        <h1 className="text-3xl font-bold text-white mt-1">Terms of Use</h1>
      </div>

      <section className="glass-panel rounded-3xl p-6 space-y-4 text-sm text-slate-300 leading-relaxed">
        <div>
          <h2 className="text-base font-semibold text-white">1. Official Software Distribution</h2>
          <p className="mt-1">
            Only installers linked through this official Download Center or the GitHub Releases page of
            `albin170/omnidoc-studio-mobile` are authorized official distributions. Always verify SHA-256
            checksums before installing sideloaded Android packages.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">2. Platform Integrity</h2>
          <p className="mt-1">
            Use of the shared OmniDoc Studio API (`https://omnidoc-studio-jet.vercel.app`) is governed by your
            organization plan entitlements, role permissions, and acceptable use policies.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">3. Apple iOS &amp; Desktop Availability</h2>
          <p className="mt-1">
            Platforms listed as Awaiting Apple Signing or Coming Soon are not covered by public direct installer
            links until valid store or TestFlight releases are published.
          </p>
        </div>
      </section>
    </div>
  );
};
