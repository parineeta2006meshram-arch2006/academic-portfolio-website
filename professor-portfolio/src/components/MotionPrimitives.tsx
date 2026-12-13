import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

const AGENCY_EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#1D4ED8] dark:bg-[#60A5FA] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function Reveal({ children, className = '', delay = 0, yOffset = 20 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: AGENCY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: AGENCY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUpNumber({
  value,
  prefix = '',
  suffix = '',
  durationMs = 1150,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, durationMs, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

interface ParallaxMediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  priority?: boolean;
  preserveFullPortrait?: boolean;
  className?: string;
}

export function ParallaxMediaFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  priority = false,
  preserveFullPortrait = false,
  className = '',
}: ParallaxMediaFrameProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <figure className={className}>
      <motion.div
        ref={containerRef}
        initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: AGENCY_EASE }}
        className={`relative overflow-hidden rounded-2xl border border-[#DFE4EA] dark:border-[#232E45] bg-[#EFF2F5] dark:bg-[#121826] ${aspectClass}`}
      >
        {!failed ? (
          <motion.div
            style={prefersReduced || preserveFullPortrait ? undefined : { y: parallaxY }}
            className="w-full h-full"
          >
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`w-full h-full transition-transform duration-700 ease-out hover:scale-[1.02] ${
                preserveFullPortrait ? 'object-contain object-top' : 'object-cover'
              }`}
            />
          </motion.div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFF2F5] to-[#E2E8F0] dark:from-[#121826] dark:to-[#182032]">
            <span className="font-serif text-lg text-[#0F172A] dark:text-[#F1F5F9]">{alt}</span>
          </div>
        )}
      </motion.div>
      {caption && (
        <figcaption className="mt-3 text-xs font-serif italic text-[#475569] dark:text-[#94A3B8] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function SectionMarquee({ items }: { items: string[] }) {
  const prefersReduced = useReducedMotion();
  const line = items.join('   ·   ');

  return (
    <div
      aria-hidden="true"
      className="border-y border-[#DFE4EA] dark:border-[#232E45] bg-[#FFFFFF] dark:bg-[#121826] py-3 overflow-hidden select-none"
    >
      {prefersReduced ? (
        <div className="max-w-7xl mx-auto px-4 text-xs font-mono tracking-[0.16em] uppercase text-[#64748B] dark:text-[#94A3B8] truncate text-center">
          {line}
        </div>
      ) : (
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
          className="flex whitespace-nowrap gap-12 text-xs font-mono tracking-[0.16em] uppercase text-[#64748B] dark:text-[#94A3B8]"
        >
          <span>{line}</span>
          <span>{line}</span>
          <span>{line}</span>
          <span>{line}</span>
        </motion.div>
      )}
    </div>
  );
}

export function BackToTopButton() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          title="Back to top"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: AGENCY_EASE }}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] text-[#0F172A] dark:text-[#F1F5F9] shadow-lg hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:focus-visible:outline-[#60A5FA]"
        >
          <ArrowUp className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
          <span className="hidden sm:inline">Back to Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

