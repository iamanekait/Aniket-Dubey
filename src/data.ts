import { ServiceItem, ApproachStep, PortfolioProject, FaqItem } from './types';

export const CONSULTANT_INFO = {
  name: "Aniket Dubey",
  title: "Founder-First Strategic Business Advisory Partner",
  roleTagline: "A founder-first strategic business advisory partner",
  shortTitle: "Business Advisory Partner",
  experience: "10+ Years",
  address: "Road No. 36, Uttarpally, Benachity, Durgapur, West Bengal, India",
  phone: "+91 9932979875",
  formattedPhone: "+91 99329 79875",
  email: "email@aniketdubey.com",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Road+No.+36,+Uttarpally,+Benachity,+Durgapur,+West+Bengal,+India",
  locationName: "Benachity, Durgapur, West Bengal",
  bookingUrl: "https://scheduler.zoom.us/aniketdubey/consultation",
  bioHeadline: "A founder-first strategic business advisory partner guiding entrepreneurs and scaling enterprises.",
  bioSummary: "Aniket Dubey is a founder-first strategic business advisory partner with over a decade of hands-on experience. He works directly alongside entrepreneurs and founders to eliminate operational friction, build trust-driven content marketing engines, and deploy resilient managed IT infrastructure.",
  linkedin: "https://www.linkedin.com/in/aniketdubey1996/?isSelfProfile=true",
  instagram: "https://www.instagram.com/iamaniketdubey",
  socialLinks: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/aniketdubey1996/?isSelfProfile=true",
      handle: "aniketdubey1996",
      label: "Connect on LinkedIn",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/iamaniketdubey",
      handle: "@iamaniketdubey",
      label: "Follow on Instagram",
    },
  ],
};

export const FOUNDER_FIRST_ADVANTAGES = [
  {
    icon: "ShieldCheck",
    title: "Founder Bandwidth Protection",
    tagline: "Exit the Firefighting Trap",
    description: "Founders get trapped in day-to-day tactical crises. I re-architect operational workflows and managerial accountability so you can focus on high-leverage growth and vision.",
  },
  {
    icon: "Compass",
    title: "Radical Commercial Candor",
    tagline: "An Objective Co-Pilot, Not a 'Yes-Man'",
    description: "You don't need corporate platitudes or 100-page academic decks. You need an unvarnished audit of where revenue is leaking, which tools are bloat, and how to scale sustainably.",
  },
  {
    icon: "Layers",
    title: "Unified Business & IT Synergy",
    tagline: "Strategy Meets Technical Backbone",
    description: "Most consultants understand business or IT, rarely both. I bridge commercial growth with content positioning and resilient, secure managed IT infrastructure.",
  },
  {
    icon: "Target",
    title: "Durable Founder Independence",
    tagline: "Capability Built Within Your Firm",
    description: "My success is defined by leaving your business self-sustaining and disciplined — not by engineering open-ended, dependency-driven consulting retainers.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "automated-business-platforms",
    title: "Automated Business Platforms",
    subtitle: "Build, Optimize & Scale Without Technical Complexity",
    description:
      "I help businesses build, optimize and scale their business platforms so that they don't have to worry about technical complexities holding them back from running and scaling their business.",
    tag: "BUILD.",
    features: [
      "Business platform architecture & build",
      "Performance & workflow optimization",
      "Scalable technical infrastructure",
      "Hands-off technical complexity management"
    ],
    benefits: [
      "Build, optimize, and scale business platforms without technical bottlenecks slowing you down",
      "Eliminate operational friction between your team and underlying software systems",
      "Focus on running and growing your business while technical complexity is handled cleanly",
      "Future-proof platform architecture aligned with long-term commercial growth"
    ]
  },
  {
    id: "independent-creator-platforms",
    title: "Independent Creator Platforms",
    subtitle: "Stop Building on Rented Algorithms",
    description:
      "Stop building on rented algorithms. With social media being unpredictable these days, from account suspensions and fake profiles to AI-generated accounts and rising platform fees, it's becoming important for creators to have a space of their own outside social media. I help creators turn their personal brand into a business they actually own and grow, without having to rely entirely on social media or its changing policies.",
    tag: "OWN.",
    features: [
      "Owned digital spaces outside social media",
      "Protection from algorithm & policy shifts",
      "Direct audience & brand ownership",
      "Personal brand-to-business architecture"
    ],
    benefits: [
      "Stop relying entirely on unpredictable social algorithms, changing policies, or rising platform fees",
      "Protect your presence against account suspensions, fake profiles, and AI-generated noise",
      "Own a dedicated space outside social media where you directly nurture your audience",
      "Turn your personal brand into a real, independent business you own and grow"
    ]
  },
  {
    id: "independent-private-persona",
    title: "Independent Private Persona",
    subtitle: "Build Your Influence Without Revealing Your Identity",
    description:
      "Build your influence without revealing your identity. Independent Private Persona empowers women to build independent digital creator businesses through custom-developed AI personas. From creating a unique virtual identity and establishing social media presence to producing AI-powered content and developing monetisation opportunities, we provide the tools, strategy and support to help women become independent digital creators. You remain in control of your persona, creative direction, content and business decisions. Your real-world identity doesn't have to become your public identity. Your persona. Your business. Your rules.",
    tag: "CREATE.",
    features: [
      "Custom-developed AI persona creation",
      "Virtual identity & social presence setup",
      "AI-powered content production workflows",
      "Monetisation strategy & creator autonomy"
    ],
    benefits: [
      "Empower women to build independent digital creator businesses while protecting real-world privacy",
      "Complete end-to-end tools, strategy, and support from virtual identity to monetisation",
      "Retain full control of your persona, creative direction, content, and business decisions",
      "Your persona, your business, your rules — without making your private identity public"
    ]
  },
  {
    id: "merchandise-online-stores",
    title: "Merchandise & Online Stores",
    subtitle: "Helping Creators, Influencers, Entrepreneurs & Established Businesses",
    description:
      "Helping creators, influencers, entrepreneurs and established businesses. A strong brand can extend beyond its digital presence. It can become a collection of products, merchandise and experiences that people connect with. We help individuals and businesses transform brand identities, creative concepts and intellectual property into commercially viable product opportunities.",
    tag: "SELL.",
    features: [
      "Brand-to-product & IP commercialization",
      "Custom online store development",
      "Curated merchandise & product collections",
      "Scalable e-commerce conversion systems"
    ],
    benefits: [
      "Extend your brand beyond digital content into tangible products, merchandise, and experiences",
      "Transform brand identities, creative concepts, and IP into commercially viable product lines",
      "Tailored storefronts built for creators, influencers, entrepreneurs, and established businesses",
      "Create lasting audience connection and diversified revenue outside ad-driven platforms"
    ]
  }
];

export const WHY_ANIKET_CONTENT = {
  headline: "Choosing the Right Technology & Business Advisory Partner",
  subheadline: "Turning Business Challenges Into Opportunities for Sustainable Growth",
  paragraphs: [
    "Choosing the right technology and business advisory partner can make all the difference in turning business challenges into opportunities for growth. With over 10 years of professional experience working with iWebNext, the North American brand of Technext Technosoft Pvt. Ltd., Aniket Dubey brings a wealth of industry experience, technical understanding, and business-oriented thinking to every engagement. As an independent IT contractor and Business Advisory Partner, he combines technology expertise with a practical understanding of business needs to help organizations identify opportunities, overcome challenges, and build strategies aligned with their long-term objectives.",
    "Aniket believes that technology should do more than support day-to-day operations; it should create meaningful business value, improve efficiency, and open doors to new possibilities. His approach focuses on understanding each client's unique goals, evaluating their requirements, and identifying practical, scalable solutions that align with their business priorities. By bridging the gap between technical capabilities and strategic decision-making, he helps businesses make more informed choices, optimize their processes, and navigate an increasingly technology-driven marketplace with greater confidence.",
    "What sets Aniket apart is his commitment to building relationships based on trust, transparency, and collaboration. He understands that every business has its own challenges, ambitions, and constraints, which is why he values a personalized approach rather than a one-size-fits-all solution.",
    "With a strong foundation built through more than a decade of professional experience, Aniket is committed to helping businesses connect their vision with the right technology and strategic direction. His goal is to serve not just as an independent IT contractor or business advisor, but as a trusted partner who understands the bigger picture, recognizes the importance of sustainable growth, and works collaboratively toward meaningful progress. For businesses seeking a reliable, forward-thinking partner to help them make smarter technology decisions and pursue their next stage of growth, Aniket Dubey offers a blend of experience, personalized attention, and a results-oriented mindset."
  ],
  keyQuotes: [
    "Technology should do more than support day-to-day operations; it should create meaningful business value, improve efficiency, and open doors to new possibilities.",
    "Bridging the gap between technical capabilities and strategic decision-making to help businesses make more informed choices.",
    "A personalized approach rather than a one-size-fits-all solution, anchored in trust, transparency, and collaborative progress."
  ],
  credentials: [
    { label: "Track Record", value: "10+ Years", detail: "With iWebNext (North American brand of Technext Technosoft Pvt. Ltd.)" },
    { label: "Role", value: "Independent IT Contractor", detail: "& Business Advisory Partner" },
    { label: "Core Focus", value: "Value-Driven Tech", detail: "Connecting vision with technology and strategic growth" },
    { label: "Partnership Model", value: "Personalized & Trust-Based", detail: "Direct collaboration, clear communication & real outcomes" }
  ]
};

export const RECOGNITION_CONTENT = {
  headline: "Recognition & Global Brand Milestone",
  subheadline: "Felicitated by Technext Technosoft Pvt. Ltd. for Scaling iWebNext at a Global Level for Over 10 Years",
  ceremony: {
    organization: "Technext Technosoft Pvt. Ltd.",
    brand: "iWebNext (North American Brand)",
    citation: "Felicitated in recognition of over 10 years of exceptional leadership, dedication, and strategic contribution in establishing, expanding, and scaling iWebNext across the North American and global IT landscape.",
    years: "10+ Years",
    impact: "Global Brand Scaling & Strategic Advisory"
  },
  paragraphs: WHY_ANIKET_CONTENT.paragraphs,
  keyQuotes: WHY_ANIKET_CONTENT.keyQuotes,
  credentials: [
    { label: "Felicitation", value: "Technext Technosoft", detail: "Formal corporate recognition for brand scaling" },
    { label: "Global Brand", value: "iWebNext", detail: "Scaled brand footprint across North America & international markets" },
    { label: "Track Record", value: "10+ Years", detail: "Continuous leadership and technical excellence" },
    { label: "Advisory Model", value: "Direct Principal", detail: "Independent IT Contractor & Business Advisory Partner" }
  ]
};

export const WHY_WORK_WITH_ANIKET = [
  {
    title: "10+ Years Experience with iWebNext",
    subtitle: "Technext Technosoft North American Brand",
    description: "Brings over a decade of hands-on professional industry experience with iWebNext, delivering deep technical mastery and seasoned business thinking to every engagement."
  },
  {
    title: "Dual IT Contractor & Business Advisory Partner",
    subtitle: "Technology Depth Meets Commercial Acumen",
    description: "Combines technical execution capabilities with practical understanding of business realities to pinpoint opportunities, solve operational friction, and execute long-term goals."
  },
  {
    title: "Technology That Drives Meaningful Value",
    subtitle: "Beyond Routine Day-to-Day Support",
    description: "Believes technology should do far more than support basic operations: it must generate measurable business value, elevate team efficiency, and unlock new market growth."
  },
  {
    title: "Bridging Technical & Strategic Decision-Making",
    subtitle: "Informed Choices in a Tech-Driven World",
    description: "Translates complex technical architectures into strategic executive choices, optimizing processes and empowering founders to navigate digital transformation with confidence."
  },
  {
    title: "Trust, Transparency & Collaboration",
    subtitle: "No One-Size-Fits-All Formulas",
    description: "Every organization has unique constraints and ambitions. Aniket builds relationships grounded in radical transparency, clear communication, and tailored advisory."
  },
  {
    title: "A Trusted Partner for Sustainable Growth",
    subtitle: "Results-Oriented & Vision-Aligned",
    description: "Understands the bigger picture. Helps businesses connect their long-term vision with the right technology and strategic roadmap for durable, compounding progress."
  }
];

export const CONSULTING_APPROACH: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "Deep discovery into founder vision, operational bottlenecks, revenue drivers, and current market realities.",
    deliverables: [
      "In-depth founder & executive discovery sessions",
      "Assessment of existing market positioning and customer touchpoints",
      "Audit of operational bottlenecks and technology infrastructure"
    ]
  },
  {
    number: "02",
    title: "Analyze",
    description: "Diagnose friction points, root-cause inefficiencies, and high-impact commercial opportunities.",
    deliverables: [
      "Gap analysis between current performance and target scale",
      "Identification of under-leveraged market or digital opportunities",
      "Risk assessment and resource readiness evaluation"
    ]
  },
  {
    number: "03",
    title: "Strategize",
    description: "Formulate a custom founder-first execution roadmap tailored to your specific commercial objectives.",
    deliverables: [
      "Customized growth blueprint with prioritized milestones",
      "Integrated content marketing & lead generation framework",
      "Tailored technology management and infrastructure roadmap"
    ]
  },
  {
    number: "04",
    title: "Scale",
    description: "Provide hands-on implementation governance and continuous improvement as the business expands.",
    deliverables: [
      "Hands-on execution guidance and phased milestone reviews",
      "Proactive IT support and workflow optimization",
      "Ongoing strategic refinement to adapt to evolving market demands"
    ]
  }
];

export const PERSONAL_MANIFESTO = [
  {
    principle: "Founder-First Strategic Partnership",
    tagline: "Shoulder-to-Shoulder With the Founder",
    description: "I act as an objective strategic co-pilot for founders. Whether tackling cash-flow bottlenecks, commercial positioning, or technology debt, my advice is direct, empathetic, and uncompromised by corporate politics."
  },
  {
    principle: "Direct Principal Engagement",
    tagline: "You Work Directly With Me",
    description: "When you engage my services, you work directly with Aniket Dubey. No junior delegates, no account managers, and no handoffs. Every strategic review and execution blueprint is personally authored."
  },
  {
    principle: "Execution Over Theory",
    tagline: "Actionable Blueprints, Not Fluff",
    description: "I don't deliver 100-page academic slides that collect dust. Every engagement produces clear, pragmatic action items, operational processes, and technology setups your team can implement immediately."
  },
  {
    principle: "Unified Business & IT Synergy",
    tagline: "Technology Built for Commercial Growth",
    description: "Strategy without technical capability creates bottlenecks, and IT without business direction is just overhead. I align your commercial goals with robust technology and high-converting content marketing."
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "automated-business-platforms",
    number: "01",
    title: "Automated Business Platforms",
    subtitle: "Building a business that doesn't depend on manual processes.",
    category: "Automated Business Platforms",
    clientType: "Scaling Businesses & Operations Teams",
    tag: "01 • BUILD.",
    context:
      "Imagine having a connected business ecosystem where essential operations, customer interactions and workflows work together seamlessly.",
    challenge:
      "A growing business often reaches a point where managing operations becomes as challenging as growing the business itself. Disconnected tools, repetitive tasks, manual coordination and inefficient workflows consume valuable time and resources.\n\nBusiness owners find themselves spending more time managing operations than focusing on customers, strategy and growth.",
    painPoints: [
      "Dependence on manual processes and repetitive tasks.",
      "Multiple disconnected tools managing different business functions.",
      "Inefficient customer enquiry and follow-up management.",
      "Lack of visibility into business operations.",
      "Operational complexity increasing with business growth."
    ],
    opportunity:
      "Imagine having a connected business ecosystem where essential operations, customer interactions and workflows work together seamlessly.",
    solution:
      "We help businesses build integrated and automated digital platforms that simplify operations and reduce technical complexities. From streamlining workflows and connecting business systems to automating repetitive processes, we create solutions aligned with the way each business operates.",
    outcomeSummary:
      "A more organised, efficient and scalable business with less operational friction and more time to focus on growth.",
    keyOutcomes: [
      "Connected business ecosystem unifying operations, customer interactions, and workflows",
      "Eliminated manual repetition and disconnected tool sprawl across teams",
      "A more organised, efficient, and scalable business with less operational friction"
    ],
    toolsAndFrameworks: [
      "Workflow Automation",
      "Connected Business Systems",
      "Enquiry & Follow-Up Pipelines",
      "Operational Visibility"
    ]
  },
  {
    id: "independent-creator-platforms",
    number: "02",
    title: "Independent Creator Platforms",
    subtitle: "Turn your personal brand into a business you actually own.",
    category: "Independent Creator Platforms",
    clientType: "Digital Creators & Personal Brands",
    tag: "02 • OWN.",
    context:
      "Build a digital presence that belongs to you, where your audience can connect directly with your brand and your content can create value beyond social media.",
    challenge:
      "Creators spend years building their audience, reputation and influence on social media platforms they don't own or control.\n\nChanging algorithms, account suspensions, declining reach, increasing platform fees and unpredictable policies can put their entire digital presence at risk. Despite having a loyal following, many creators lack an independent platform to manage their audience, content and business opportunities.",
    painPoints: [
      "Complete dependence on third-party social media platforms.",
      "Limited control over audience relationships.",
      "Risk of losing reach or access due to changing platform policies.",
      "Restricted monetisation opportunities.",
      "No independent digital ecosystem for their personal brand and intellectual property."
    ],
    opportunity:
      "Build a digital presence that belongs to you, where your audience can connect directly with your brand and your content can create value beyond social media.",
    solution:
      "We help creators establish independent digital business platforms around their personal brands, content and intellectual property. From building an owned digital presence and audience engagement channels to developing content ecosystems and monetisation opportunities, we help creators move beyond platform dependency.",
    outcomeSummary:
      "An independent creator business with greater ownership, control and flexibility to build long-term value beyond social media.",
    keyOutcomes: [
      "Direct audience connection and ownership outside third-party social algorithms",
      "Protected personal brand, content ecosystem, and intellectual property",
      "Greater ownership, control, and flexibility for long-term monetisation"
    ],
    toolsAndFrameworks: [
      "Owned Creator Platform",
      "Direct Audience Channels",
      "Content Ecosystem",
      "Independent Monetisation"
    ]
  },
  {
    id: "independent-private-persona",
    number: "03",
    title: "Independent Private Persona",
    subtitle: "Build your influence without revealing your identity.",
    category: "Independent Private Persona",
    clientType: "Women Digital Creators & Privacy-First Brands",
    tag: "03 • CREATE.",
    context:
      "What if you could build a digital creator identity, establish an audience and develop a business without having to become the face of your brand?",
    challenge:
      "Many women have the creativity, knowledge and ambition to become digital creators but hesitate to step into the public spotlight.\n\nPrivacy concerns, personal safety, social expectations and the pressure of maintaining a public identity can become barriers to building a creator business. They want to participate in the digital economy without making their real-world identity their public identity.",
    painPoints: [
      "Reluctance to reveal their real identity online.",
      "Privacy and personal safety concerns.",
      "Lack of technical expertise to develop AI personas.",
      "Difficulty creating consistent digital content.",
      "Uncertainty about building an audience and monetising a digital identity."
    ],
    opportunity:
      "What if you could build a digital creator identity, establish an audience and develop a business without having to become the face of your brand?",
    solution:
      "Through Independent Private Persona, we empower women to build independent digital creator businesses using custom-developed AI personas.\n\nFrom conceptualising unique virtual identities and developing their personalities to creating AI-powered content, establishing social media presence and exploring monetisation opportunities, we provide the tools, strategy and support to build a creator business.\n\nYou remain in control of your persona, creative direction, content and business decisions. Your real-world identity doesn't have to become your public identity.",
    outcomeSummary:
      "An opportunity to build and operate an independent digital creator business with privacy, creative freedom and control over your virtual identity.",
    closingStatement: "Your persona. Your business. Your rules.",
    keyOutcomes: [
      "Custom-developed AI persona and virtual identity without exposing real-world identity",
      "AI-powered content production, social media presence, and monetisation strategy",
      "Complete creative freedom and ownership — Your persona. Your business. Your rules."
    ],
    toolsAndFrameworks: [
      "Custom AI Personas",
      "Virtual Identity Design",
      "AI-Powered Content",
      "Privacy-First Monetisation"
    ]
  },
  {
    id: "merchandise-online-stores",
    number: "04",
    title: "Merchandise & Online Stores",
    subtitle: "Turn your brand identity into products people can own.",
    category: "Merchandise & Online Stores",
    clientType: "Creators, Influencers, Entrepreneurs & Established Businesses",
    tag: "04 • SELL.",
    context:
      "Extend your brand beyond its digital presence and create products, merchandise and experiences that customers can connect with and purchase.",
    challenge:
      "A strong brand can build recognition, influence communities and create meaningful connections. However, many creators, entrepreneurs and businesses struggle to translate that brand value into commercially viable products.\n\nCreators have an audience but no merchandise strategy. Entrepreneurs have product ideas but lack the infrastructure to sell them. Established businesses want to expand their product offerings but need a cohesive approach to product development and online retail.",
    painPoints: [
      "Brand recognition not translating into additional revenue opportunities.",
      "Creators struggling to commercialise their influence.",
      "Difficulty identifying and developing viable product ideas.",
      "Lack of a cohesive merchandise and product strategy.",
      "No independent online channel for selling branded products."
    ],
    opportunity:
      "Extend your brand beyond its digital presence and create products, merchandise and experiences that customers can connect with and purchase.",
    solution:
      "We help creators, influencers, entrepreneurs and established businesses transform their brand identities, creative concepts and intellectual property into commercially viable product opportunities.\n\nFrom product conceptualisation and merchandise strategy to brand-led product development and online retail platforms, we help establish the foundation for selling products directly to customers.",
    outcomeSummary:
      "A brand that extends beyond visibility and influence into tangible products, new revenue opportunities and stronger customer relationships.",
    closingStatement: "Turn your brand into something people can own.",
    keyOutcomes: [
      "Brand identities, creative concepts, and IP transformed into viable product opportunities",
      "Cohesive merchandise strategy and brand-led product development",
      "Independent online retail storefronts for direct-to-customer sales"
    ],
    toolsAndFrameworks: [
      "Merchandise Strategy",
      "Brand-Led Product Development",
      "IP Commercialisation",
      "Direct-to-Customer Online Stores"
    ]
  }
];

export const TARGET_AUDIENCE_PILLARS = [
  {
    title: "Bootstrapped & Scaling Founders",
    description: "Seeking an experienced strategic co-pilot to navigate operational bottlenecks, clarify capital allocation, and build predictable client acquisition channels."
  },
  {
    title: "Owner-Operators & SME Leaders",
    description: "Trapped in daily business firefighting, looking to institutionalize operational systems and delegate execution without sacrificing quality."
  },
  {
    title: "Firms Building Inbound Authority",
    description: "Frustrated by vanity marketing metrics and seeking content positioning designed to convert executive domain expertise into high-ticket pipeline."
  },
  {
    title: "Enterprises Requiring Managed IT",
    description: "Needing proactive technology maintenance, cloud resilience, and security governance without the exorbitant overhead of an internal IT department."
  }
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    category: "Consultation Process",
    question: "How do I schedule an initial consultation with Aniket Dubey?",
    answer:
      "You can submit your business details through the consultation form on this page, book a direct 1-on-1 slot via the online Zoom Scheduler (scheduler.zoom.us/aniketdubey/consultation), or contact Aniket directly by phone at +91 99329 79875 or email at email@aniketdubey.com. Aniket personally reviews your requirements before the exploratory call."
  },
  {
    category: "Services & Scope",
    question: "What core capabilities and services can I enquire about?",
    answer:
      "Built around the tagline Build. Own. Create. Sell, Aniket Dubey offers four core capabilities: BUILD. — Automated Business Platforms (building, optimizing, and scaling business platforms without technical complexity), OWN. — Independent Creator Platforms (helping creators turn personal brands into owned businesses outside rented social algorithms), CREATE. — Independent Private Persona (empowering women to build privacy-first digital creator businesses through custom AI personas), and SELL. — Merchandise & Online Stores (transforming brand identities, creative concepts, and IP into commercial products and storefronts)."
  },
  {
    category: "Locations Served",
    question: "Do you consult exclusively in Durgapur and West Bengal, or do you work remotely?",
    answer:
      "While Aniket's office is located in Uttarpally, Benachity, Durgapur, West Bengal for in-person advisory across the region, he provides comprehensive remote strategic consulting pan-India and internationally, backed by over 10 years of global brand scaling experience across North American markets."
  },
  {
    category: "Engagement Model",
    question: "Will I work directly with Aniket Dubey or be handed off to an account manager?",
    answer:
      "You work directly with Aniket Dubey from initial discovery through execution governance. There are no junior delegates or account manager handoffs—every diagnostic audit, strategic roadmap, and technology review is personally authored."
  },
  {
    category: "Pricing & Frameworks",
    question: "How are consulting engagements structured and priced?",
    answer:
      "Every business has distinct operational constraints and growth goals, so engagements are tailored rather than sold as one-size-fits-all packages. Following an initial exploratory discussion to evaluate your requirements using the 4-step Understand, Analyze, Strategize, and Scale methodology, you receive a customized scope and commercial proposal."
  },
  {
    category: "Response Time",
    question: "How quickly will I receive a response after submitting an enquiry?",
    answer:
      "Consultation enquiries submitted via the contact form or sent to email@aniketdubey.com are typically reviewed and answered within 1 to 2 business days. For urgent business or managed IT matters, you may call +91 99329 79875 Monday through Saturday."
  }
];

