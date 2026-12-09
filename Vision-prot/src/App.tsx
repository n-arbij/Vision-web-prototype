import { useCallback, useState } from 'react';
import { AppLink } from './components/AppLink';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SplashLoader } from './components/SplashLoader';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { InquiryPage } from './pages/InquiryPage';
import { NewsPage } from './pages/NewsPage';
import { StudentLifePage } from './pages/StudentLifePage';
import { ValuesPage } from './pages/ValuesPage';
import { RouterProvider } from './router/RouterContext';
import { useRouter } from './router/useRouter';

function PageView() {
  const { pathname, search } = useRouter();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/values':
    case '/mission':
      return <ValuesPage />;
    case '/academics':
      return <AcademicsPage />;
    case '/student-life':
      return <StudentLifePage />;
    case '/news':
      return <NewsPage />;
    case '/gallery':
      return <GalleryPage />;
    case '/contact':
      return <ContactPage />;
    case '/inquire':
      return <InquiryPage key={search} />;
    default:
      return (
        <section className="page-banner">
          <div className="container">
            <h1 className="page-banner__title">Page not found</h1>
            <p className="page-banner__lead" style={{ marginBottom: 'var(--space-5)' }}>
              That page address is not on our site. Return to the home page or send an enquiry to
              our office.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              <AppLink to="/" className="btn btn--primary">
                Go to Home
              </AppLink>
              <AppLink to="/inquire" className="btn btn--outline-dark">
                Enquire
              </AppLink>
            </div>
          </div>
        </section>
      );
  }
}

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <RouterProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {!introDone && <SplashLoader onComplete={handleIntroComplete} />}

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <PageView />
      </main>

      <SiteFooter />
    </RouterProvider>
  );
}

export default App;
