'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { ContactFormValues } from '@/types/site';

const schema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Une adresse email valide est requise'),
  phone: z.string().min(8, 'Le téléphone est requis'),
  company: z.string().optional(),
  message: z.string().min(10, 'Le message doit faire au moins 10 caractères')
});

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue');
      }

      setStatus('success');
      setMessage(data.message);
      reset();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Une erreur est survenue');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Nom complet</label>
          <input {...register('name')} className="w-full rounded-2xl border border-slate-300 bg-transparent px-4 py-3 outline-none ring-0 transition focus:border-blue-500" />
          {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <input type="email" {...register('email')} className="w-full rounded-2xl border border-slate-300 bg-transparent px-4 py-3 outline-none transition focus:border-blue-500" />
          {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Téléphone</label>
          <input {...register('phone')} className="w-full rounded-2xl border border-slate-300 bg-transparent px-4 py-3 outline-none transition focus:border-blue-500" />
          {errors.phone && <p className="mt-2 text-sm text-rose-500">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Entreprise</label>
          <input {...register('company')} className="w-full rounded-2xl border border-slate-300 bg-transparent px-4 py-3 outline-none transition focus:border-blue-500" />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Votre projet</label>
        <textarea {...register('message')} rows={5} className="w-full rounded-2xl border border-slate-300 bg-transparent px-4 py-3 outline-none transition focus:border-blue-500" />
        {errors.message && <p className="mt-2 text-sm text-rose-500">{errors.message.message}</p>}
      </div>

      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? (
          <><Loader2 className="animate-spin" size={18} /> Envoi en cours</>
        ) : status === 'success' ? (
          <><CheckCircle2 size={18} /> Envoyé</>
        ) : (
          <><Send size={18} /> Envoyer</>
        )}
      </motion.button>

      {message ? (
        <p className={`rounded-2xl p-3 text-sm ${status === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
