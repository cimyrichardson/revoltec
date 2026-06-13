'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { caseStudies, testimonials } from '@/lib/content';

export default function SolutionsContent() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-24">
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Solutions métiers</p>
            <h1 className="text-4xl font-bold sm:text-5xl">Des solutions conçues pour transformer les secteurs les plus exigeants.</h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">FinTech, HealthTech, EdTech ou Retail : nous adaptons nos produits et stratégies à votre contexte.</p>
          </motion.div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {['FinTech', 'HealthTech', 'EdTech', 'Retail'].map((sector, index) => (
              <motion.div key={sector} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.08 }} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <h3 className="text-xl font-semibold">{sector}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Des expériences digitales sécurisées, scalables et orientées performance.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Études de cas</p>
              <h2 className="text-3xl font-semibold sm:text-4xl">Des résultats visibles dès la première phase.</h2>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <motion.article key={study.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm font-medium text-blue-600">{study.sector}</p>
                <h3 className="mt-3 text-2xl font-semibold">{study.title}</h3>
                <p className="mt-4 text-slate-600 dark:text-slate-300">{study.description}</p>
                <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="font-semibold">Résultat</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{study.outcome}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{study.metrics}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-900 to-blue-950 p-10 text-white shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">Témoignages</p>
              <h2 className="text-3xl font-semibold sm:text-4xl">Ce que nos clients disent de nous.</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setActiveTestimonial((current) => (current - 1 + testimonials.length) % testimonials.length)} className="rounded-full border border-white/20 p-2 transition hover:bg-white/10"><ChevronLeft size={18} /></button>
              <button onClick={() => setActiveTestimonial((current) => (current + 1) % testimonials.length)} className="rounded-full border border-white/20 p-2 transition hover:bg-white/10"><ChevronRight size={18} /></button>
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur">
            <p className="text-xl leading-8 text-slate-100">“{testimonials[activeTestimonial].quote}”</p>
            <div className="mt-8">
              <p className="font-semibold">{testimonials[activeTestimonial].author}</p>
              <p className="text-sm text-slate-300">{testimonials[activeTestimonial].role} · {testimonials[activeTestimonial].company}</p>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            {testimonials.map((_, index) => (
              <button key={index} onClick={() => setActiveTestimonial(index)} className={`h-2.5 rounded-full transition ${activeTestimonial === index ? 'w-8 bg-white' : 'w-2.5 bg-white/40'}`} />
            ))}
          </div>
        </div>
      </section>

      <div className="px-6 py-8 text-center">
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-[1.02]">
          Discuter de votre projet <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
