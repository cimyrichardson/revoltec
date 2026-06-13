import type { CaseStudy, ServiceItem, TeamMember, Testimonial } from '@/types/site';

export const serviceItems: ServiceItem[] = [
  {
    title: 'Transformation digitale',
    description: 'Modernisation des processus, automatisation et alignement de la stratégie technologique.',
    icon: 'Sparkles',
    category: 'Stratégie',
    details: [
      'Audit et cartographie des processus',
      'Roadmap de transformation digitale',
      'Accompagnement opérationnel sur 6 à 12 mois'
    ],
    technologies: ['Next.js', 'Node.js', 'Power Platform']
  },
  {
    title: 'Intelligence artificielle',
    description: 'Conception d’agent IA, copilotes et automatisations intelligentes.',
    icon: 'Brain',
    category: 'IA',
    details: [
      'Développement d’assistants métier',
      'Analyse prédictive et copilotes',
      'Intégration dans vos outils existants'
    ],
    technologies: ['Python', 'TensorFlow', 'OpenAI']
  },
  {
    title: 'Architecture cloud',
    description: 'Migration et industrialisation sur AWS, Azure ou GCP.',
    icon: 'Cloud',
    category: 'Cloud',
    details: [
      'Modernisation d’infrastructures',
      'Sécurisation et haute disponibilité',
      'Observabilité et réduction des coûts'
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes']
  },
  {
    title: 'Cybersécurité',
    description: 'Protection proactive des systèmes d’information et conformité.',
    icon: 'Shield',
    category: 'Sécurité',
    details: [
      'Audit de sécurité',
      'Réponse aux incidents',
      'Mesures de conformité et gouvernance'
    ],
    technologies: ['Zero Trust', 'SIEM', 'IAM']
  },
  {
    title: 'Applications mobiles',
    description: 'Applications natives et cross-platform centrées utilisateur.',
    icon: 'Smartphone',
    category: 'Produit',
    details: [
      'Design UX/UI sur mesure',
      'Développement mobile rapide',
      'Mise à jour continue et analytics'
    ],
    technologies: ['React Native', 'Flutter', 'Supabase']
  },
  {
    title: 'Big Data & analytics',
    description: 'Valorisation de vos données pour piloter votre croissance.',
    icon: 'Database',
    category: 'Data',
    details: [
      'Pipelines de données',
      'Dashboards décisionnels',
      'Machine learning appliqué'
    ],
    technologies: ['Spark', 'Snowflake', 'Looker']
  }
];

export const caseStudies: CaseStudy[] = [
  {
    title: 'Modernisation de la relation client',
    sector: 'FinTech',
    description: 'Refonte d’un portail client et mise en place d’un copilote IA pour réduire le temps de traitement.',
    outcome: 'Réduction de 40 % du temps de résolution',
    metrics: '3x plus de satisfaction client'
  },
  {
    title: 'Plateforme de santé connectée',
    sector: 'HealthTech',
    description: 'Développement d’une solution territoriale avec connectivité mobile et tableaux de bord temps réel.',
    outcome: 'Mise en production en 12 semaines',
    metrics: '98 % de disponibilité'
  },
  {
    title: 'Expérience omnicanale retail',
    sector: 'Retail',
    description: 'Unification des données clients et automatisation d’actions marketing ciblées.',
    outcome: 'Croissance de 28 % du panier moyen',
    metrics: '+35 % de rétention'
  }
];

export const testimonials: Testimonial[] = [
  {
    quote: 'Revoltech a transformé notre approche digitale en quelques semaines seulement. Leur équipe est à la fois stratégique et opérationnelle.',
    author: 'Mina Chen',
    role: 'Directrice Innovation',
    company: 'Northstar Labs'
  },
  {
    quote: 'Leur capacité à combiner IA, product et cloud nous a permis d’accélérer notre roadmap sans compromettre la qualité.',
    author: 'Julien Moreau',
    role: 'CTO',
    company: 'Astra Santé'
  },
  {
    quote: 'Nous avons livré une expérience client premium grâce à un partenariat très réactif et transparent.',
    author: 'Leila Bensaid',
    role: 'COO',
    company: 'Vela Retail'
  }
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Amine Belkhir',
    role: 'CEO & Fondateur',
    bio: 'Architecte du digital avec une forte expérience en transformation et innovation.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    name: 'Nadia El Hadj',
    role: 'CTO',
    bio: 'Spécialiste cloud et systèmes distribués, passionnée par l’industrialisation.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    name: 'Rayan Kessler',
    role: 'Head of AI',
    bio: 'Expert en IA générative et automatisation de workflows métier.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80',
    linkedin: 'https://www.linkedin.com/'
  }
];
