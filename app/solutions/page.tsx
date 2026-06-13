import type { Metadata } from 'next';
import SolutionsContent from '@/components/SolutionsContent';

export const metadata: Metadata = {
  title: 'Solutions | Revoltech',
  description: 'Découvrez les solutions Revoltech adaptées aux secteurs FinTech, HealthTech, EdTech et Retail.'
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
