'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h2 className="text-3xl font-semibold">Impossible d’afficher cette section</h2>
      <button onClick={() => reset()} className="mt-6 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white">Réessayer</button>
    </div>
  );
}
