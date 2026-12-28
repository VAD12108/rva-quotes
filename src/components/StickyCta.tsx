"use client";

import { useEffect, useState } from "react";

export function StickyCta({ href, label }: { href: string; label: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = href.startsWith("#") ? href.slice(1) : "";
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [href]);

  if (!visible) return null;

  return (
    <div className="sticky-cta">
      <a className="button" href={href}>
        {label}
      </a>
    </div>
  );
}
