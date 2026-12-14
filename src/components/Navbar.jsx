import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from 'next-themes';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { cn } from '@/lib/utils';
import { CopyButton } from '@/components/animate-ui/components/buttons/copy';
import { ThemeToggler } from '@/components/animate-ui/primitives/effects/theme-toggler';
import { RippleButton } from '@/components/ui/ripple-button';
import LiveStats from './LiveStats';

import logoImg from '@/components/resume_sections/about/android-chrome-512x512.png';

const TEXT = 'text-base-content';
const FOCUS_RING = 'outline-none focus-visible:ring-2 focus-visible:ring-ring/50';

function HomeOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="M6 19h3v-5q0-.425.288-.712T10 13h4q.425 0 .713.288T15 14v5h3v-9l-6-4.5L6 10zm-2 0v-9q0-.475.213-.9t.587-.7l6-4.5q.525-.4 1.2-.4t1.2.4l6 4.5q.375.275.588.7T20 10v9q0 .825-.588 1.413T18 21h-4q-.425 0-.712-.288T13 20v-5h-2v5q0 .425-.288.713T10 21H6q-.825 0-1.412-.587T4 19m8-6.75" /></svg>;
}

function AboutOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 512 512" className={className} aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M256 42.667C138.18 42.667 42.667 138.179 42.667 256c0 117.82 95.513 213.334 213.333 213.334c117.822 0 213.334-95.513 213.334-213.334S373.822 42.667 256 42.667m0 384c-94.105 0-170.666-76.561-170.666-170.667S161.894 85.334 256 85.334c94.107 0 170.667 76.56 170.667 170.666S350.107 426.667 256 426.667m26.714-256c0 15.468-11.262 26.667-26.497 26.667c-15.851 0-26.837-11.2-26.837-26.963c0-15.15 11.283-26.37 26.837-26.37c15.235 0 26.497 11.22 26.497 26.666m-48 64h42.666v128h-42.666z" /></svg>;
}

function AboutFilledIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="M13 9h-2V7h2m0 10h-2v-6h2m-1-9A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2" /></svg>;
}

function SkillsOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="m20.083 15.2l1.202.721a.5.5 0 0 1 0 .858l-8.77 5.262a1 1 0 0 1-1.03 0l-8.77-5.262a.5.5 0 0 1 0-.858l1.202-.721L12 20.05zm0-4.7l1.202.721a.5.5 0 0 1 0 .858L12 17.649l-9.285-5.57a.5.5 0 0 1 0-.858l1.202-.721L12 15.35zm-7.569-9.191l8.771 5.262a.5.5 0 0 1 0 .858L12 12.999L2.715 7.43a.5.5 0 0 1 0-.858l8.77-5.262a1 1 0 0 1 1.03 0M12 3.332L5.887 7L12 10.668L18.113 7z" /></svg>;
}

function SkillsFilledIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="m20.083 10.5l1.202.721a.5.5 0 0 1 0 .858L12 17.649l-9.285-5.57a.5.5 0 0 1 0-.858l1.202-.721L12 15.35zm0 4.7l1.202.721a.5.5 0 0 1 0 .858l-8.77 5.262a1 1 0 0 1-1.03 0l-8.77-5.262a.5.5 0 0 1 0-.858l1.202-.721L12 20.05zM12.514 1.309l8.771 5.262a.5.5 0 0 1 0 .858L12 12.999L2.715 7.43a.5.5 0 0 1 0-.858l8.77-5.262a1 1 0 0 1 1.03 0" /></svg>;
}

function ExperienceOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 512 512" className={className} aria-hidden="true"><rect width="448" height="320" x="32" y="128" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="32" rx="48" ry="48" /><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" d="M144 128V96a32 32 0 0 1 32-32h160a32 32 0 0 1 32 32v32m112 112H32m288 0v24a8 8 0 0 1-8 8H200a8 8 0 0 1-8-8v-24" /></svg>;
}

function ExperienceFilledIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 512 512" className={className} aria-hidden="true"><path fill="none" d="M336 80H176a16 16 0 0 0-16 16v16h192V96a16 16 0 0 0-16-16" /><path fill="currentColor" d="M496 176a64.07 64.07 0 0 0-64-64h-48V96a48.05 48.05 0 0 0-48-48H176a48.05 48.05 0 0 0-48 48v16H80a64.07 64.07 0 0 0-64 64v48h480Zm-144-64H160V96a16 16 0 0 1 16-16h160a16 16 0 0 1 16 16Zm-16 152a24 24 0 0 1-24 24H200a24 24 0 0 1-24-24v-4a4 4 0 0 0-4-4H16v144a64 64 0 0 0 64 64h352a64 64 0 0 0 64-64V256H340a4 4 0 0 0-4 4Z" /></svg>;
}

function ProjectsOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="M4 20q-.825 0-1.412-.587T2 18V6q0-.825.588-1.412T4 4h6l2 2h8q.825 0 1.413.588T22 8v10q0 .825-.587 1.413T20 20zm0-2h16V8h-8.825l-2-2H4zm0 0V6z" /></svg>;
}

function ProjectsFilledIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="M4 20q-.825 0-1.412-.587T2 18V6q0-.825.588-1.412T4 4h6l2 2h8q.825 0 1.413.588T22 8v10q0 .825-.587 1.413T20 20z" /></svg>;
}

function JournalOutlinedIcon({ className = '', size = '1em' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <title>journal-outline</title>
      <path fill="currentColor" d="M17 4v6l-2-2l-2 2V4H9v16h10V4zM3 7V5h2V4a2 2 0 0 1 2-2h12c1.05 0 2 .95 2 2v16c0 1.05-.95 2-2 2H7c-1.05 0-2-.95-2-2v-1H3v-2h2v-4H3v-2h2V7zm2-2v2h2V5zm0 14h2v-2H5zm0-6h2v-2H5z" />
    </svg>
  );
}

function JournalFilledIcon({ className = '', size = '1em' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <title>journal</title>
      <path fill="currentColor" d="M3 7V5h2V4a2 2 0 0 1 2-2h6v7l2.5-1.5L18 9V2h1c1.05 0 2 .95 2 2v16c0 1.05-.95 2-2 2H7c-1.05 0-2-.95-2-2v-1H3v-2h2v-4H3v-2h2V7zm4 4H5v2h2zm0-4V5H5v2zm0 12v-2H5v2z" />
    </svg>
  );
}

function CertificateOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m8.36 12.166l2.475 2.474l4.951-4.951M6 4.999h2.686a1 1 0 0 0 .707-.293l1.9-1.9a1 1 0 0 1 1.414 0l1.9 1.9a1 1 0 0 0 .707.293H18a1 1 0 0 1 1 1v2.686a1 1 0 0 0 .293.707l1.9 1.9a1 1 0 0 1 0 1.414l-1.9 1.9a1 1 0 0 0-.293.707v2.686a1 1 0 0 1-1 1h-2.687a1 1 0 0 0-.707.293l-1.9 1.9a1 1 0 0 1-1.413 0l-1.9-1.9a1 1 0 0 0-.707-.293H6a1 1 0 0 1-1-1v-2.686a1 1 0 0 0-.293-.707l-1.9-1.9a1 1 0 0 1 0-1.414l1.9-1.9A1 1 0 0 0 5 8.686V6a1 1 0 0 1 1-1" /></svg>;
}

function CertificateFilledIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="M10.586 2.101a2 2 0 0 1 2.828 0l1.9 1.9H18a2 2 0 0 1 2 2v2.686l1.9 1.9a2 2 0 0 1 0 2.828l-1.9 1.9V18a2 2 0 0 1-2 2h-2.687l-1.9 1.9a2 2 0 0 1-2.827 0l-1.9-1.9H6a2 2 0 0 1-2-2v-2.687l-1.9-1.9a2 2 0 0 1 0-2.827l1.9-1.9V6.001a2 2 0 0 1 2-2h2.686zm5.907 6.882a1 1 0 0 0-1.414 0l-4.244 4.245l-1.769-1.768a1 1 0 0 0-1.414 1.415l2.476 2.474a1 1 0 0 0 1.414 0l4.951-4.952a1 1 0 0 0 0-1.414" /></svg>;
}

function SocialOutlinedIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 512 512" className={className} aria-hidden="true"><circle cx="128" cy="256" r="48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" /><circle cx="384" cy="112" r="48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" /><circle cx="384" cy="400" r="48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" /><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" d="m169.83 279.53l172.34 96.94m0-240.94l-172.34 96.94" /></svg>;
}

function SocialFilledIcon({ className = '', size = '1em' }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 512 512" className={className} aria-hidden="true"><path fill="currentColor" d="M384 336a63.78 63.78 0 0 0-46.12 19.7l-148-83.27a63.85 63.85 0 0 0 0-32.86l148-83.27a63.8 63.8 0 1 0-15.73-27.87l-148 83.27a64 64 0 1 0 0 88.6l148 83.27A64 64 0 1 0 384 336" /></svg>;
}

const NAV_GROUPS = [
  // Home
  [
    {
      value: 'home',
      label: 'Home',
      outlined: <HomeOutlinedIcon size={14} className="shrink-0" />,
      filled: <HomeOutlinedIcon size={14} className="shrink-0" />,
    },
  ],
  // About, Skills, Experience, Projects, Certificates
  [
    {
      value: 'about',
      label: 'About',
      outlined: <AboutOutlinedIcon size={14} className="shrink-0" />,
      filled: <AboutFilledIcon size={14} className="shrink-0" />,
    },
    {
      value: 'stack',
      label: 'Skills',
      outlined: <SkillsOutlinedIcon size={14} className="shrink-0" />,
      filled: <SkillsFilledIcon size={14} className="shrink-0" />,
    },
    {
      value: 'experience',
      label: 'Experience',
      outlined: <ExperienceOutlinedIcon size={14} className="shrink-0" />,
      filled: <ExperienceFilledIcon size={14} className="shrink-0" />,
    },
    {
      value: 'projects',
      label: 'Projects',
      outlined: <ProjectsOutlinedIcon size={14} className="shrink-0" />,
      filled: <ProjectsFilledIcon size={14} className="shrink-0" />,
    },
    {
      value: 'certificates',
      label: 'Certificates',
      outlined: <CertificateOutlinedIcon size={14} className="shrink-0" />,
      filled: <CertificateFilledIcon size={14} className="shrink-0" />,
    },
  ],
  // Journal
  [
    {
      value: 'journal',
      label: 'Journal',
      outlined: <JournalOutlinedIcon size={14} className="shrink-0" />,
      filled: <JournalFilledIcon size={14} className="shrink-0" />,
    },
  ],
  // Contact
  [
    {
      value: 'socials',
      label: 'Contact',
      outlined: <SocialOutlinedIcon size={14} className="shrink-0" />,
      filled: <SocialFilledIcon size={14} className="shrink-0" />,
    },
  ],
];

const NAV_ITEMS = NAV_GROUPS.flat();

function TopThemeButton() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <ThemeToggler
      theme={theme}
      resolvedTheme={resolvedTheme}
      setTheme={setTheme}
    >
      {({ resolved, toggleTheme }) => (
        <RippleButton
          type="button"
          variant="outline"
          size="icon"
          onClick={() => toggleTheme(resolved === 'dark' ? 'light' : 'dark')}
          aria-label={resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={resolved === 'dark' ? 'Light mode' : 'Dark mode'}
          className="h-9 w-9"
        >
          {resolved === 'dark' ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </RippleButton>
      )}
    </ThemeToggler>
  );
}

const emailformat = cn(
  'text-[10px] md:text-xs px-1.5 py-0.5 rounded',
  'border border-transparent',
  'bg-base-content/7 text-base-content',
  'hover:border-base-content/30 hover:bg-base-content/20 hover:font-bold',
  'transition-all duration-300'
);

function LogoMark({ onNavigate }) {
  return (
    <button
      type="button"
      onClick={onNavigate}
      className={cn(
        'flex items-center gap-2.5 text-left',
        FOCUS_RING,
        TEXT
      )}
      aria-label="Return to Home"
    >
      <img
        src={logoImg}
        alt=""
        className="size-7 rounded-full object-cover border border-base-content shrink-0"
      />

      <div className="flex flex-col min-w-0">
        <p className="text-base-content text-md md:text-lg lg:text-xl font-bold">
          Portfolio
        </p>
        <p className="text-[10px] md:text-xs truncate text-base-content/70">
          Gian Carlo N. Ulep
        </p>
      </div>
    </button>
  );
}

function NavList({ activePage, onSelect, variant = 'desktop' }) {
  const isMobile = variant === 'mobile';

  return (
    <nav
      aria-label={isMobile ? 'Mobile main navigation' : 'Main navigation'}
      className={cn('flex flex-col gap-1 w-full space-y-3', isMobile && 'pt-1')}
    >
      {NAV_GROUPS.map((group, groupIndex) => (
        <div key={groupIndex} className="flex flex-col gap-0.5">
          {group.map((item) => {
            const isActive = activePage === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={(e) => onSelect(e, item.value)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center text-left w-full bg-transparent border-0 hover:underline underline-offset-4 cursor-pointer',
                  FOCUS_RING,
                  TEXT,
                  'font-medium',
                  isActive && 'font-extrabold underline underline-offset-4',
                  isMobile
                    ? 'gap-2.5 py-2.5 px-3 rounded-md text-md'
                    : 'gap-2 px-1 py-1.5 text-sm'
                )}
              >
                <span
                  className={cn(
                    'shrink-0 flex items-center justify-center',
                    isMobile && 'size-4'
                  )}
                >
                  {isActive ? item.filled : item.outlined}
                </span>

                <span>{item.label}</span>
              </button>
            );
          })}

          {groupIndex < NAV_GROUPS.length - 1 && (
            <div className="flex items-center justify-center py-2 select-none" aria-hidden="true">
              <div className="flex items-center gap-1.5 text-base-content/35 dark:text-white/35">
                <span className="w-3.5 h-px bg-current" />
                <span className="size-1 rotate-45 border border-current bg-base-content/20" />
                <span className="w-3.5 h-px bg-current" />
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}

function SidebarEmail() {
  return (
    <div className="flex items-center justify-between">
      <a
        href="mailto:jingjing052704@gmail.com"
        className="flex items-center gap-1.5 min-w-0 flex-1 px-1 text-xs font-medium text-base-content hover:underline truncate"
      >
        <span className={emailformat}>
          jingjing052704@gmail.com
        </span>
      </a>

      <CopyButton
        content="jingjing052704@gmail.com"
        variant="outline"
        size="xs"
        className="shrink-0 bg-textured border-gray-300 dark:border-white/20 size-7"
        aria-label="Copy email address"
      />
    </div>
  );
}

/*
 * Desktop sidebar.
 * The <aside> only reserves the column space in your layout. The visible sidebar
 * is portaled to <body> and position: fixed, so it no longer depends on the
 * height (or transforms) of any parent element.
 */
function DesktopSidebar({ activePage, onSelect }) {
  const placeholderRef = useRef(null);
  const [box, setBox] = useState(null);

  useLayoutEffect(() => {
    const el = placeholderRef.current;
    if (!el) return;

    const update = () => {
      const { left, width } = el.getBoundingClientRect();
      setBox({ left, width });
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <aside ref={placeholderRef} className="hidden md:block">
        {/* Invisible copy so the column keeps the same natural width */}
        <div className="invisible h-0 overflow-hidden" aria-hidden="true">
          <NavList activePage={activePage} onSelect={onSelect} variant="desktop" />
          <SidebarEmail />
        </div>
      </aside>

      {box &&
        box.width > 0 &&
        createPortal(
          <aside
            className="hidden md:flex flex-col fixed top-0 h-screen z-40"
            style={{ left: box.left, width: box.width }}
            aria-label="Sidebar navigation"
          >
            <div className="flex flex-col pt-20 h-full relative">
              {/* Vertical divider centered against the full viewport height */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 h-40 w-1 bg-gray-300/40 dark:bg-white/10 rounded-full" aria-hidden="true" />
              <NavList
                activePage={activePage}
                onSelect={onSelect}
                variant="desktop"
              />

              <hr className="my-2" />

              <div className="py-1">
                <LiveStats variant="desktop" />
              </div>

              <hr className="my-2" />

              <SidebarEmail />
            </div>
          </aside>,
          document.body
        )}
    </>
  );
}

export default function Navbar({ activePage = 'home', onSelectPage }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, value) => {
    e.preventDefault();

    if (onSelectPage) {
      onSelectPage(value);
    } else {
      window.location.hash = value;
    }

    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {typeof document !== 'undefined' &&
        createPortal(
          <header className="fixed top-0 left-0 right-0 w-full z-50">
            <div className="flex mx-auto w-full max-w-5xl items-center justify-between px-4 py-2.5">
              <LogoMark onNavigate={(e) => handleNavClick(e, 'home')} />

              <div className="flex items-center gap-2">
                <TopThemeButton />

                <RippleButton
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen((open) => !open)}
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMobileMenuOpen}
                  className="md:hidden h-9 w-9"
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </RippleButton>
              </div>
            </div>
            <hr className="w-full max-w-5xl mx-auto border-2 border-gray-300/40 dark:border-white/10" />
          </header>,
          document.body
        )}

      <DesktopSidebar activePage={activePage} onSelect={handleNavClick} />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden fixed top-[56px] inset-x-0 bottom-0 z-40 bg-theme p-4 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col">
              <NavList
                activePage={activePage}
                onSelect={handleNavClick}
                variant="mobile"
              />

              <hr className="my-2" />

              <div className="px-3">
                <LiveStats variant="mobile" />
              </div>

              <hr className="my-2" />

              <div className="px-3">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="mailto:jingjing052704@gmail.com"
                    className="flex items-center gap-2 min-w-0 flex-1 text-xs font-medium text-base-content hover:underline truncate"
                  >
                    <span className={emailformat}>
                      jingjing052704@gmail.com
                    </span>
                  </a>

                  <CopyButton
                    content="jingjing052704@gmail.com"
                    variant="outline"
                    size="xs"
                    className="shrink-0 bg-textured border-gray-300 dark:border-white/20 size-7"
                    aria-label="Copy email address"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}