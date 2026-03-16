import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import ScrollManager from './components/ScrollManager';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectPage from './pages/ProjectPage';

function App() {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    const loaderAlreadyShown = sessionStorage.getItem('yanis-loader-shown');

    if (loaderAlreadyShown) {
      return;
    }

    setShowLoader(true);
  }, []);

  const handleLoaderComplete = () => {
    sessionStorage.setItem('yanis-loader-shown', 'true');
    setShowLoader(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-ivory">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_32%),radial-gradient(circle_at_90%_15%,_rgba(113,126,149,0.18),_transparent_24%),linear-gradient(180deg,_#050505_0%,_#090909_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-noise opacity-[0.07]" />
      <CustomCursor />
      <ScrollManager />
      <Navbar />
      {showLoader ? <Loader onComplete={handleLoaderComplete} /> : null}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
