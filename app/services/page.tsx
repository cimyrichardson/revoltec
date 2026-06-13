import type { Metadata } from 'next';
import { ArrowRight, Brain, Cloud, Database, Shield, Smartphone, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { serviceItems } from '@/lib/content';

const iconMap = {
  Sparkles,
  Brain,
  Cloud,
  Shield,
  Smartphone,
  Database
};

export const metadata: Metadata = {
  title: 'Services',
  description: 'Découvrez les services de Revoltech autour de la transformation digitale, de l’IA, du cloud et de la cybersécurité.',
  alternates: {
    canonical: 'https://revoltech.fr/services'
  },
  openGraph: {
    title: 'Services | Revoltech',
    description: 'Découvrez les services de Revoltech autour de la transformation digitale, de l’IA, du cloud et de la cybersécurité.',
    url: 'https://revoltech.fr/services',
    type: 'website'
  },
  twitter: {
    title: 'Services | Revoltech',
    description: 'Découvrez les services de Revoltech autour de la transformation digitale, de l’IA, du cloud et de la cybersécurité.'
  }
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Services premium</p>
            <h1 className="text-4xl font-bold sm:text-5xl">Des solutions technologiques pensées pour chaque étape de votre croissance.</h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">Revoltech accompagne les entreprises dans la conception, l’industrialisation et la sécurisation de leurs outils numériques.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-[1.02]">Planifier un appel <ArrowRight size={18} /></Link>
              <Link href="/solutions" className="rounded-full border border-slate-300 px-6 py-3 font-semibold transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700">Voir nos cas clients</Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-xl dark:border-slate-700 dark:bg-slate-900/80">
            <div className="grid gap-4 sm:grid-cols-2">
              {serviceItems.slice(0, 4).map((service) => {
                const Icon = iconMap[service.icon as keyof typeof iconMap];
                return (
                  <div key={service.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/50">
                    <Icon className="mb-3 h-6 w-6 text-blue-600" />
                    <h3 className="font-semibold">{service.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Offres complètes</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Un accompagnement sur mesure pour chaque enjeu.</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {serviceItems.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              return (
                <article key={service.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-3 text-white">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{service.category}</p>
                      <h3 className="text-2xl font-semibold">{service.title}</h3>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{service.description}</p>
                  <ul className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-blue-500" /> {detail}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-slate-800">{tech}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-slate-50 p-10 dark:border-slate-700 dark:bg-slate-900/60">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Pourquoi nous choisir</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Une équipe transverse, agile et orientée résultat.</h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {['Prise en charge complète du projet', 'Méthodologie agile et transparente', 'Résultats mesurables à court terme'].map((item) => (
              <div key={item} className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">{item}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
