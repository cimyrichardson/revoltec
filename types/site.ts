export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  category: string;
  details: string[];
  technologies: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface CaseStudy {
  title: string;
  sector: string;
  description: string;
  outcome: string;
  metrics: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}
