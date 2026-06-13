'use client';

import { motion } from 'framer-motion';
import { Brain, Cloud, Database, Shield, Smartphone, Sparkles } from 'lucide-react';
import Link from 'next/link';

const services = [
  { icon: Brain, title: 'IA & copilotes', description: 'Automatisez vos processus métiers avec des agents IA fiables et prêts à l’emploi.' },
  { icon: Cloud, title: 'Cloud & architecture', description: 'Migrez vers des infrastructures cloud modernes, sécurisées et maîtrisées.' },
  { icon: Shield, title: 'Cybersécurité', description: 'Renforcez votre posture sécurité et l’exposition de vos systèmes critiques.' },
  { icon: Smartphone, title: 'Applications mobiles', description: 'Créez des produits mobiles fluides, performants et centric UX.' },
  { icon: Database, title: 'Big Data & analytics', description: 'Transformez vos données en décisions stratégiques et actions rapides.' },
  { icon: Sparkles, title: 'Transformation digitale', description: 'Modernisez votre organisation avec des services hybrides et orientés résultat.' }
];

export default function Services() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Nos services</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Des expertises complémentaires pour des projets d’impact.</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">Nous vous accompagnons de la stratégie à la mise en production avec une approche agile, humaine et technologique.</p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className="group rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:border-slate-700 dark:bg-slate-900">
                <div className="mb-5 inline-flex rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-3 text-white shadow-lg">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{service.description}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700">Explorer tous les services</Link>
        </div>
      </div>
    </section>
  );
}