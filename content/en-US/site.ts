import type { SiteContent } from "../site";
import type { FaqItem, Testimonial } from "../types";

// Site content in English — same fields as content/pt-BR/site.ts.
// TODO(content): review by a native English speaker before publishing.

export const site: SiteContent = {
  tagline: "WE ORGANIZE YOUR FINANCES AND INCREASE YOUR PROFIT",

  hero: {
    eyebrow: "Your financial controllership",
    h1: "Strategic financial intelligence",
    subheadline:
      "Stop losing money to a lack of financial control. We organize your finances and increase your profit.",
    description:
      "We grow your cash position and maximize your profit margin, without hiring a full-time executive director.",
    ctaPrimary: { label: "Boost your profit now", href: "/#diagnostico" },
    ctaSecondary: { label: "How CFO as a Service works", href: "#servicos" },
    bullets: [
      "SMB specialists",
      "A team dedicated to your cash flow",
      "Free diagnosis",
      "Ready for liquidity events",
    ],
  },

  proposition: {
    eyebrow: "Who you'll be working with",
    title: "Not a report-only consultancy",
    description:
      "We turn ordinary businesses into high-value assets, ready to attract investors and reach a multimillion liquidity event.",
  },

  awards: [
    {
      src: "/media/award/en-US/+400.png",
      width: 655,
      height: 766,
      alt: "2026 seal: over $400 million in managed equity",
      note: "The combined value of the companies under Vispe's management exceeds $400 million.",
    },
    {
      src: "/media/award/en-US/+140.png",
      width: 684,
      height: 766,
      alt: "2026 seal: over $140 million in M&A transactions",
      note: "The company sales and acquisitions advised by Vispe add up to over $140 million.",
    },
    {
      src: "/media/award/en-US/+300.png",
      width: 719,
      height: 765,
      alt: "Seal: over 300 valuation reports issued",
      note: "Vispe has issued over 300 valuation reports, each stating what a company is worth.",
    },
  ],

  featureChips: {
    eyebrow: "Solutions",
    title: "Financial solutions for your company, from controllership to M&A",
    description:
      "From day-to-day controllership to the most complex liquidity events, we structure every step with technical rigor and the closeness of people who understand your business.",
    chips: [
      "Financial controllership",
      "M&A",
      "Fundraising",
      "Sales acceleration",
      "Valuation",
      "Due diligence",
      "Financial turnaround",
      "Finance BPO",
      "Partnership",
    ],
    video: {
      title: "How Vispe Capital works",
      youtubeId: "cK9JjFzPa3A",
      uploadDate: "2026-11-10T08:54:56-08:00",
      duration: "PT1M11S",
      poster: "/media/video/vispe-overview-en-frame-1280.webp",
    },
  },

  // TODO(content): translation of the client's original quote (Portuguese) —
  // confirm with NavegMAIS Telecom that the English version can be published.
  featuredTestimonial: {
    quote:
      "We've been clients for a few years and went through every stage of restructuring and organizing the company. The results have been excellent, with quality service you can trust. We're proud to be clients and we're sure you'll do great together.",
    name: "NavegMAIS Telecom",
    role: "Internet Service Provider",
    rating: 5,
    logo: { src: "/media/clients/navegmais.png" },
  },

  categoryBlocks: {
    title: "Solutions for every stage of your finances",
    description: "From corporate transactions to day-to-day controllership, all with the same team.",
  },

  servicesCarousel: {
    title: "Equity Pillars: growth, margin and risk",
    description: "The three pillars that sustain your company's value, from cash flow to the next leap.",
  },

  servicePillars: [
    {
      slug: "crescimento",
      shortLabel: "GROWTH",
      tagline: "Get ready for the next leap",
      name: "Growth",
      cta: "I want to grow my company",
      includes: ["Sales Acceleration", "Mergers & Acquisitions", "Fundraising"],
    },
    {
      slug: "margem",
      shortLabel: "MARGIN",
      tagline: "Multiply your profit",
      name: "Margin",
      cta: "I want to maximize profits",
      includes: [
        "Financial Management",
        "Valuation",
        "Financial Turnaround",
        "Partnership",
      ],
    },
    {
      slug: "organizacao",
      shortLabel: "RISK",
      tagline: "Get your finances in order",
      name: "Risk",
      cta: "I want to get organized",
      includes: ["Financial Diagnosis", "Finance BPO", "Due Diligence"],
    },
  ],

  services: [
    {
      slug: "controladoria-financeira",
      shortLabel: "CONTROL",
      tagline: "Get your finances in order",
      name: "Financial Controllership",
      description:
        "Strategic financial management that turns numbers into decisions and revenue into real profit. We organize cash flow, P&L and KPIs into a clear monthly routine, so you know exactly where the company earns and where it loses margin.",
      includes: ["Cash flow", "Management P&L", "Financial KPIs", "Month-end closing routine"],
      // Widgets da parede do Fin 24/7 (ids em content/<locale>/fin-wall.ts).
      finWidgets: ["income-statement", "reconciliation", "default-rate", "payables", "receivables"],
    },
    {
      slug: "aceleracao-comercial",
      shortLabel: "SALES",
      tagline: "Sell more, with better margins",
      name: "Sales Acceleration",
      description:
        "We build your sales operation from the ground up: clear processes, data intelligence and a team focused on bringing in high-margin contracts. Every stage of the funnel gets measured, so the company grows by selling better, not just more.",
      includes: ["Sales funnel", "Sales playbook", "Data intelligence", "Team management"],
      // Widgets da parede do Fin 24/7 (ids em content/<locale>/fin-wall.ts).
      finWidgets: ["revenue", "revenue-goal", "avg-ticket", "payment-confirmed", "break-even"],
    },
    {
      slug: "captacao-de-recursos",
      shortLabel: "FUNDRAISING",
      tagline: "Connect with those who invest in your growth",
      name: "Fundraising",
      description:
        "Structuring and connecting you with investors, banks and investment funds to fuel growth. We prepare the numbers, the thesis and the company presentation, and lead the negotiation so capital arrives on the best terms for your moment.",
      includes: ["Round structuring", "Investor network", "Pitch deck", "Term negotiation"],
      // Widgets da parede do Fin 24/7 (ids em content/<locale>/fin-wall.ts).
      finWidgets: ["cash-runway", "in-today", "out-today", "balance", "bank-balances"],
    },
    {
      slug: "ma",
      shortLabel: "M&A",
      tagline: "Buy, sell or merge with strategy",
      name: "Mergers & Acquisitions (M&A)",
      description:
        "We buy, sell and merge companies strategically to maximize returns. We run the entire process, from mapping opportunities to negotiation and closing, with rigorous due diligence so every decision is made without surprises.",
      includes: ["Buyer mapping", "Negotiation", "Due diligence", "Deal closing"],
      // Widgets da parede do Fin 24/7 (ids em content/<locale>/fin-wall.ts).
      finWidgets: ["cash-flow-30d", "monthly-report", "gross-margin"],
    },
    {
      slug: "cfo-as-a-service",
      shortLabel: "CFO",
      tagline: "A finance director on your team",
      name: "CFO as a Service",
      description:
        "A senior chief financial officer in your company, on a fractional basis, without the cost of hiring an executive. The CFO leads budgeting, cash, fundraising and growth decisions, with controllership as one of its arms, so the company grows with strategy.",
      includes: ["Strategy and budget", "Controllership", "Cash and capital", "Governance and results meetings"],
      // Widgets da parede do Fin 24/7 (ids em content/<locale>/fin-wall.ts).
      finWidgets: ["cfo-meeting", "fixed-cost", "net-margin", "cash-alert", "expenses-by-category"],
    },
    {
      slug: "valuation",
      shortLabel: "VALUATION",
      tagline: "Know what your company is really worth",
      name: "Valuation",
      description:
        "Your company's true value, calculated with precision. You negotiate from a position of strength. We calculate it using discounted cash flow, with other methodologies when the deal calls for them, in a technical report that backs every number at the table, whether you are selling, raising capital or planning succession.",
      includes: ["Technical report", "Market multiples", "Discounted cash flow", "Negotiation report"],
      // Widgets da parede do Fin 24/7 (ids em content/<locale>/fin-wall.ts).
      finWidgets: ["ytd-profit", "ebitda", "net-margin"],
    },
  ],

  about: {
    purpose:
      "Vispe exists to democratize access to capital markets for small and medium-sized businesses. We act as the strategic arm that maximizes operations, turning local businesses into high-value assets. Our goal is to be the compass that guides business owners toward liquidity and sustainable growth.",
    vision:
      "To be Brazil's leading platform for SME equity solutions, recognized for technical precision, unwavering integrity and results that impact generations of entrepreneurs.",
    values: [
      {
        name: "Sovereignty",
        description: "We master the technical knowledge that gives our clients confidence.",
      },
      {
        name: "Efficiency",
        description: "Relentless focus on maximizing operations and results.",
      },
      {
        name: "Transparency",
        description: "Complete clarity in complex equity and valuation processes.",
      },
      {
        name: "Impact",
        description: "We transform the financial reality of companies and their founders.",
      },
    ],
    positioning:
      "Vispe sits between traditional consulting and the large investment banks. We offer Wall Street know-how with the closeness of São Paulo's financial district, adapted to the reality of Brazilian SMEs.",
    audience:
      "We serve founders and successors of SMEs who have built solid businesses but need technical support to access the equity market. They are leaders seeking professionalization, succession or expansion, who value a partner that speaks the owner's language with the rigor of the financial market.",
  },

  clients: {
    title: "Our clients",
    subtitle: "They chose to break from tradition and truly scale value",
    logos: [
      "Company A",
      "Company B",
      "Company C",
      "Company D",
      "Company E",
      "Company F",
      "Company G",
      "Company H",
    ],
  },

  testimonialsSection: {
    title: "Vispe Capital client testimonials",
    description: "Real testimonials from business owners who trust Vispe Capital.",
  },

  // Real client testimonials: English translation of the Portuguese excerpts.
  // TODO(content): confirm with each client that the translation can be published.
  testimonials: [
    {
      quote:
        "…with the CFO service, the business picked up much more speed. Today we are extremely satisfied. I highly recommend Vispe…",
      name: "JR Net",
      segment: "Internet Service Provider",
      avatar: "/media/clients/jr-net-160.webp",
      instagram: "https://www.instagram.com/jrnet_provedor/",
      website: "https://jrnetprovedor.com.br/",
    },
    {
      quote:
        "…we went through every stage of restructuring the company following the consultants' guidance, and the results were wonderful.",
      name: "FlyFibra",
      segment: "Internet Service Provider",
      avatar: "/media/clients/flyfibra-160.webp",
      instagram: "https://www.instagram.com/flyfibra/",
      website: "https://flyfibra.com.br/",
    },
    {
      quote:
        "…we did our Valuation with Vispe and there is nothing that would stop us from recommending their services with complete security and confidence.",
      name: "Virtex",
      segment: "Internet Service Provider",
      avatar: "/media/clients/virtex-160.webp",
      instagram: "https://www.instagram.com/virtextelecom/",
      website: "https://virtex.com.br",
    },
    {
      quote:
        "…I hired their Equity Mentoring service, and since then my strategic planning has been developed and organized by Vispe. I always recommend them, because I saw the difference up close, and it was much needed!",
      name: "GLPNet",
      segment: "Internet Service Provider",
      avatar: "/media/clients/glpnet-160.webp",
      instagram: "https://www.instagram.com/glpnet/",
      website: "https://glpnet.com.br/",
    },
    {
      quote:
        "…I say they are teaching me, I'm learning from them. I'm learning to manage… 20 years in business, and I'm learning to manage with them now.",
      name: "Cyber Internet",
      segment: "Internet Service Provider",
      avatar: "/media/clients/cyber-160.webp",
      instagram: "https://www.instagram.com/cyber.internet/",
      website: "https://www.cyberinternet.com.br/",
    },
    {
      quote:
        "We are proud to say we have been Vispe Capital clients for years, and we make a point of bringing them into all our plans and processes, from the simplest to the most strategic…",
      name: "AONET",
      segment: "Internet Service Provider",
      avatar: "/media/clients/aonet-160.webp",
      instagram: "https://www.instagram.com/aonet.internet/",
      website: "https://aonet.com.br/",
    },
    {
      quote:
        "…thanks to the great experience we had, we recommend Vispe Capital's services. A company that has always served us with great professionalism, reliability and dedication.",
      name: "TR Dream Telecom",
      segment: "Internet Service Provider",
      avatar: "/media/clients/tr-dream-160.webp",
      instagram: "https://www.instagram.com/trdreamtelecom/",
    },
  ] as readonly Testimonial[],

  fin: {
    name: "Fin 24/7",
    title: "Your virtual CFO, available 24/7",
    description:
      "Fin 24/7 connects your banks via Open Finance and shows cash, a 90-day forecast, and payables and receivables in one dashboard. Simulate scenarios and ask the AI anything to decide with confidence, any time.",
    ctaLabel: "Discover Fin 24/7",
    ctaHref: "https://vispeos.vercel.app/cfo/portal/",
  },

  showcase: {
    title: "CFO as a Service: controllership, cash flow and KPIs",
    description:
      "Controllership, cash flow and management KPIs in one place, so you decide with clarity, not guesswork.",
    video: {
      title: "CFO as a Service",
      youtubeId: "21JGjYrEYPY",
      uploadDate: "2026-11-10T08:54:48-08:00",
      duration: "PT1M6S",
      poster: "/media/video/cfo-as-a-service-en-frame-1280.webp",
    },
  },

  blog: {
    title: "Articles on financial management, valuation and M&A",
    subtitle:
      "Practical content on financial management, equity and growth for business owners. Articles are available in Portuguese.",
  },

  caseStudies: {
    title: "Case studies",
    subtitle: "Answers from Vispe Capital's leaders on management, finance and growth.",
    empty: "No case study published yet.",
    back: "Back to case studies",
    readMore: "Read study",
    more: "More case studies",
    loading: "Loading study…",
    notFoundTitle: "Study not found",
    notFoundText: "The link may have changed or the study was taken down. See the latest studies.",
    tags: { label: "Case details", solution: "Solution", location: "Location", sector: "Sector", revenue: "Revenue", respondent: "Lead" },
  },

  ceoColumn: {
    title: "CEO's Column",
    subtitle: "What Pablo Constantino, CEO of Vispe Capital, thinks about management, finance and growth.",
    minimize: "Minimize the CEO's Column",
    seeAll: "See the full column",
    empty: "Nothing published yet.",
    back: "Back to the column",
    readMore: "Read more",
    more: "More from the column",
    followTitle: "Follow Pablo on social media",
    followText: "Follow Pablo Constantino, CEO of Vispe Capital, and keep up with the next posts.",
    loading: "Loading text…",
    notFoundTitle: "Text not found",
    notFoundText: "The link may have changed or the text was taken down. See the latest texts in the column.",
  },

  faqIntro: {
    title: "Frequently asked questions",
    subtitle: "Get answers on how Vispe organizes your finances and increases your profit.",
  },

  faq: [
    {
      question: "What is CFO as a Service?",
      answer:
        "It means hiring the strategic know-how of a senior Chief Financial Officer (CFO) on a fractional, outsourced basis. Instead of carrying the high payroll costs of a full-time executive, your company relies on a specialized Vispe team to build a management income statement, analyze profit margins, forecast cash flow and guide your growth decisions.",
    },
    {
      question: "Do I need an established finance department?",
      answer:
        "If your company sells well but cash doesn't grow, if you make decisions on gut feeling, or spend too much time putting out operational fires, yes. A structured finance function brings cash predictability, clarity about which products generate real profit and protection against waste.",
    },
    {
      question: "How does the initial assessment work?",
      answer:
        "Our assessment is a complete X-ray of your company's finances. We analyze your processes, cash indicators, margins and hidden costs to pinpoint exactly where your business is losing money and where the biggest opportunities lie to unlock profit and increase your business's market value (Equity).",
    },
    {
      question: "Do you work with companies of any size?",
      answer:
        "We mainly serve small and medium-sized businesses (SMBs) that want to leave financial improvisation behind and scale their market value. We have solutions tailored to each stage of maturity: from companies that need to organize their operations to SMBs raising investment or going through M&A.",
    },
    {
      question: "What other services do you offer?",
      answer:
        "We offer a complete ecosystem for your business's financial maturity:",
      items: [
        { label: "Strategic", text: "CFO as a Service, Controllership and Valuation." },
        { label: "Operational", text: "Financial BPO and Efficiency Assessment." },
        { label: "Transactional", text: "M&A (Buying and Selling Companies), Fundraising and Due Diligence." },
      ],
    },
    {
      question: "How does Financial BPO work?",
      answer:
        "It is outsourcing the operational arm of your finance function. The Vispe team takes over the heavy routine of accounts payable and receivable, daily bank reconciliation and issuing invoices and payment slips. You gain time and the assurance of fully organized, reliable data to support strategic management.",
    },
    {
      question: "What is Valuation?",
      answer:
        "It is the rigorous technical calculation of your company's real market value. Vispe's Valuation considers your projected cash flows, margins and assets to give you negotiating power with investors, partners or buyers in mergers and acquisitions.",
    },
    {
      question: "What is Due Diligence?",
      answer:
        "It is an in-depth audit of the company's financial, accounting, tax and legal areas. It validates information before an M&A deal or fundraising, identifying hidden risks and ensuring full security for both buyers or investors and sellers.",
    },
    {
      question: "When does M&A make sense?",
      answer:
        "M&A (Mergers and Acquisitions) makes sense at strategic moments: when you want to cash in by selling the company (a liquidity event), attract an investor partner to accelerate expansion, or acquire competitors to lead the market. The ideal time to prepare is before you need to sell.",
    },
    {
      question: "What is a Financial Turnaround?",
      answer:
        "It is an intensive restructuring process for companies facing severe cash crises, high debt or eroded margins. We step in to stop financial bleeding, renegotiate liabilities, adjust operations and restore the business's health and profitability.",
    },
    {
      question: "How does fundraising work?",
      answer:
        "We structure your company's financial thesis, prepare the executive documentation and connect your business to the best sources of capital on the market (banks, investment funds, structured credit and private investors), securing the best rates and terms.",
    },
  ] as readonly FaqItem[],

  partners: {
    title: "Our partners",
    subtitle: "Partnering with Vispe means access to growth, commissions and recognition",
    cta: { label: "I want to become a partner", href: "/contato" },
  },

  education: {
    eyebrow: "Education & Equity",
    title: "What your revenue won't let you see",
    description:
      "Revenue is ego, profit is reality. In these short lessons, we reveal the structural mistakes that remain invisible even to the most experienced owners. Understand why selling more isn't solving your cash problem and how a financial diagnosis is the only tool that can stop the drain on your wealth.",
  },

  contact: {
    title: "Talk to Vispe",
    subtitle: "Ready to maximize your company's value?",
    description:
      "Fill out the form and a Vispe Capital specialist will get in touch, with the clarity of a team that has transformed hundreds of companies across Brazil.",
    form: {
      fields: {
        name: "Name",
        email: "Email",
        phone: "WhatsApp",
        company: "Company",
        segment: "Industry",
        revenue: "Monthly revenue",
        interest: "How can we help? (choose one or more)",
        services: "{pillar} services (optional)",
        message: "Tell us a bit about where you are (optional)",
      },
      revenueOptions: [
        "Up to R$ 100k",
        "R$ 100k to R$ 300k",
        "R$ 300k to R$ 1M",
        "Over R$ 1M",
      ],
      revenuePlaceholder: "Select",
      notSure: "Not sure yet",
      consent: "I agree that Vispe Capital may use this data to contact me about the diagnosis, under Brazil's LGPD.",
      submit: "Get my diagnosis",
      sending: "Sending…",
    },
    messages: {
      invalid: "Please review the highlighted fields.",
      success: "We got your details. A Vispe Capital specialist will reach out soon.",
      unavailable:
        "Demo version: your details were validated, but nothing was sent. On the live site, this form saves the answers to the team's spreadsheet.",
      errors: {
        required: "Please fill in this field.",
        email: "Enter a valid email.",
        phone: "Enter a valid WhatsApp number, with area code or country code.",
        revenue: "Select a revenue range.",
        interest: "Choose at least one option.",
        consent: "Please agree so we can get in touch.",
      },
    },
  },

  nav: [
    { label: "About", href: "/#solucoes" },
    { label: "Solutions", href: "/#servicos" },
    { label: "Testimonials", href: "/#depoimentos" },
    { label: "Equity", href: "/#equity" },
    { label: "Content", href: "/#blog" },
    { label: "FAQ", href: "/#faq" },
  ],

  footer: {
    description:
      "We grow your cash position and maximize your profit margin, without hiring a full-time executive director.",
    cta: { label: "Book a diagnosis", href: "/#diagnostico" },
    socialLabel: "Follow Vispe",
    columns: {
      company: {
        title: "Company",
        // Same destinations as the menu (site.nav), in other words; + Careers.
        links: [
          { label: "Meet Vispe", href: "/#solucoes" },
          { label: "Our solutions", href: "/#servicos" },
          { label: "Testimonials", href: "/#depoimentos" },
          { label: "Equity pillars", href: "/#equity" },
          { label: "Articles and insights", href: "/#blog" },
          { label: "Frequently asked questions", href: "/#faq" },
          { label: "Careers", href: "/trabalhe-conosco" },
          { label: "Become a franchisee", href: "/franquia" },
        ],
      },
      services: {
        title: "Solutions",
        href: "/#servicos",
        labels: { ma: "Mergers & Acquisitions" },
      },
      content: {
        title: "Content",
        postsLimit: 3,
        moreLabel: "See all articles",
        moreHref: "/blog",
        caseStudiesLabel: "Case studies",
        caseStudiesHref: "/estudos-de-caso",
      },
      contact: {
        title: "Get in touch",
        links: [
          { label: "Talk to Vispe", href: "/contato" },
          { label: "Book a diagnosis", href: "/#diagnostico" },
          { label: "Fin 24/7 virtual CFO", href: "/#fin" },
          { label: "Free materials", href: "/materiais" },
        ],
      },
    },
    rights: "All rights reserved.",
    backToTop: "Back to top ↑",
    privacy: { label: "Privacy policy", href: "/politica-de-privacidade" },
    cookiePreferences: "Cookie preferences",
    motionPause: "Pause animations",
    motionPlay: "Resume animations",
  },

  ui: {
    mainNav: "Main navigation",
    headerCta: { label: "Book a diagnosis", href: "/#diagnostico" },
    materialsCta: { label: "Free materials", href: "/materiais" },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    resultsLabel: "Vispe Capital results",
    solutionsLabel: "Solutions offered",
    pillarsLabel: "Vispe Capital solutions",
    galleryLabel: "Equity Talks podcast episodes",
    episodeLabel: "Equity Talks, episode {number}: {title}",
    episodeWatch: "Watch on YouTube",
    socialProfile: "Vispe Capital on {network}",
    testimonialInstagram: "{name} on Instagram",
    testimonialWebsite: "{name} website",
    testimonialRating: "Rating: {rating} out of {max} stars",
    byAuthor: "By {name}",
    followTitle: "Follow Vispe",
    followText: "More on equity, management and growth on Instagram, LinkedIn, Facebook, YouTube and the Equity Talks podcast on Spotify.",
    widgetAdjust: "Drag sideways to adjust",
    widgetCycle: "Tap to switch",
    whatsappFloat: {
      label: "Talk to Vispe on WhatsApp",
      message: "Hi! I found you on the Vispe Capital website and would like more information.",
    },
    cookies: {
      title: "We value your privacy",
      description:
        "We use essential cookies to run this site and, with your permission, analytics and marketing cookies to understand how it is used and which campaigns bring visitors. You can accept everything, reject everything, or choose.",
      acceptAll: "Accept all",
      rejectAll: "Reject all",
      privacy: { label: "Privacy policy", href: "/politica-de-privacidade" },
      manage: "Manage preferences",
      preferencesTitle: "Cookie preferences",
      save: "Save preferences",
      alwaysOn: "Always on",
      categories: {
        necessary: {
          label: "Essential",
          description: "Required for the site to work, such as remembering your cookie choice. They cannot be turned off.",
        },
        analytics: {
          label: "Analytics",
          description: "Help us understand, in aggregate, how the site is used so we can improve pages and content.",
        },
        marketing: {
          label: "Marketing",
          description: "Measure which campaigns and ads bring visitors and let us show more relevant content.",
        },
      },
    },
    includes: "Includes:",
    pillar: "Pillar {n}",
    rating: "Rated {rating} out of 5 stars",
    videoPlaceholder: "Video in production (placeholder)",
    video: {
      play: "Watch the video: {title}",
      pause: "Pause",
      resume: "Play",
      mute: "Mute",
      unmute: "Unmute",
      enableSound: "Turn on sound",
      fullscreen: "Full screen",
      exitFullscreen: "Exit full screen",
      progress: "Video progress",
    },
    dashboardSrc: "/media/hero/tela-mac-us-2600.webp",
    dashboardAlt:
      "Vispe Capital's CFO as a Service dashboard, showing recurring revenue, CAC, LTV/CAC, churn, sales funnel and revenue by product",
    home: "Home",
    readingTime: "{minutes} min read",
    updatedOn: "updated {date}",
    illustrativeValues: "Dashboards with illustrative figures.",
    serviceMore: "Learn more",
    blogPosts: "Blog articles",
    blogPages: "Blog pages",
    blogGoToPage: "Go to group {page} of {total}",
    blogCategories: "Filter by category",
    blogAllCategories: "All",
    backToBlog: "Back to content",
    blogFaqTitle: "Frequently asked questions",
    blogLoading: "Loading article…",
    blogEmpty: "No articles published yet.",
    blogNotFoundTitle: "Article not found",
    blogNotFoundText: "The link may have changed or the article was taken down. See the latest content.",
    portugueseOnly: "This article is available in Portuguese only.",
  },

  pages: {
    about: { title: "About", heading: "About Vispe Capital" },
    contact: { title: "Contact" },
    careers: { title: "Careers" },
    franchise: { title: "Become a franchisee" },
    materials: { title: "Free materials" },
  },
};
