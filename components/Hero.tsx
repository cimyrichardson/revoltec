'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.35),_transparent_35%),linear-gradient(135deg,_#0f172a_0%,_#111827_35%,_#1f2937_100%)] px-6 py-28 text-white">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>
      <div className="absolute left-10 top-24 h-40 w-40 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="absolute bottom-16 right-10 h-56 w-56 rounded-full bg-violet-500/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          {/* <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Innovation & Excellence
          </div> */}
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Révolutionnez votre <span className="text-gradient">transformation digitale</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
            Revoltech conçoit des solutions technologiques sur mesure pour accélérer votre croissance grâce à l’IA, le cloud, la cybersécurité et l’expérience utilisateur.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-4 font-semibold text-white shadow-2xl transition hover:scale-[1.02]">
              Commencer maintenant <ArrowRight size={18} />
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20">Découvrir nos services</Link>
          </div>
        </motion.div>
      </div>

      {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/70">
          <div className="mt-2 h-3 w-1 rounded-full bg-white" />
        </div>
      </div> */}
    </section>
  );
}