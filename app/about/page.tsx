import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, Globe2 } from 'lucide-react';
import Link from 'next/link';
import { teamMembers } from '@/lib/content';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Découvrez l’histoire, la mission et l’équipe fondatrice de Revoltech.',
  alternates: {
    canonical: 'https://revoltech.fr/about'
  },
  openGraph: {
    title: 'À propos | Revoltech',
    description: 'Découvrez l’histoire, la mission et l’équipe fondatrice de Revoltech.',
    url: 'https://revoltech.fr/about',
    type: 'website'
  },
  twitter: {
    title: 'À propos | Revoltech',
    description: 'Découvrez l’histoire, la mission et l’équipe fondatrice de Revoltech.'
  }
};

const timeline = [
  { year: '2016', title: 'Création de Revoltech', detail: 'Naissance d’un studio de conseil et de développement orienté transformation digitale.' },
  // { year: '2020', title: 'Expansion IA', detail: 'Déploiement de premiers copilotes et solutions d’automatisation pour PME et ETI.' },
  // { year: '2023', title: 'Scale-up cloud', detail: 'Industrialisation d’infrastructures cloud et sécurisation autour de l’IA.' },
  // { year: '2026', title: 'Nouvelle ère', detail: 'Accompagnement des entreprises dans leurs programmes de croissance intelligente.' }
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Notre histoire</p>
            <h1 className="text-4xl font-bold sm:text-5xl">Nous croyons que la technologie doit simplifier, accélérer et inspirer.</h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">Revoltech est née de la conviction que les entreprises ont besoin d’un partenaire capable de combiner stratégie, produit, technologie et exécution.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-[1.02]">Rejoindre le mouvement <ArrowRight size={18} /></Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <div className="grid gap-6 sm:grid-cols-2">
              {['Mission', 'Valeurs', 'Agilité', 'Impact'].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/70">
                  <h3 className="font-semibold">{item}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Nous plaçons l’innovation au service d’un impact concret, durable et humain.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">L’équipe fondatrice</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Des profils complémentaires au service de votre transformation.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {teamMembers.map((member) => (
              <article key={member.name} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <Image src={member.image} alt={member.name} width={600} height={600} className="h-64 w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{member.name}</h3>
                      <p className="text-sm text-blue-600 dark:text-blue-400">{member.role}</p>
                    </div>
                    <a href={member.linkedin} target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-2 dark:bg-slate-800"><Globe2 size={18} /></a>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-slate-50 p-10 dark:border-slate-700 dark:bg-slate-900/60">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Timeline</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Des jalons marquants au service de l’innovation.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {timeline.map((item) => (
              <div key={item.year} className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
                <p className="text-sm font-semibold text-blue-600">{item.year}</p>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
