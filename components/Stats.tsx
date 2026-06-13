'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { label: 'Projets réalisés', value: 120, suffix: '+' },
  { label: 'Clients satisfaits', value: 95, suffix: '%' },
  { label: 'Experts', value: 24, suffix: '' },
  { label: 'Années d’expérience', value: 10, suffix: '+' }
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (!isInView) return;

    const duration = 1400;
    const stepTime = 20;

    const intervals = stats.map((stat, index) => {
      const steps = Math.ceil(duration / stepTime);
      let currentStep = 0;

      return setInterval(() => {
        currentStep += 1;
        setCounts((prev) => {
          const next = [...prev];
          next[index] = Math.min(Math.round((stat.value / steps) * currentStep), stat.value);
          return next;
        });

        if (currentStep >= steps) clearInterval(intervals[index]);
      }, stepTime);
    });

    return () => intervals.forEach(clearInterval);
  }, [isInView]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-violet-950 px-6 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.3),_transparent_40%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">Impact mesurable</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Des résultats concrets, conçus pour la croissance.</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur"
            >
              <p className="text-4xl font-bold sm:text-5xl">
                {counts[index]}
                {stat.suffix}
              </p>
              <p className="mt-3 text-sm text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
