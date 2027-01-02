import React from 'react';
import { usePageMeta } from '../components/Layout';

const CHANGELOG_ITEMS = [
  {
    version: 'v2.6.0',
    subtitle: 'Complete Web-to-Mobile Feature Parity (AI PDF Studio, Templates, 8 Utility Tools, Labs & Workflows)',
    points: [
      'Added AI PDF Studio (/api/v1/ai-pdf/*) with multi-chapter generation, PDF import, chat-edit diff review, grammar/clarity scan, expand/regenerate chapters, diagrams, grounded Q&A, version restore, and PDF/DOCX/PPTX export.',
      'Added Templates Gallery (starter + cloud templates), AURON Utility Tools (8 offline tools: counter, PDF pages, JSON, CSV, line diff, SHA-256/SHA-1 hash, filename casing, local text assist), Intelligence & Labs (health, quality score, duplicates, smart search, formula library), Workflow Pipelines with JSON receipts, Plans & Quotas viewer, and global Command Palette (Ctrl+K / header search).',
      'Upgraded AI Assistant (Multi/Autonomous modes, Agent Roster & Providers, Run History), Library (Project Version History & Restore), Notifications (Direct Inbox read/reply/archive & Support Thread), Workspaces (Rename, outgoing invites resend/revoke, edit/delete own messages), and 4-tab Admin Console (Create User, dynamic feature toggles, Announcements CRUD, Direct Messages).',
      'Enforced global UI config announcement/maintenance banners and backend disabled_modules / entitlement guards across all 4 layouts.',
    ],
  },
  {
    version: 'v2.5.2',
    subtitle: 'Android 13+ Monochrome Themed Icon, High-DPI Splash Screens & APK Updater Precedence',
    points: [
      'Added Android 13+ monochrome vector adaptive icon (<monochrome>), missing xxhdpi/xxxhdpi portrait & landscape obsidian AURON splash screens, and Android 12+ Theme.SplashScreen attributes.',
      'Removed stale default Android robot foreground vector and bumped PWA service worker cache & versioned shortcut icon links.',
      'Fixed native updater precedence so higher versionCode checks GitHub Releases / Download Center for a signed APK upgrade before falling back to OTA web bundles.',
    ],
  },
  {
    version: 'v2.5.1',
    subtitle: 'Official AURON Launcher Icons, Splash Screens & CI Stability',
    points: [
      'Regenerated all native Android mipmap icons, adaptive foregrounds, splash screens, PWA icons, and iOS 1024×1024 AppIcon directly from the official AURON emblem.',
      'Fixed shared backend pytest CI rate-limit isolation across the full 167-test suite.',
    ],
  },
  {
    version: 'v2.5.0',
    subtitle: 'AURON Rebrand, Multi-Device Adaptation & AURON AI Across 5 Studios',
    points: [
      'Adopted official AURON brand identity (Intelligent Document Technology by soulframe.origin) while keeping studio.omnidoc.mobile package identity for seamless upgrades.',
      'Integrated AURON hybrid assistant slide-over panel across PDF, Word, Slides, Excel Sheets, and OCR & Image studios.',
    ],
  },
  {
    version: 'v2.4.1',
    subtitle: 'In-App Google Sign-In via Chrome Custom Tabs',
    points: [
      'Launched Google OAuth inside an in-app Chrome Custom Tab overlay with single-use authorization code callback returning straight to the app.',
    ],
  },
  {
    version: 'v2.4.0',
    subtitle: 'Four Distinct Layouts, Full Studio Parity, Play/APK Updater & Admin Release Manager',
    points: [
      'Shipped 4 structurally distinct layouts (Minimal, Liquid Glass, Professional, Creative) with Light/Dark themes.',
      'Added PDF Extract/Watermark/Page Numbers/AES-256 Protect, PowerPoint admin templates, Google Play In-App Updates, SHA-256 Direct APK updater, and Admin Mobile Release Manager.',
    ],
  },
  {
    version: 'v2.3.0',
    subtitle: 'Website-Matched Liquid Glass UI, 5-Tab Navigation & Interactive PDF Text Editing',
    points: [
      'Matched website Obsidian (#080D18) + Electric Azure (#3B82F6/#38BDF8) design system and 5-tab mobile shell.',
      'Added interactive PDF text span editing with underlying stream scrubbing, sorting, list/grid toggle, multi-select batch actions, and Image Resize/Rotate/Scan Boost.',
    ],
  },
  {
    version: 'v2.2.0',
    subtitle: 'Android R8 Release, Capacitor iOS Keychain Platform & Automated Release Pipelines',
    points: [
      'Enabled Android R8 minification & resource shrinking with Capacitor keep rules.',
      'Added @capacitor/ios Xcode project with Apple Keychain SecureVaultPlugin and GitHub Actions release workflows.',
    ],
  },
  {
    version: 'v2.1.0',
    subtitle: 'Security Remediation, Encrypted Offline Vault, OCR/Image Studio & Team Workspaces',
    points: [
      'Resolved all npm audit advisories (replaced xlsx@0.18.5 with @datalens-tech/xlsx@^0.20.3 and image-size@^2.2.0 override).',
      'Encrypted user-scoped offline caches with WebCrypto AES-GCM 256-bit and implemented destructive PDF content-stream redaction.',
    ],
  },
  {
    version: 'v2.0.0',
    subtitle: 'Full Studio Parity & Deep-Link Architecture',
    points: [
      'Launched Word Studio, PowerPoint Slides Studio, Batch Conversion Queue with ZIP archiving, inline Library Preview modal, and unified 5-tab mobile navigation.',
    ],
  },
];

export const WhatsNewPage: React.FC = () => {
  usePageMeta(
    "What's New — AURON Download Center",
    'Explore what changed in AURON (OmniDoc Studio Mobile) from v2.0.0 through v2.6.0.',
    '/whats-new'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Product Evolution</p>
        <h1 className="text-3xl font-bold text-white mt-1">What&apos;s New in AURON Mobile</h1>
        <p className="text-sm text-slate-400 mt-1">
          Every improvement connects to the shared OmniDoc Studio FastAPI backend and PostgreSQL database.
        </p>
      </div>

      <div className="space-y-6">
        {CHANGELOG_ITEMS.map((item) => (
          <section key={item.version} className="glass-panel rounded-3xl p-6 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-400/20 text-sky-200 border border-sky-300/30">
                {item.version}
              </span>
              <h2 className="text-lg font-bold text-white">{item.subtitle}</h2>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
              {item.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
