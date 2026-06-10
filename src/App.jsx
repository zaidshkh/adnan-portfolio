import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotionGallery from './pages/NotionGallery';
import NotionProject from './pages/NotionProject';
import SkeletonLoader from './components/SkeletonLoader';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a network request or asset loading time
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <SkeletonLoader key="skeleton" />
      ) : (
        <Router key="router">
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
            </Route>
            <Route path="/gallery" element={<NotionGallery />} />
            <Route path="/project/:id" element={<NotionProject />} />
          </Routes>
        </Router>
      )}
    </AnimatePresence>
  );
}
