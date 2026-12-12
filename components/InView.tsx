"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type InViewProps = { children: ReactNode };

export function InView({ children }: InViewProps) {
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = element.current;
    if (!target) return;
    if (!("IntersectionObserver" in window)) {
      target.classList.add("in-view");
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.4) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.4 });

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return <div ref={element} className={visible ? "in-view" : undefined}>{children}</div>;
}
