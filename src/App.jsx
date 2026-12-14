import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Analytics } from '@vercel/analytics/react'
import './App.css'
import Navbar from './components/Navbar'
import ScrollReveal from './components/ScrollReveal'
import Home from './components/Home'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Certificates from './components/Certificates'
import Journal from './components/Journal'
import Socials from './components/Socials'
import { StarsBackground } from '@/components/animate-ui/components/backgrounds/stars'


const VALID_PAGES = ['home', 'about', 'stack', 'experience', 'projects', 'journal', 'certificates', 'socials', 'contact'];

function getInitialPage() {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const basePage = hash.split('/')[0];
    if (VALID_PAGES.includes(basePage)) {
      return basePage === 'contact' ? 'socials' : basePage;
    }
  }
  return 'home';
}

function App() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activePage, setActivePage] = useState(getInitialPage);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const basePage = hash.split('/')[0];
      if (VALID_PAGES.includes(basePage)) {
        setActivePage(basePage === 'contact' ? 'socials' : basePage);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (page) => {
    const targetPage = page === 'contact' ? 'socials' : page;
    setActivePage(targetPage);
    window.location.hash = targetPage;
    document.getElementById('app-scroll-container')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDark = mounted && resolvedTheme === 'dark';
  const starColor = isDark ? 'rgba(255, 255, 255, 0.65)' : 'rgba(115, 115, 115, 0.35)';

  return (
    <>
      <Analytics />
      <main className="custom-background relative min-h-screen transition-colors duration-300">



        {/* Background stars */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <StarsBackground starColor={starColor} pointerEvents={false} />
        </div>

        {/* Main content layer */}
        <div
          id="app-scroll-container"
          className="relative z-10 h-dvh overflow-y-auto"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0px, transparent 70px, black 59px, black 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0px, transparent 65px, black 59px, black 100%)',
          }}
        >
          {/* Conditional Layout: Home page vs Pages with Inset Navigation Rail */}
          {activePage === 'home' ? (
            <div className="pb-8 pt-8 md:pt-12 min-h-screen flex flex-col justify-center">
              <div className="mx-auto px-4 md:px-6 lg:px-8 w-full">
                <ScrollReveal animation="fadeInUp" duration="0.4s" key="home">
                  <Home />
                </ScrollReveal>
              </div>
            </div>
          ) : (
            <div className="pb-12">
              <div className="mx-auto px-2 max-w-5xl flex flex-col md:flex-row items-center md:items-stretch justify-center gap-8 min-h-[calc(100vh-3rem)]">
                {/* Inset Left Navigation Sidebar on desktop & Header on mobile */}
                <Navbar activePage={activePage} onSelectPage={handlePageChange} />

                {/* Main Content Area */}
                <div className="w-full flex-1 min-w-0">
                  {activePage === 'about' && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="about">
                      <About />
                    </ScrollReveal>
                  )}

                  {activePage === 'stack' && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="stack">
                      <TechStack />
                    </ScrollReveal>
                  )}

                  {activePage === 'experience' && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="experience">
                      <Experience />
                    </ScrollReveal>
                  )}

                  {activePage === 'projects' && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="projects">
                      <Projects />
                    </ScrollReveal>
                  )}

                  {activePage === 'journal' && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="journal">
                      <Journal />
                    </ScrollReveal>
                  )}

                  {activePage === 'certificates' && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="certificates">
                      <Certificates />
                    </ScrollReveal>
                  )}

                  {(activePage === 'socials' || activePage === 'contact') && (
                    <ScrollReveal animation="fadeInUp" duration="0.4s" key="socials">
                      <Socials />
                    </ScrollReveal>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default App
