import type { Metadata } from 'next';
import { Mail, MapPin, Phone, Send, Globe2 } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactez Revoltech pour discuter de votre projet de transformation digitale, IA ou solutions cloud.',
  alternates: {
    canonical: 'https://revoltech.fr/contact'
  },
  openGraph: {
    title: 'Contact | Revoltech',
    description: 'Contactez Revoltech pour discuter de votre projet de transformation digitale, IA ou solutions cloud.',
    url: 'https://revoltech.fr/contact',
    type: 'website'
  },
  twitter: {
    title: 'Contact | Revoltech',
    description: 'Contactez Revoltech pour discuter de votre projet de transformation digitale, IA ou solutions cloud.'
  }
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">À votre écoute</p>
            <h1 className="text-4xl font-bold sm:text-5xl">Parlons de votre prochain projet.</h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">Nous sommes prêts à transformer vos idées en produits numériques performants et impactants.</p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <Mail className="text-blue-600" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:hello@revoltech.fr" className="text-sm text-slate-600 dark:text-slate-300">hello@revoltech.fr</a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <Phone className="text-blue-600" />
                <div>
                  <p className="font-semibold">Téléphone</p>
                  <a href="tel:+33123456789" className="text-sm text-slate-600 dark:text-slate-300">+33 1 23 45 67 89</a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <MapPin className="text-blue-600" />
                <div>
                  <p className="font-semibold">Adresse</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Paris, France</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200"><Globe2 /></a>
              <a href="https://x.com/" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200"><Send /></a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl dark:border-slate-700">
          <iframe
            src="https://www.google.com/maps?q=Paris%20France&output=embed"
            className="h-[420px] w-full"
            loading="lazy"
            title="Carte Revoltech"
          />
        </div>
      </section>
    </div>
  );
}
