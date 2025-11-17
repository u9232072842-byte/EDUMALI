"use client";

import { useEffect, useRef, useState } from "react";
import { impactStats } from "@/lib/data";

export function ImpactStats() {
  return (
    <section id="impact" className="w-full bg-primary/5 py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {impactStats.map((stat) => (
            <div key={stat.id} className="text-center">
              <stat.icon className="mx-auto h-10 w-10 text-primary mb-3" />
              <div className="text-4xl font-bold font-headline text-primary">
                <AnimatedCounter finalValue={stat.value} />
              </div>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedCounter({ finalValue }: { finalValue: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const end = finalValue;
      if (start === end) return;

      let startTime: number | null = null;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * (end - start) + start));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [finalValue, inView]);

  return <span ref={ref}>{count.toLocaleString("fr-FR")}</span>;
}
