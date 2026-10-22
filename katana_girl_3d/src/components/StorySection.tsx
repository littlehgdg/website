import { useInView } from '../hooks/useInView';

type StorySectionProps = {
  index: string;
  title: string[];
  body: string;
  // Which side the copy sits on; the background camera shifts the figure to the other side
  align: 'left' | 'right';
};

const reveal = 'opacity 0.8s ease, filter 0.8s ease, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1)';

export default function StorySection({ index, title, body, align }: StorySectionProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`relative z-[1] flex h-screen flex-col justify-end overflow-hidden px-5 pb-12 sm:px-8 md:justify-center md:pr-10 md:pb-0 ${
        align === 'right' ? 'md:pl-[62%]' : 'md:pl-[10%]'
      }`}
    >
      <div className="max-w-md">
        <p
          className="mb-4 text-[11px] tracking-[0.4em] text-black/60"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease' }}
        >
          {index} /
        </p>

        {/* Headline arrives stretched and blurred, then snaps into shape, like the reference */}
        <h2
          className="font-heading uppercase"
          style={{
            fontSize: 'clamp(40px, 4.6vw, 76px)',
            lineHeight: 0.95,
            opacity: inView ? 1 : 0,
            filter: inView ? 'blur(0)' : 'blur(10px)',
            transform: inView ? 'none' : 'translateX(6%) scaleX(1.5) skewX(-12deg)',
            transformOrigin: 'left center',
            transition: reveal,
          }}
        >
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <p
          className="mt-4 max-w-[20rem] text-[15px] leading-[1.55] text-black/70"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(12px)',
            transition: 'opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s',
          }}
        >
          {body}
        </p>
      </div>
    </section>
  );
}
