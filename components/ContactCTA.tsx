'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ContactCTA() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-blue-600 via-violet-600 to-pink-500 p-10 text-white shadow-2xl dark:border-slate-700">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Prêt à accélérer ?</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Laissez-nous transformer votre vision en une expérience digitale mémorable.</h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-900 shadow-lg transition hover:scale-[1.02]"
          >
            Planifier un appel
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
