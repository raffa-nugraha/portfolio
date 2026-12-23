import { useCallback, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import {
  BootPreloader,
  shouldRunBootPreloader,
} from './components/BootPreloader';
import { CVDetectionOverlay } from './components/CVDetectionOverlay';
import { ScrollManager } from './components/ScrollManager';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

export function App() {
  const [showPreloader, setShowPreloader] = useState<boolean>(
    shouldRunBootPreloader,
  );
  const [heroReady, setHeroReady] = useState<boolean>(
    () => !shouldRunBootPreloader(),
  );

  const handleShutterOpen = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleBootComplete = useCallback(() => {
    setHeroReady(true);
    setShowPreloader(false);
  }, []);

  return (
    <>
      {showPreloader && (
        <BootPreloader
          onShutterOpen={handleShutterOpen}
          onComplete={handleBootComplete}
        />
      )}
      <ScrollManager />
      <CVDetectionOverlay />
      <Routes>
        <Route path="/" element={<HomePage heroReady={heroReady} />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
