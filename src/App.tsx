import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AndroidInstallPage } from './pages/AndroidInstallPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { IosInstallPage } from './pages/IosInstallPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { SecurityPage } from './pages/SecurityPage';
import { SupportPage } from './pages/SupportPage';
import { TermsPage } from './pages/TermsPage';
import { WhatsNewPage } from './pages/WhatsNewPage';
import { FALLBACK_CATALOG, loadReleaseCatalog } from './services/releaseService';
import { ReleaseCatalog } from './types/release';

export const AppRoutes: React.FC<{
  catalog: ReleaseCatalog;
  liveSource: 'github_api' | 'static_manifest' | 'fallback';
  loading: boolean;
}> = ({ catalog, liveSource, loading }) => (
  <Layout>
    <Routes>
      <Route path="/" element={<HomePage catalog={catalog} liveSource={liveSource} loading={loading} />} />
      <Route path="/releases" element={<ReleasesPage catalog={catalog} liveSource={liveSource} />} />
      <Route path="/whats-new" element={<WhatsNewPage />} />
      <Route path="/install/android" element={<AndroidInstallPage catalog={catalog} />} />
      <Route path="/install/ios" element={<IosInstallPage catalog={catalog} />} />
      <Route path="/security" element={<SecurityPage catalog={catalog} />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/support" element={<SupportPage catalog={catalog} />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="*" element={<HomePage catalog={catalog} liveSource={liveSource} loading={loading} />} />
    </Routes>
  </Layout>
);

export function App() {
  const [catalog, setCatalog] = useState<ReleaseCatalog>(FALLBACK_CATALOG);
  const [liveSource, setLiveSource] = useState<'github_api' | 'static_manifest' | 'fallback'>('fallback');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    loadReleaseCatalog()
      .then((res) => {
        if (!mounted) return;
        setCatalog(res.catalog);
        setLiveSource(res.liveSource);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes catalog={catalog} liveSource={liveSource} loading={loading} />
    </BrowserRouter>
  );
}

export default App;
