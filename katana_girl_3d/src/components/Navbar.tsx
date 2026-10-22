import { Fragment, useState } from 'react';

const LINKS = ['Labs', 'Studio', 'Openings', 'Shop'];

const barClass = 'block h-[2px] w-6 bg-black transition-all duration-300';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 z-10 flex w-full items-center justify-between px-5 py-4 text-black sm:px-8 sm:py-5">
        <a href="#" className="flex items-center gap-3">
          <span className="font-heading text-[26px] tracking-tight sm:text-[32px]">LEMBAHBIRU</span>
          <span
            aria-hidden="true"
            className="text-[25px] select-none sm:text-[30px]"
            style={{ letterSpacing: '-0.02em' }}
          >
            ✳︎
          </span>
        </a>

        <div className="hidden text-[23px] font-bold md:flex">
          {LINKS.map((link, i) => (
            <Fragment key={link}>
              <a href="#" className="transition-opacity hover:opacity-60">
                {link}
              </a>
              {i < LINKS.length - 1 && <span className="whitespace-pre">, </span>}
            </Fragment>
          ))}
        </div>

        <a
          href="#"
          className="hidden text-[23px] font-bold underline underline-offset-2 transition-opacity hover:opacity-60 md:block"
        >
          Get in touch
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex cursor-pointer flex-col gap-[5px] md:hidden"
        >
          <span className={`${barClass} ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`${barClass} ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`${barClass} ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className="fixed inset-0 z-[9] flex flex-col items-start justify-center gap-8 bg-concrete/90 px-8 text-black backdrop-blur-md transition-opacity duration-300 md:hidden"
        style={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
      >
        {LINKS.map((link) => (
          <a
            key={link}
            href="#"
            tabIndex={menuOpen ? undefined : -1}
            onClick={() => setMenuOpen(false)}
            className="text-[32px] font-medium"
          >
            {link}
          </a>
        ))}
        <a
          href="#"
          tabIndex={menuOpen ? undefined : -1}
          onClick={() => setMenuOpen(false)}
          className="text-[32px] font-medium underline underline-offset-2"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
