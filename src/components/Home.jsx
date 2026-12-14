import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { useTheme } from 'next-themes';
import { ArrowRight, Send, Coffee, Sun, Moon } from 'lucide-react';
import {
  AvatarGroup,
  AvatarGroupTooltip,
  AvatarGroupTooltipArrow,
} from '@/components/animate-ui/primitives/avatar-group';
import { SwappingText } from '@/components/animate-ui/primitives/texts/swapping';
import { ThemeToggler } from '@/components/animate-ui/primitives/effects/theme-toggler';
import { RippleButton } from '@/components/ui/ripple-button';
import logoImg from '@/components/resume_sections/about/android-chrome-512x512.png';

function ReactIcon({ className = 'size-5' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M12 10.11c1.03 0 1.87.84 1.87 1.89c0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7c-.52-.59-1.03-1.23-1.51-1.9a23 23 0 0 1-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86c.27.06.57.11.88.16zm6.54-.76l.81-1.5l-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9s-1.17 0-1.71.03c-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47c.54.03 1.11.03 1.71.03s1.17 0 1.71-.03c.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7c.52.59 1.03 1.23 1.51 1.9c.82.08 1.63.2 2.4.36c.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86c-.27-.06-.57-.11-.88-.16zm1.45-7.05c1.47.84 1.63 3.05 1.01 5.63c2.54.75 4.37 1.99 4.37 3.68s-1.83 2.93-4.37 3.68c.62 2.58.46 4.79-1.01 5.63c-1.46.84-3.45-.12-5.37-1.95c-1.92 1.83-3.91 2.79-5.38 1.95c-1.46-.84-1.62-3.05-1-5.63c-2.54-.75-4.37-1.99-4.37-3.68s1.83-2.93 4.37-3.68c-.62-2.58-.46-4.79 1-5.63c1.47-.84 3.46.12 5.38 1.95c1.92-1.83 3.91-2.79 5.37-1.95M17.08 12c.34.75.64 1.5.89 2.26c2.1-.63 3.28-1.53 3.28-2.26s-1.18-1.63-3.28-2.26c-.25.76-.55 1.51-.89 2.26M6.92 12c-.34-.75-.64-1.5-.89-2.26c-2.1.63-3.28 1.53-3.28 2.26s1.18 1.63 3.28 2.26c.25-.76.55-1.51.89-2.26m9 2.26l-.3.51c.31-.05.61-.1.88-.16c-.07-.28-.18-.57-.29-.86zm-2.89 4.04c1.59 1.5 2.97 2.08 3.59 1.7c.64-.35.83-1.82.32-3.96c-.77.16-1.58.28-2.4.36c-.48.67-.99 1.31-1.51 1.9M8.08 9.74l.3-.51c-.31.05-.61.1-.88.16c.07.28.18.57.29.86zm2.89-4.04C9.38 4.2 8 3.62 7.37 4c-.63.35-.82 1.82-.31 3.96a23 23 0 0 1 2.4-.36c.48-.67.99-1.31 1.51-1.9" />
    </svg>
  );
}

function JavaScriptIcon({ className = 'size-5' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M6 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3zm7.334 13.055q1.08.87 2.156.858q.66 0 1.012-.242a.75.75 0 0 0 .341-.66a.97.97 0 0 0-.34-.748q-.352-.307-1.332-.616q-1.177-.34-1.815-.88q-.626-.54-.638-1.507q0-.913.792-1.529q.77-.616 1.97-.616q1.672 0 2.683.814l-.77 1.199a2.6 2.6 0 0 0-.935-.462a3.2 3.2 0 0 0-.946-.165q-.57 0-.913.209q-.34.21-.34.55q0 .374.417.638q.42.254 1.43.561q1.221.363 1.738.968t.517 1.54q0 .957-.737 1.65q-.726.682-2.112.715q-1.815 0-3.036-1.089zm-5.53.638q.352.22.847.22q.517 0 .858-.297q.34-.308.341-1.067v-5.302h1.485v5.588q-.033 1.298-.748 1.87a2.5 2.5 0 0 1-.891.484a3.3 3.3 0 0 1-.935.143q-.825 0-1.463-.286q-.682-.307-1.144-1.089l1.034-.847q.285.385.616.583" />
    </svg>
  );
}

function TailwindIcon({ className = 'size-5' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M12 6c-2.67 0-4.33 1.33-5 4c1-1.33 2.17-1.83 3.5-1.5c.76.19 1.31.74 1.91 1.35c.98 1 2.09 2.15 4.59 2.15c2.67 0 4.33-1.33 5-4c-1 1.33-2.17 1.83-3.5 1.5c-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6m-5 6c-2.67 0-4.33 1.33-5 4c1-1.33 2.17-1.83 3.5-1.5c.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4c-1 1.33-2.17 1.83-3.5 1.5c-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12" />
    </svg>
  );
}

function ShadcnIcon({ className = 'size-5' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path stroke="currentColor" strokeLinecap="round" strokeWidth="4.48" fill="none" d="m27.76 16.56l-11.2 11.2m8.96-23.52L4.24 25.52" />
    </svg>
  );
}

const POWERED_BY_STACK = [
  { name: 'React', icon: ReactIcon },
  { name: 'JavaScript', icon: JavaScriptIcon },
  { name: 'Tailwind CSS', icon: TailwindIcon },
  { name: 'shadcn/ui', icon: ShadcnIcon },
];

const SWAP_WORDS = ['Design', 'Develop', 'Deploy'];

// Shared by both lines so they always match. The size scales with the width of the
// wrapper (cqw), so each line stays on a single row from small phones up to desktop.
// To make the text bigger or smaller, change the 5.4cqw value; the last number is the cap.
const HEADLINE =
  'tracking-tight font-bold leading-[1.15] whitespace-nowrap text-[length:clamp(0.875rem,5.4cqw,4.5rem)]';

// The navbar is rendered straight into document.body. If it were rendered inside the page,
// any padded or transformed ancestor (for example the page-transition wrapper) would turn
// `position: fixed` into "fixed relative to that ancestor", which makes the bar look like
// it is floating with a gap around it. Rendering it at the body level always pins it to
// the real top of the screen.
// Tip: later, move this component to your layout so it stays mounted across page changes.
function Navbar({ onNavigate }) {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return createPortal(
    <header className="fixed top-0 left-0 right-0 w-full z-50">
      <div className="flex mx-auto w-full max-w-5xl items-center justify-between px-4 py-2.5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50 text-base-content cursor-pointer"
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

        <div className="flex items-center gap-2">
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
        </div>
      </div>
      <hr className="w-full max-w-5xl mx-auto border-2 border-gray-300/40 dark:border-white/10" />
    </header>,
    document.body
  );
}

export default function Home() {
  const handleNavigate = (pageId) => {
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar onNavigate={handleNavigate} />

      <section
        id="home"
        aria-label="Portfolio Home"
        className="min-h-[calc(100vh-5rem)] flex flex-col justify-between items-center pt-16 md:pt-20 pb-4 md:pb-6"
      >
        <div className="w-full max-w-5xl mx-auto space-y-8 md:space-y-10 px-2 sm:px-4 my-auto flex-1 flex flex-col justify-center">
          <div className="text-center space-y-5 md:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 md:space-y-5 mx-auto"
            >
              <div className="w-full [container-type:inline-size] space-y-1.5 md:space-y-2">
                <h1 className={`${HEADLINE} text-base-content`}>
                  <span>Software development,</span>{' '}
                  <span className="inline-flex min-w-[7ch] items-center justify-center rounded-md bg-base-content px-2 py-0.5 text-base-100">
                    <SwappingText text={SWAP_WORDS} duration={2200} stagger={0.04} />
                  </span>
                </h1>

                <p className={`${HEADLINE} text-base-content/75`}>
                  Engineer driven by innovation.
                </p>
              </div>

              <p className="text-[10px] md:text-xs text-base-content/70 max-w-2xl mx-auto leading-relaxed">
                2+ years of experience in software development, complemented by customer and technical support experience and a foundation in computer networking.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3 pt-1"
            >
              <RippleButton
                type="button"
                variant="default"
                size="default"
                onClick={() => handleNavigate('about')}
                className="font-semibold p-2.5 md:p-3"
                aria-label="View About Me"
              >
                <span>About Me</span>
                <ArrowRight className="h-3 w-3 md:h-3.5 md:w-3.5 opacity-60" />
              </RippleButton>

              <RippleButton
                type="button"
                variant="outline"
                size="default"
                onClick={() => handleNavigate('socials')}
                className="p-2.5 md:p-3"
                aria-label="Contact & Socials"
              >
                <Send className="h-3 w-3 md:h-4 md:w-4" />
                <span>Contact</span>
              </RippleButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full max-w-2xl mx-auto pt-2"
          >
            <div className="flex flex-col items-center gap-3">
              <span className="text-[8px] md:text-[10px] uppercase tracking-wider text-base-content/50">
                Built With
              </span>
              <AvatarGroup className="h-11 md:h-12 -space-x-2.5 md:-space-x-3" invertOverlap>
                {POWERED_BY_STACK.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={tool.name}
                      aria-label={tool.name}
                      className="relative flex size-9 md:size-10 items-center justify-center rounded-full border border-black/30 dark:border-white/30 bg-base-200 dark:bg-base-300 text-base-content hover:shadow-sm transition-all"
                    >
                      <Icon className="size-4 md:size-5 shrink-0" />
                      <AvatarGroupTooltip>
                        {tool.name}
                        <AvatarGroupTooltipArrow />
                      </AvatarGroupTooltip>
                    </div>
                  );
                })}
              </AvatarGroup>
            </div>
          </motion.div>
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full pt-8 pb-2 mt-auto"
        >
          <hr className="w-full max-w-5xl mx-auto border-2 border-gray-300/40 dark:border-white/10" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-5xl mx-auto px-4 pt-4 text-[10px] md:text-xs text-base-content/50">
            <p>© {new Date().getFullYear()} Gian Carlo N. Ulep</p>
            <p className="flex items-center gap-1.5">
              <Coffee className="size-3 shrink-0" aria-hidden="true" />
              <span>Fueled by coffee</span>
            </p>
          </div>
        </motion.footer>
      </section>
    </>
  );
}