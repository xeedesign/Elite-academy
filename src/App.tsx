import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {FloatingContactDock} from './components/FloatingContactDock';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {CoursesPage} from './pages/CoursesPage';
import {UkAccountingPage} from './pages/UkAccountingPage';
import {ContactPage} from './pages/ContactPage';

const EXIT_DURATION_MS = 160;
const ENTER_DURATION_MS = 220;

function getPrefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function resetScrollInstant() {
  window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function LegacyRedirect({to}: {to: string}) {
  const location = useLocation();
  const currentState =
    location.state && typeof location.state === 'object'
      ? (location.state as Record<string, unknown>)
      : {};
  const course = new URLSearchParams(location.search).get('course');
  const section = location.hash.slice(1);
  const state = {
    ...currentState,
    ...(course ? {course} : {}),
    ...(section ? {section} : {}),
  };
  return <Navigate to={to} state={Object.keys(state).length > 0 ? state : null} replace />;
}

function AppShell() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'exiting' | 'entering'>('idle');
  const pendingScrollResetRef = useRef(false);
  const previousSignatureRef = useRef(`${location.pathname}|${location.hash}|${location.key}`);

  useEffect(() => {
    const currentSignature = `${location.pathname}|${location.hash}|${location.key}`;
    const prevSignature = previousSignatureRef.current;
    previousSignatureRef.current = currentSignature;

    if (location.pathname !== displayLocation.pathname) {
      if (getPrefersReducedMotion()) {
        pendingScrollResetRef.current = true;
        setDisplayLocation(location);
        setTransitionStage('idle');
        return;
      }

      setTransitionStage('exiting');
      const exitTimer = window.setTimeout(() => {
        pendingScrollResetRef.current = true;
        setDisplayLocation(location);
        setTransitionStage('entering');
      }, EXIT_DURATION_MS);

      return () => window.clearTimeout(exitTimer);
    }

    if (currentSignature !== prevSignature) {
      setDisplayLocation(location);
      if (!location.hash && window.scrollY > 0) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: getPrefersReducedMotion() ? 'instant' : 'smooth',
        });
      }
    }
  }, [location, displayLocation.pathname]);

  useEffect(() => {
    if (transitionStage !== 'entering') return;
    const enterTimer = window.setTimeout(() => {
      setTransitionStage('idle');
    }, ENTER_DURATION_MS);
    return () => window.clearTimeout(enterTimer);
  }, [transitionStage]);

  useLayoutEffect(() => {
    if (!pendingScrollResetRef.current) return;
    pendingScrollResetRef.current = false;
    resetScrollInstant();
  }, [displayLocation.pathname, displayLocation.key]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-white text-brand-dark-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-brand-teal focus:text-brand-dark-navy focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <Header />
      <div
        className={`flex-1 flex flex-col ${
          transitionStage === 'exiting'
            ? 'opacity-0 transition-opacity duration-[160ms] ease-out'
            : transitionStage === 'entering'
              ? 'animate-page-enter'
              : 'opacity-100 transition-opacity duration-[160ms] ease-out'
        }`}
      >
        <main id="main-content" key={displayLocation.pathname} className="flex-1">
          <Routes location={displayLocation}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route
              path="/uk-accounting"
              element={<UkAccountingPage />}
            />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/about" element={<LegacyRedirect to="/about-us" />} />
            <Route
              path="/courses-and-training"
              element={<LegacyRedirect to="/courses" />}
            />
            <Route
              path="/uk-accounting-and-bookkeeping"
              element={<LegacyRedirect to="/uk-accounting" />}
            />
            <Route path="/contact" element={<LegacyRedirect to="/contact-us" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <FloatingContactDock />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
