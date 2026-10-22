const LINK_COLUMNS = [
  ['Instagram', 'Behance', 'Dribbble', 'LinkedIn'],
  ['Journal', 'Careers', 'Press kit'],
];

const finePrint = 'text-[10px] uppercase tracking-[0.3em]';

export default function Footer() {
  return (
    <footer className="relative z-[1] px-5 pt-12 pb-6 sm:px-8 md:px-10">
      <div className="flex flex-col gap-10 md:flex-row">
        <div className="md:w-[59%]">
          <p className="font-heading text-[clamp(26px,2.4vw,40px)] leading-[0.95] uppercase">
            Logic in design,
            <br />
            art in execution.
          </p>
          <p className="mt-2 text-[12px] text-black/50">The lembahbiru manifesto</p>
        </div>

        <div className="flex flex-wrap gap-x-12 gap-y-6">
          <p className="font-heading text-[clamp(26px,2.4vw,40px)] leading-[0.95] uppercase">
            Connect
            <br />
            with
            <br />
            us
          </p>
          {LINK_COLUMNS.map((column) => (
            <ul key={column[0]} className="space-y-1.5 text-[12px] text-black/60">
              {column.map((label) => (
                <li key={label}>
                  <a href="#" className="transition-colors hover:text-black">
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className={`mt-10 flex flex-col gap-3 md:flex-row md:items-center md:gap-10 ${finePrint}`}>
        <div className="flex flex-wrap gap-x-16 gap-y-3 md:w-[59%]">
          <span className="text-black/50">© 2026 · Lembahbiru</span>
          <span className="text-black/50">
            Styled by <span className="text-black">@lembahbiru</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
          <a href="#" className="transition-opacity hover:opacity-60">
            Terms &amp; Conditions
          </a>
          <a href="#" className="transition-opacity hover:opacity-60">
            Privacy Policy
          </a>
        </div>
        <a href="#" aria-label="Back to top" className="tracking-[0.15em] transition-opacity hover:opacity-60 md:ml-auto">
          •••••
        </a>
      </div>
    </footer>
  );
}
