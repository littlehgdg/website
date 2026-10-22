import { useEffect, useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

const TYPED_TEXT =
  'Fusing code, art, and nature to build sustainable digital and physical experiences';

const ACTIONS = [
  'Explore Selected Works',
  'View Case Studies',
  'Discover the Systems',
  "Let's Build Together",
];

const EMAIL = 'noopivie@gmail.com';

const heroTextSize = 'clamp(18px, 4vw, 26px)';
// League Gothic is tightly condensed, so the headline is set larger to fill the same lines as before
const headlineSize = 'clamp(30px, 6.8vw, 44px)';

const pillClass =
  'inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-4 py-[0.3em] mx-[0.2em] mb-[0.4em] text-[13px] transition-colors duration-200 sm:px-5 sm:text-[15px]';

function CopyIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export default function Hero() {
  const { displayed, done } = useTypewriter(TYPED_TEXT);
  const [actionsVisible, setActionsVisible] = useState(false);

  // Buttons fade in on their own schedule, without waiting for the typewriter
  useEffect(() => {
    const timeout = window.setTimeout(() => setActionsVisible(true), 400);
    return () => window.clearTimeout(timeout);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL).catch(() => {});
  };

  return (
    <section className="relative z-[1] flex h-screen flex-col justify-end overflow-hidden px-5 pb-12 sm:px-8 md:justify-center md:px-10 md:pb-0">
      <div className="relative z-10 max-w-xl">
        <p
          className="pointer-events-none mb-5 select-none sm:mb-6"
          style={{
            fontSize: heroTextSize,
            lineHeight: 1.3,
            fontWeight: 400,
            color: '#000',
            filter: 'blur(4px)',
          }}
        >
          Engineering the future through nature’s blueprints and digital craft,
          <br />
          Logic in design, art in execution, life in systems
        </p>

        <p
          className="mb-5 font-heading text-black sm:mb-6"
          style={{ fontSize: headlineSize, lineHeight: 1.35, fontWeight: 400, minHeight: 54 }}
        >
          <span className="sr-only">{TYPED_TEXT}</span>
          <span aria-hidden="true">
            {displayed}
            {!done && (
              <span className="ml-[2px] inline-block h-[1.1em] w-[2px] animate-blink bg-black align-middle" />
            )}
          </span>
        </p>

        <div
          className="flex flex-wrap gap-y-1"
          style={{
            opacity: actionsVisible ? 1 : 0,
            transform: actionsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          {ACTIONS.map((label) => (
            <button
              key={label}
              type="button"
              className={`${pillClass} border-black/10 bg-white text-black hover:bg-black hover:text-white`}
            >
              {label}
            </button>
          ))}

          <button
            type="button"
            onClick={copyEmail}
            title="Copy email address"
            className={`${pillClass} gap-2 border-black bg-transparent text-black hover:bg-black hover:text-white sm:gap-3`}
          >
            <span>
              Reach me: <span className="underline underline-offset-1">{EMAIL}</span>
            </span>
            <CopyIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
