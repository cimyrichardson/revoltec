'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center dark:bg-slate-950">
      <h2 className="text-3xl font-semibold">Une erreur est survenue</h2>
      <p className="mt-4 max-w-md text-slate-600 dark:text-slate-300">Merci de réessayer. Si le problème persiste, contactez-nous directement.</p>
      <button onClick={() => reset()} className="mt-6 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white">Réessayer</button>
    </div>
  );
}
