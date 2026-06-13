'use client';

import { motion } from 'framer-motion';

const technologies = [
  { name: 'React', description: 'Interfaces performantes et modernes' },
  { name: 'Next.js', description: 'Applications full-stack scalables' },
  { name: 'Python', description: 'Automatisations et pipelines IA' },
  { name: 'AWS', description: 'Infrastructure cloud robuste' },
  { name: 'TensorFlow', description: 'Modèles de machine learning' },
  { name: 'Figma', description: 'Design systems et UX' }
];

export default function Technologies() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Technologies</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Des stacks modernes pour des résultats durables.</h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, index) => (
            <motion.div key={tech.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.08 }} whileHover={{ scale: 1.03, rotate: -1 }} className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-violet-600/10 opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <p className="text-lg font-semibold">{tech.name}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{tech.description}</p>
                <div className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">Stack premium</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
