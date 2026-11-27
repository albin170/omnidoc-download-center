import React from 'react';
import { ExternalLink, GitBranch, MessageSquare } from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { ReleaseCatalog } from '../types/release';

export const SupportPage: React.FC<{ catalog: ReleaseCatalog }> = ({ catalog }) => {
  usePageMeta(
    'Contact & Support — OmniDoc Studio Download Center',
    'Official OmniDoc Studio GitHub issue trackers and in-app support guidance.',
    '/support'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Support Channels</p>
        <h1 className="text-3xl font-bold text-white mt-1">Contact &amp; Issue Reporting</h1>
        <p className="text-sm text-slate-400 mt-1">
          Reach the engineering maintainers via the official public repositories or your authenticated OmniDoc workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="glass-panel rounded-3xl p-6 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-white">
            <GitBranch className="w-5 h-5 text-sky-300" />
            GitHub Issue Trackers
          </div>
          <ul className="space-y-2 text-sm text-sky-300">
            <li>
              <a
                href={`${catalog.sourceRepository}/issues`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-200"
              >
                Mobile App Issues (Android / iOS) <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href={`${catalog.webRepository}/issues`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-200"
              >
                Web App &amp; Shared Backend Issues <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/albin170/omnidoc-download-center/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-200"
              >
                Download Center Website Issues <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-6 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-white">
            <MessageSquare className="w-5 h-5 text-sky-300" />
            In-App Administrator Support
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            For account, organization role, or document workspace assistance, sign into{' '}
            <a
              href={catalog.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 underline"
            >
              OmniDoc Studio
            </a>{' '}
            and open <strong>Notifications &amp; Support</strong> inside the app to message your organization
            administrators directly.
          </p>
        </div>
      </div>
    </div>
  );
};
