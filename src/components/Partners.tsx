import { useEffect, useRef, useState } from 'react';

// Placeholder studios: swap in real partner names (or logos) when they're ready
const PARTNERS = [
  { name: 'Rimba Labs', field: 'Ecology research' },
  { name: 'Arus Collective', field: 'Water systems' },
  { name: 'Terra Forma', field: 'Material science' },
  { name: 'Kali Systems', field: 'Embedded hardware' },
  { name: 'Hutan Digital', field: 'Spatial computing' },
  { name: 'Batu Works', field: 'Fabrication' },
  { name: 'Awan Studio', field: 'Sound & light' },
];

export default function Partners() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ start: 0, size: 1 });

  // The line under the row works as its scrollbar: thumb width is the visible share, offset the position
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = row;
      setThumb({ start: scrollLeft / scrollWidth, size: clientWidth / scrollWidth });
    };

    update();
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      row.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="relative z-[1] pt-24 sm:pt-28">
      <h2
        className="px-5 font-heading uppercase sm:px-8 md:px-10"
        style={{ fontSize: 'clamp(40px, 4.6vw, 76px)', lineHeight: 0.95 }}
      >
        Our
        <br />
        Partners
      </h2>

      <div
        ref={rowRef}
        className="mt-5 flex snap-x gap-4 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {PARTNERS.map(({ name, field }, i) => (
          <a
            key={name}
            href="#"
            className="flex aspect-[7/6] w-[44vw] shrink-0 snap-start flex-col justify-between border border-black/20 p-4 transition-colors duration-200 hover:bg-black hover:text-white sm:w-[28vw] md:w-[16.3vw]"
          >
            <span className="text-[11px] tracking-[0.3em] opacity-60">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <span className="block font-heading text-[clamp(24px,2.4vw,40px)] leading-none uppercase">{name}</span>
              <span className="mt-1 block text-[12px] opacity-60">{field}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mx-5 mt-8 h-[2px] bg-black/10 sm:mx-8 md:mx-10">
        <div
          className="h-full bg-black transition-[margin] duration-150"
          style={{ width: `${thumb.size * 100}%`, marginLeft: `${thumb.start * 100}%` }}
        />
      </div>
    </section>
  );
}
