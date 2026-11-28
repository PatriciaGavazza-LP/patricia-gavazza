import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import { Navbar, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { Privacy } from './pages/Privacy';
import { Analytics } from './components/Analytics';

export function AppContent() {
  return (
    <MotionConfig reducedMotion="user">
      <Analytics />
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-brand-olive-dark focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-pink-light"
      >
        Pular para o conteúdo principal
      </a>
      <div className="min-h-screen bg-brand-offwhite overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacidade" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}
