"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getTranslationsForLocale } from "@/lib/translations";

type StatsProps = {
  locale: string;
};

// Counter component for animated numbers
function AnimatedCounter({
  targetValue,
  duration = 2,
}: {
  targetValue: string;
  duration?: number;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Extract numeric value from string (e.g., "240,000+" -> 240000)
  const numericValue = parseInt(targetValue.replace(/[^0-9]/g, ""), 10);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = (currentTime - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);

      setDisplayValue(Math.floor(numericValue * progress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, numericValue, duration]);

  return (
    <div ref={ref}>
      {displayValue.toLocaleString()}
      {targetValue.includes("+") && "+"}
    </div>
  );
}

export default function Stats({ locale }: StatsProps) {
  const t = getTranslationsForLocale(locale, "stats");
  const stats = t.items;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-16 bg-white">
      <motion.div
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 text-center gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {stats.map((s, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="bg-white border border-gray-100 p-6 rounded-lg shadow-sm"
          >
            <h2 className="text-3xl font-bold text-slate-900">
              <AnimatedCounter targetValue={s.value} duration={2} />
            </h2>
            <p className="text-sm text-slate-600 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
