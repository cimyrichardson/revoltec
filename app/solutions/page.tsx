import type { Metadata } from 'next';
import SolutionsContent from '@/components/SolutionsContent';

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Découvrez les solutions Revoltech adaptées aux secteurs FinTech, HealthTech, EdTech et Retail.',
  alternates: {
    canonical: 'https://revoltech.fr/solutions'
  },
  openGraph: {
    title: 'Solutions | Revoltech',
    description: 'Découvrez les solutions Revoltech adaptées aux secteurs FinTech, HealthTech, EdTech et Retail.',
    url: 'https://revoltech.fr/solutions',
    type: 'website'
  },
  twitter: {
    title: 'Solutions | Revoltech',
    description: 'Découvrez les solutions Revoltech adaptées aux secteurs FinTech, HealthTech, EdTech et Retail.'
  }
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
