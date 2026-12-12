import { useEffect, useState, type RefObject } from 'react';
import type { SectionId } from '../types/portfolio';
import { SECTIONS } from '../data/sections';

const SECTION_IDS: SectionId[] = SECTIONS.map((s) => s.id);

interface ScrollSnapEvent extends Event {
  snapTargetBlock?: Element | null;
}

export function useActiveSection(containerRef: RefObject<HTMLElement | null>): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('summary');

  useEffect(() => {
    const container = containerRef.current;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const isDesktopScrollContainer = () =>
      window.matchMedia('(min-width: 1024px)').matches && container !== null;

    const ratios = new Map<SectionId, number>();

    const createObserver = () =>
      new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = entry.target.id as SectionId;
            ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }

          let bestId: SectionId | null = null;
          let bestRatio = 0;

          for (const id of SECTION_IDS) {
            const ratio = ratios.get(id) ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }

          if (bestId) {
            setActiveSection(bestId);
          }
        },
        {
          root: isDesktopScrollContainer() ? container : null,
          rootMargin: '-15% 0px -35% 0px',
          threshold: [0, 0.15, 0.35, 0.6, 0.85],
        },
      );

    let observer = createObserver();
    elements.forEach((el) => observer.observe(el));

    const handleSnapChange = (event: Event) => {
      const snapTarget = (event as ScrollSnapEvent).snapTargetBlock;
      if (snapTarget && SECTION_IDS.includes(snapTarget.id as SectionId)) {
        setActiveSection(snapTarget.id as SectionId);
      }
    };

    const supportsSnapChange = 'onscrollsnapchange' in HTMLElement.prototype;
    if (supportsSnapChange && container) {
      container.addEventListener('scrollsnapchange', handleSnapChange);
    }

    const mq = window.matchMedia('(min-width: 1024px)');
    const handleMediaChange = () => {
      observer.disconnect();
      ratios.clear();
      observer = createObserver();
      elements.forEach((el) => observer.observe(el));
    };
    mq.addEventListener('change', handleMediaChange);

    return () => {
      observer.disconnect();
      mq.removeEventListener('change', handleMediaChange);
      if (supportsSnapChange && container) {
        container.removeEventListener('scrollsnapchange', handleSnapChange);
      }
    };
  }, [containerRef]);

  return activeSection;
}
