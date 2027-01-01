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

