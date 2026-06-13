'use client';

import Link from 'next/link';
import { ArrowRight, Globe2, Mail, Send } from 'lucide-react';

const quickLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'À propos', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 px-6 py-16 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.7fr_0.7fr]">
        <div>
          <p className="text-2xl font-semibold">Revoltech</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">Nous aidons les entreprises à transformer leurs ambitions en produits numériques performants, sécurisés et scalables.</p>
          <div className="mt-6 flex gap-3">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200"><Globe2 size={18} /></a>
            <a href="https://x.com/" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200"><Send size={18} /></a>
            <a href="mailto:hello@revoltech.fr" className="rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200"><Mail size={18} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Liens rapides</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {quickLinks.map((link) => (
              <li key={link.href}><Link href={link.href} className="transition hover:text-blue-600">{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Newsletter</h3>
          <div className="mt-4 flex rounded-full border border-slate-300 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <input className="w-full bg-transparent px-3 text-sm outline-none" placeholder="Votre email" />
            <button className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 p-2 text-white"><Send size={16} /></button>
          </div>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Recevez nos dernières idées et updates.</p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Revoltech. Tous droits réservés.</p>
        <Link href="/contact" className="inline-flex items-center gap-2 font-medium text-blue-600 dark:text-blue-400">Prendre rendez-vous <ArrowRight size={16} /></Link>
      </div>
    </footer>
  );
}
