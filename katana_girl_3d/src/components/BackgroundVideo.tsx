import { useEffect, useRef } from 'react';

// Re-encoded from anime_video_16x9_no_watermark.mp4 with a keyframe every 4 frames so seeks stay
// cheap while scrubbing
const VIDEO_SRC = '/anime-video.mp4';

// Camera path keyed by scroll position, in viewport heights: the hero, story 01 (text on the right,
// so the figure moves left), story 02 (text on the left, so she moves right), then the partners
// section, where the scene slides up and fades out like the rest of the page. x/y are percentages of
// the screen. Scale stays at or above 1 + 2 * |x| so a sideways shift never exposes the video's edge.
const KEYFRAMES = [
  { at: 0, x: 0, y: 0, scale: 1, fade: 0 },
  { at: 1, x: -12, y: 0, scale: 1.25, fade: 0 },
  { at: 2, x: 12, y: 0, scale: 1.25, fade: 0 },
  { at: 3, x: 0, y: -78, scale: 1.25, fade: 40 },
];
const TIMELINE_END = KEYFRAMES[KEYFRAMES.length - 1].at;

// Fraction of the remaining distance to the scroll position covered each frame, for a soft glide
const SMOOTHING = 0.12;

// Matches the md breakpoint, where the story copy moves from below the figure to beside her
const SIDE_BY_SIDE_MIN_WIDTH = 768;

function cameraAt(position: number, sideBySide: boolean) {
  const s = Math.min(Math.max(position, 0), TIMELINE_END);
  let i = 0;
  while (i < KEYFRAMES.length - 2 && s > KEYFRAMES[i + 1].at) i++;

  const from = KEYFRAMES[i];
  const to = KEYFRAMES[i + 1];
  const t = (s - from.at) / (to.at - from.at);
  // Smoothstep, so the camera settles at each section while its text is being read
  const eased = t * t * (3 - 2 * t);
  const mix = (a: number, b: number) => a + (b - a) * eased;

  // On narrow screens the figure already fills the frame and the copy sits below her, so the camera
  // skips the sideways moves and zoom and only does the final slide-up
  return {
    x: sideBySide ? mix(from.x, to.x) : 0,
    y: mix(from.y, to.y),
    scale: sideBySide ? mix(from.scale, to.scale) : 1,
    fade: mix(from.fade, to.fade),
  };
}

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let target = window.scrollY / window.innerHeight;
    let current = target;
    let frame = 0;
    let wantedTime = 0;
    let isSeeking = false;

    // Only one seek in flight at a time; when it lands, chase wherever the scroll has moved since.
    const seek = () => {
      if (Math.abs(video.currentTime - wantedTime) < 1 / 48) return;
      isSeeking = true;
      video.currentTime = wantedTime;
    };

    const onSeeked = () => {
      isSeeking = false;
      seek();
    };

    const render = () => {
      current += (target - current) * SMOOTHING;
      if (Math.abs(target - current) < 0.001) current = target;

      const camera = cameraAt(current, window.innerWidth >= SIDE_BY_SIDE_MIN_WIDTH);
      video.style.transform = `translate(${camera.x}%, ${camera.y}%) scale(${camera.scale})`;
      video.style.setProperty('--fade', `${camera.fade}%`);

      const { duration } = video;
      if (Number.isFinite(duration) && duration > 0) {
        wantedTime = Math.min(Math.max(current / TIMELINE_END, 0), 1) * duration;
        if (!isSeeking) seek();
      }

      frame = current === target ? 0 : requestAnimationFrame(render);
    };

    const onScroll = () => {
      target = window.scrollY / window.innerHeight;
      if (!frame) frame = requestAnimationFrame(render);
    };

    render();

    video.addEventListener('seeked', onSeeked);
    video.addEventListener('loadedmetadata', render);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadedmetadata', render);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Centred because the figure stands in the middle of the frame. The wrapper clips the shifted video
  // so it can't widen the page, and carries the blend: multiplying onto the page lets the concrete
  // grain show through, and brightness(1.08) cancels the darkening that multiplying by the #ececec
  // base adds (255 / 236). The --fade mask dissolves the video's bottom edge as the scene slides up.
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden mix-blend-multiply brightness-[1.08]">
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover will-change-transform [mask-image:linear-gradient(to_bottom,#000_calc(100%_-_var(--fade,0%)),transparent)]"
      />
    </div>
  );
}
