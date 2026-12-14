export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  features: string[];
  tag: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ContactFormData {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category:
    | 'Automated Business Platforms'
    | 'Independent Creator Platforms'
    | 'Independent Private Persona'
    | 'Merchandise & Online Stores';
  clientType: string;
  context: string;
  challenge: string;
  painPoints: string[];
  opportunity: string;
  solution: string;
  outcomeSummary: string;
  closingStatement?: string;
  keyOutcomes: string[];
  toolsAndFrameworks: string[];
  tag: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

