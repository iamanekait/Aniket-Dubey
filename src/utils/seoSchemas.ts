import {
  CONSULTANT_INFO,
  WHY_WORK_WITH_ANIKET,
  CONTACT_FAQS,
} from '../data';
import { FaqItem } from '../types';

export const BASE_URL = 'https://aniketdubey.com';
export const LOGO_URL = `${BASE_URL}/AD-logo-social.png`;

export const SERVED_AREAS = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'Canada' },
  { '@type': 'Country', name: 'India' },
  { '@type': 'AdministrativeArea', name: 'West Bengal' },
];

const LIVE_CAPABILITIES = [
  {
    name: 'Brand Positioning',
    description:
      'Build a brand that stands out, communicates your value and earns recognition through brand positioning, identity, corporate branding, and creative direction.',
  },
  {
    name: 'Online Presence & Infrastructure',
    description:
      'Create a digital ecosystem with business websites, ecommerce platforms, digital experiences, and business systems that support your objectives.',
  },
  {
    name: 'Customer Acquisition',
    description:
      'Develop strategies that strengthen online visibility, attract qualified audiences, generate enquiries, and create opportunities for customer acquisition.',
  },
  {
    name: 'Business Automation',
    description:
      'Explore AI integration, workflow automation, and intelligent digital solutions that simplify processes, improve efficiency, and reduce operational complexity.',
  },
];

/**
 * Verified Person Schema representing Aniket Dubey.
 * Uses only authentic information from visible site content.
 */
export const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: CONSULTANT_INFO.name,
  alternateName: ['Aniket Dubey Consulting', 'Dubey Conglomerate'],
  jobTitle: 'Founder-First Strategic Business Advisory Partner & Independent IT Contractor',
  description:
    'A strategic business advisory partner with 10+ years of experience helping entrepreneurs, businesses, and creators across Brand Positioning, Online Presence & Infrastructure, Customer Acquisition, and Business Automation.',
  url: BASE_URL,
  image: LOGO_URL,
  telephone: CONSULTANT_INFO.phone,
  email: CONSULTANT_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Road No. 36, Uttarpally, Benachity',
    addressLocality: 'Durgapur',
    addressRegion: 'West Bengal',
    postalCode: '713213',
    addressCountry: 'IN',
  },
  sameAs: [
    CONSULTANT_INFO.linkedin,
    CONSULTANT_INFO.instagram,
  ],
  knowsAbout: [
    'Brand Positioning',
    'Online Presence & Infrastructure',
    'Customer Acquisition',
    'Business Automation',
    'AI Advisory & Integration',
    'Digital Growth Strategy',
    'Strategic Business Consulting',
    'Global Brand Scaling',
  ],
  award:
    'Felicitated by Technext Technosoft Pvt. Ltd. for scaling global brand iWebNext across North America and international markets for over 10 years',
};

/**
 * WebSite Schema for AniketDubey.com
 */
export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'Aniket Dubey',
  alternateName: 'Dubey Conglomerate',
  description:
    'Official website and advisory platform of Aniket Dubey, a founder-first strategic business advisory partner and independent IT contractor.',
  publisher: {
    '@id': `${BASE_URL}/#person`,
  },
  inLanguage: 'en-IN',
};

/**
 * Homepage Schema:
 * Combines WebSite, Person, and ProfilePage in a unified @graph.
 */
export const getHomeSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    WEBSITE_SCHEMA,
    PERSON_SCHEMA,
    {
      '@type': 'ProfilePage',
      '@id': `${BASE_URL}/#profilepage`,
      url: BASE_URL,
      name: 'Aniket Dubey | Strategic Business Advisory & Digital Growth',
      description:
        'Build a recognizable brand, attract qualified customers, and scale with strategy, digital platforms, and AI automation across the US, Canada, and India.',
      isPartOf: {
        '@id': `${BASE_URL}/#website`,
      },
      about: {
        '@id': `${BASE_URL}/#person`,
      },
      mainEntity: {
        '@id': `${BASE_URL}/#person`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${BASE_URL}/#business`,
      name: 'Aniket Dubey - Strategic Business Advisory',
      url: BASE_URL,
      image: LOGO_URL,
      telephone: CONSULTANT_INFO.phone,
      email: CONSULTANT_INFO.email,
      founder: {
        '@id': `${BASE_URL}/#person`,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Road No. 36, Uttarpally, Benachity',
        addressLocality: 'Durgapur',
        addressRegion: 'West Bengal',
        postalCode: '713213',
        addressCountry: 'IN',
      },
      areaServed: SERVED_AREAS,
      serviceType: [
        'Brand Positioning',
        'Online Presence & Infrastructure',
        'Customer Acquisition',
        'Business Automation',
      ],
      priceRange: '$$$',
    },
  ],
});

/**
 * About Page Schema
 */
export const getAboutSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    PERSON_SCHEMA,
    {
      '@type': 'AboutPage',
      '@id': `${BASE_URL}/about#aboutpage`,
      url: `${BASE_URL}/about`,
      name: 'About Aniket Dubey | Business Growth & Digital Advisory',
      description:
        'Meet Aniket Dubey, a strategic partner helping entrepreneurs, founders, and creators build recognizable brands, digital presence, and sustainable growth.',
      isPartOf: {
        '@id': `${BASE_URL}/#website`,
      },
      mainEntity: {
        '@id': `${BASE_URL}/#person`,
      },
      inLanguage: 'en-IN',
    },
  ],
});

/**
 * Capabilities Page Schema (canonical URL: /capabilities)
 */
export const getServicesSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemPage',
      '@id': `${BASE_URL}/capabilities#itempage`,
      url: `${BASE_URL}/capabilities`,
      name: 'Capabilities | Brand, Digital Infrastructure & AI Automation',
      description:
        'Explore four connected capabilities: Brand Positioning, Online Presence & Infrastructure, Customer Acquisition, and Business Automation for scalable growth.',
      isPartOf: {
        '@id': `${BASE_URL}/#website`,
      },
      about: {
        '@id': `${BASE_URL}/#person`,
      },
      mainEntity: {
        '@type': 'Service',
        '@id': `${BASE_URL}/capabilities#service`,
        name: 'Business Growth, Brand Positioning, Digital Infrastructure & AI Automation',
        provider: {
          '@id': `${BASE_URL}/#person`,
        },
        areaServed: SERVED_AREAS,
        serviceType: 'Brand Positioning, Online Presence & Infrastructure, Customer Acquisition & Business Automation',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Core Business Growth Capabilities',
          itemListElement: LIVE_CAPABILITIES.map((capability, index) => ({
            '@type': 'Offer',
            position: index + 1,
            itemOffered: {
              '@type': 'Service',
              name: capability.name,
              description: capability.description,
            },
          })),
        },
      },
      inLanguage: 'en-IN',
    },
  ],
});

/**
 * Recognition Page Schema
 */
export const getRecognitionSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    PERSON_SCHEMA,
    {
      '@type': 'ItemPage',
      '@id': `${BASE_URL}/recognition#itempage`,
      url: `${BASE_URL}/recognition`,
      name: 'Recognition & Felicitation | Aniket Dubey - Technext Technosoft Pvt. Ltd.',
      description:
        'Corporate recognition of Aniket Dubey by Technext Technosoft Pvt. Ltd. for scaling their global brand iWebNext for over 10 years as an Independent IT Contractor & Business Advisory Partner.',
      isPartOf: {
        '@id': `${BASE_URL}/#website`,
      },
      about: {
        '@id': `${BASE_URL}/#person`,
      },
      mainEntity: {
        '@type': 'CreativeWork',
        '@id': `${BASE_URL}/recognition#citation`,
        name: 'Corporate Felicitation & Recognition for Global Brand Scaling',
        headline:
          'Felicitated by Technext Technosoft Pvt. Ltd. for Scaling iWebNext at a Global Level for Over 10 Years',
        description:
          'Felicitated in recognition of over 10 years of exceptional leadership, dedication, and strategic contribution in establishing, expanding, and scaling iWebNext across the North American and global IT landscape.',
        author: {
          '@type': 'Organization',
          name: 'Technext Technosoft Pvt. Ltd.',
        },
        recipient: {
          '@id': `${BASE_URL}/#person`,
        },
      },
      itemListElement: WHY_WORK_WITH_ANIKET.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.title,
        description: item.description,
      })),
      inLanguage: 'en-IN',
    },
  ],
});

/**
 * Generates Schema.org FAQPage structured data from consulting FAQ entries.
 */
export const getContactFAQSchema = (
  faqs: FaqItem[] = CONTACT_FAQS,
  pagePath: string = '/contact'
) => {
  const cleanPath = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
  const pageUrl = cleanPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${cleanPath}`;

  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faqpage`,
    url: pageUrl,
    name: 'Frequently Asked Questions — Business Advisory & Managed IT Consultation',
    description:
      'Answers to common inquiries about scheduling a consultation, advisory scope, remote availability, pricing, and response times with Aniket Dubey.',
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': `${BASE_URL}/#website`,
    },
    about: {
      '@id': `${BASE_URL}/#person`,
    },
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
};

/**
 * Contact Page Schema (includes Person, ContactPage, ProfessionalService, and FAQPage)
 */
export const getContactSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    PERSON_SCHEMA,
    {
      '@type': 'ContactPage',
      '@id': `${BASE_URL}/contact#contactpage`,
      url: `${BASE_URL}/contact`,
      name: 'Contact Aniket Dubey | Business Growth & AI Advisory Enquiry',
      description:
        'Start a conversation about your business goals, brand strategy, digital platforms, or AI automation. Remote advisory for US, Canada, and India.',
      isPartOf: {
        '@id': `${BASE_URL}/#website`,
      },
      mainEntity: {
        '@type': 'ProfessionalService',
        '@id': `${BASE_URL}/#business`,
        name: 'Aniket Dubey - Strategic Business Advisory',
        url: BASE_URL,
        telephone: CONSULTANT_INFO.phone,
        email: CONSULTANT_INFO.email,
        founder: {
          '@id': `${BASE_URL}/#person`,
        },
        areaServed: SERVED_AREAS,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Road No. 36, Uttarpally, Benachity',
          addressLocality: 'Durgapur',
          addressRegion: 'West Bengal',
          postalCode: '713213',
          addressCountry: 'IN',
        },
      },
      inLanguage: 'en-IN',
    },
    getContactFAQSchema(CONTACT_FAQS, '/contact'),
  ],
});

/**
 * Privacy Policy Page Schema
 */
export const getPrivacyPolicySchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    PERSON_SCHEMA,
    {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/privacy-policy#webpage`,
      url: `${BASE_URL}/privacy-policy`,
      name: 'Privacy Policy | Aniket Dubey',
      description:
        'Privacy Policy and regulatory compliance disclosures for aniketdubey.com covering personal information handling, Consent Mode v2, security safeguards, retention, and rights across India, the United States, and Canada.',
      isPartOf: {
        '@id': `${BASE_URL}/#website`,
      },
      about: {
        '@id': `${BASE_URL}/#person`,
      },
      dateModified: '2026-12-13',
      inLanguage: 'en-IN',
    },
  ],
});

