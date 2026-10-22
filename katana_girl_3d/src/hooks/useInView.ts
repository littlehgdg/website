import { useEffect, useRef, useState } from 'react';

// True while at least `threshold` of the element is on screen, so content can reveal on the way in
// and fade again on the way out
export function useInView<T extends Element>(threshold = 0.45) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold,
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
