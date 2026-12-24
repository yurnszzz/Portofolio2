export const PERSONAL_DATA = {
  name: 'Hasan Shofiyyur Rahman',
  shortName: 'Hasan SR',
  tabTitle: 'Hasan SR',
  role: 'IT Audit, Technology Risk & Governance Specialist',
  subRole: 'Information Systems Student @ UPNVJ (GPA: 3.91 / 4.00)',
  email: 'hasanshofiyyur@gmail.com',
  location: 'South Tangerang, Indonesia',
  timezone: 'Asia/Jakarta',
  availability: 'Open to IT Audit, Risk & Data roles',
  cvId: '1eTVncW6tQ-IWYnlWYQc3KDmCjCWbAJ1S',
  cvPreviewUrl: 'https://drive.google.com/file/d/1eTVncW6tQ-IWYnlWYQc3KDmCjCWbAJ1S/preview',
  cvDownloadUrl: 'https://drive.google.com/uc?export=download&id=1eTVncW6tQ-IWYnlWYQc3KDmCjCWbAJ1S',
  cvViewUrl: 'https://drive.google.com/file/d/1eTVncW6tQ-IWYnlWYQc3KDmCjCWbAJ1S/view',
  socials: {
    github: 'https://github.com/yurnszzz',
    linkedin: 'https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/',
    googleScholar: 'https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id',
    kaggle: 'https://www.kaggle.com/hasansr',
    instagram: 'https://www.instagram.com/yurnsz?igsh=azExeXcwOTBpZTZt'
  },
  about: {
    headline: 'Bridging compliance frameworks with meticulous risk insights.',
    bio: 'Information Systems student at UPN "Veteran" Jakarta (GPA 3.91 / 4.00) focusing on IT Audit, Technology Risk, and Governance. I apply NIST CSF 2.0, COBIT 2019, ITIL 4, and OCTAVE Allegro to evaluate controls, expose gaps, and design actionable mitigation roadmaps—sharpened by an exploratory background in Data Science and hands-on web development.'
  }
};

export const FLIP_ROLES = [
  'IT Auditor',
  'Risk Analyst',
  'Data Scientist',
  'Web Developer'
];

export const ABILITY_STATS = [
  { label: 'IT Audit & Risk', score: 95 },
  { label: 'Research & Pubs', score: 92 },
  { label: 'Data Science', score: 88 },
  { label: 'Web Development', score: 85 }
];

export const ABILITY_BACK = {
  education: 'B.S. Information Systems · UPNVJ',
  gpa: '3.91 / 4.00',
  leadership: 'President, BSO Ar-Risalah FIK UPNVJ (4 Depts · 19 Programs)',
  frameworks: ['NIST CSF 2.0', 'COBIT 2019', 'ITIL 4', 'OCTAVE Allegro', 'Indeks KAMI', 'NIST SP 800-30'],
  publicationsSummary: 'First Author · 3 Peer-Reviewed Journals & 1 National Proceeding'
};

export const DOORS = [
  {
    id: 'it-audit',
    slug: 'it-audit',
    index: '01',
    label: 'IT AUDIT / IT RISK',
    shortLabel: 'IT Audit / Risk',
    tagline: 'Healthcare EMR audits, service governance & risk registers',
    description:
      'Control assessments, maturity evaluations, and technology risk roadmaps grounded in NIST CSF 2.0, COBIT 2019, ITIL 4, OCTAVE Allegro, Indeks KAMI (BSSN), and WebQual 4.0.',
    accentHex: '#38BDF8',
    doorColorDark: '#0D2A4E',
    doorColorLight: '#1E4E8C',
    spillRgb: '56, 189, 248',
    items: [
      {
        id: 'leads-upnvj-itil4',
        kind: 'IT Service Governance',
        title: 'ITIL 4 Service Governance — LeADS UPNVJ Platform',
        subtitle: 'UPNVJ — LPPMP & UPA TIK · 980+ Active Faculty',
        period: 'Jan 2026 – Jun 2026',
        description:
          'Evaluated Incident, Problem, and Service Level Management for the university e-learning platform (LeADS UPNVJ). Authored formal SLA (99.5% availability), OLA, and UC documents, and designed a 7-Step Continual Improvement (CSI) roadmap with GLPI, Prometheus, and Grafana escalation architecture.',
        tags: ['ITIL 4', 'SLA / OLA / UC', 'CSI Roadmap', 'GLPI'],
        coverImage: '/assets/projects/leads-itil4.jpg',
        actions: [
          {
            label: 'Read audit report',
            url: 'https://drive.google.com/file/d/169buFqXOSYzI111W86UuC9MEOZzodA-3/view?usp=sharing',
            primary: true
          }
        ]
      },
      {
        id: 'rs-radjak-nist',
        kind: 'IT Security Audit',
        title: 'Hospital EMR Security Control Audit (NIST CSF 1–5 Scale)',
        subtitle: 'RS Radjak Salemba · Electronic Medical Records',
        period: 'Nov 2025',
        description:
          'Executed an end-to-end security control audit on the RS Radjak Salemba EMR system using a 1–5 maturity scale across NIST CSF 2.0 core functions, structuring 12+ actionable risk mitigation playbooks targeting downtime, data leak, and compliance gaps.',
        tags: ['NIST CSF 2.0', 'Maturity 1–5', 'EMR / SIMRS', 'Playbooks'],
        coverImage: '/assets/projects/rs-radjak-nist-tiers.jpg',
        actions: [
          {
            label: 'Read audit report',
            url: 'https://drive.google.com/file/d/1Ri6NRjeOUoo8GE3ympon5_Xx2y-A6OdA/view?usp=drive_link',
            primary: true
          }
        ]
      },
      {
        id: 'cobit-governance',
        kind: 'IT Governance',
        title: 'IT Governance Capability Analysis (COBIT 2019)',
        subtitle: 'RS Radjak Salemba · APO12, DSS02 & DSS05',
        period: 'Dec 2025 – Jan 2026',
        description:
          'Evaluated governance capability levels across APO12 (Managed Risk), DSS02 (Service Requests & Incidents), and DSS05 (Security Services) using COBIT 2019 Design Factors, Enterprise-to-Alignment goal cascades, and RACI decision matrices.',
        tags: ['COBIT 2019', 'APO12', 'DSS02 / DSS05', 'RACI'],
        coverImage: '/assets/projects/cobit-governance.jpg',
        actions: [
          {
            label: 'Read analysis',
            url: 'https://drive.google.com/file/d/1oe_oopTgZEdVHuYIjF7HHJh7lY7Tlzmd/view?usp=sharing',
            primary: true
          }
        ]
      },
      {
        id: 'rs-radjak-octave',
        kind: 'IT Risk Management',
        title: 'Hospital EMR Risk Profiling (OCTAVE Allegro & NIST SP 800-30)',
        subtitle: 'RS Radjak Salemba · Asset & Threat Profiling',
        period: 'Nov 2025',
        description:
          'Conducted asset-based IT risk profiling using OCTAVE Allegro and NIST SP 800-30, mapping 12+ threat scenarios across technical, physical, and human containers alongside Business Impact Analysis (BIA) and Disaster Recovery Plan (DRP) testing.',
        tags: ['OCTAVE Allegro', 'NIST SP 800-30', 'BIA', 'DRP'],
        coverImage: '/assets/projects/rs-radjak-octave.jpg',
        actions: [
          {
            label: 'OCTAVE Allegro doc',
            url: 'https://drive.google.com/file/d/1CEPK68-NdUlmvtZAZsoSM6VZVlY6-4pn/view?usp=sharing',
            primary: true
          },
          {
            label: 'NIST SP 800-30 doc',
            url: 'https://drive.google.com/file/d/1EYrt93bUhSfXv-fUefiC6U0j4cQw84K5/view?usp=sharing',
            primary: false
          }
        ]
      },
      {
        id: 'indeks-kami-risk-register',
        kind: 'IT Risk & Compliance',
        title: 'Hospital EMR Risk Mitigation (Indeks KAMI & Risk Register)',
        subtitle: 'RS Radjak Salemba · BSSN National Compliance',
        period: 'Nov 2025',
        description:
          'Implemented Indeks KAMI (BSSN) readiness scoring and a structured Risk Register on the RS Radjak Salemba EMR environment for compliance evaluation, residual risk tracking, and prioritized technology mitigation planning.',
        tags: ['Indeks KAMI', 'BSSN', 'Risk Register', 'Compliance'],
        coverImage: '/assets/projects/indeks-kami-risk-register.jpg',
        actions: [
          {
            label: 'View deliverable',
            url: 'https://drive.google.com/file/d/1FdG3NI_eJguWEaRkWY9VjIwYELHXuUzs/view?usp=sharing',
            primary: true
          }
        ]
      },
      {
        id: 'new-fik-webqual',
        kind: 'Service Quality Evaluation',
        title: 'Faculty Academic Portal Service Quality Audit (WebQual 4.0)',
        subtitle: 'New FIK UPNVJ Website · SPSS Testing',
        period: 'Apr 2026',
        description:
          'Evaluated academic portal service quality across Usability, Information Quality, and Service Interaction dimensions using SPSS statistical testing (Pearson Correlation and Cronbach Alpha reliability checks).',
        tags: ['WebQual 4.0', 'SPSS', 'Reliability Testing', 'UX Audit'],
        coverImage: '/assets/projects/new-fik-webqual.jpg',
        actions: [
          {
            label: 'Read evaluation',
            url: 'https://drive.google.com/file/d/1OyBRedL1iopGvEY3Tp3gpK0EYxBGnWvi/view?usp=sharing',
            primary: true
          }
        ]
      }
    ]
  },
  {
    id: 'data-science',
    slug: 'data-science',
    index: '02',
    label: 'DATA SCIENCE',
    shortLabel: 'Data Science',
    tagline: 'Exploratory ML, RAG agents & analytical rigor',
    description:
      'An exploratory practice in machine learning, anomaly discovery, and AI agents that sharpens analytical rigor, statistical skepticism, and attention to detail when examining complex evidence.',
    accentHex: '#60A5FA',
    doorColorDark: '#162559',
    doorColorLight: '#28459B',
    spillRgb: '96, 165, 250',
    items: [
      {
        id: 'clinical-ml',
        kind: 'Exploratory Data & ML',
        title: 'Clinical Dataset Zero-Code Anomaly Detection & ML Modeling',
        subtitle: 'POINTER 2026 Workshop · Data Science Club UI',
        period: '2026',
        description:
          'Performed exploratory data analysis and cleansing on clinical heart-disease datasets, uncovering an 18.7% hidden anomaly where missing measurements were encoded as zeros before training baseline Scikit-Learn classifiers.',
        tags: ['Python', 'Data Cleansing', 'Scikit-Learn', 'Anomaly Discovery'],
        coverImage: '/assets/projects/clinical-ml.png',
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/heart-disease-prediction',
            primary: true
          }
        ]
      },
      {
        id: 'ai-onboarding',
        kind: 'RAG & AI Agent',
        title: 'AI-Powered Onboarding Buddy System',
        subtitle: 'IBM SkillsBuild × Hacktiv8 Capstone',
        period: '2025 – 2026',
        description:
          'Engineered a Retrieval-Augmented Generation (RAG) agent using IBM Granite and LangChain to guide new members through policy lookup, structured onboarding, and access governance questions.',
        tags: ['IBM Granite', 'LangChain', 'RAG', 'AI Agent'],
        coverImage: '/assets/projects/ai-onboarding.png',
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/AI-Powered-Onboarding-Buddy-System',
            primary: true
          }
        ]
      },
      {
        id: 'langflow-sentiment-ai',
        kind: 'NLP & Sentiment AI',
        title: 'AI Sentiment & Actionable Insight Generator',
        subtitle: 'Langflow × Gemini AI Workflow',
        period: '2025',
        description:
          'Built a Langflow and Gemini AI pipeline that evaluates customer laptop review sentiment and synthesizes structured, actionable business recommendations automatically.',
        tags: ['Langflow', 'Gemini AI', 'Sentiment Analysis', 'NLP'],
        coverImage: '/assets/projects/langflow-sentiment-ai.png',
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/AI-Powered-Laptop-Review-Sentiment-and-Actionable-Insight-Generator',
            primary: true
          }
        ]
      },
      {
        id: 'fragrance-matchmaker',
        kind: 'Recommender System',
        title: 'Fragrance Matchmaker — Content-Based Filtering',
        subtitle: 'VeteranTech KSM Data Science · Live Streamlit App',
        period: '2025',
        description:
          'Developed a content-based machine learning recommendation system suggesting fragrances by olfactory notes and attribute similarity, deployed as an interactive Streamlit application.',
        tags: ['Python', 'Content-Based ML', 'Streamlit', 'Recommender'],
        coverImage: '/assets/projects/fragrance-matchmaker.png',
        actions: [
          {
            label: 'Try live app',
            url: 'https://fragrance-matchmaker.streamlit.app/',
            primary: true
          },
          {
            label: 'View repository',
            url: 'https://github.com/Torikh42/final_project_DSBeginner',
            primary: false
          }
        ]
      },
      {
        id: 'water-potability-knn',
        kind: 'Classification Modeling',
        title: 'Drinking Water Quality Classification (KNN)',
        subtitle: '9 Chemical Parameters · Supervised Learning',
        period: '2025',
        description:
          'Built and evaluated a K-Nearest Neighbors (KNN) classifier to predict whether water sources are potable across nine measured chemical and mineral parameters, with feature scaling and validation comparisons.',
        tags: ['Python', 'KNN', 'Jupyter Notebook', 'Classification'],
        visualAccent: {
          code: 'KNN-09',
          label: 'Potability Classifier',
          metric: '9 chemical features',
          palette: ['#071936', '#0E417B', '#38BDF8']
        },
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/Klasifikasi-Kualitas-Air-Minum-Menggunakan-K-Nearest-Neighbors-KNN',
            primary: true
          }
        ]
      },
      {
        id: 'tangsel-housing-rf',
        kind: 'Regression Modeling',
        title: 'South Tangerang Housing Price Valuation (Random Forest)',
        subtitle: 'Property Feature Regression · Regional Dataset',
        period: '2025',
        description:
          'Trained a Random Forest Regressor to estimate residential property valuations across South Tangerang using location, land size, building area, and amenity features.',
        tags: ['Python', 'Random Forest', 'Regression', 'Jupyter Notebook'],
        visualAccent: {
          code: 'RF-REG',
          label: 'Housing Valuation',
          metric: 'South Tangerang',
          palette: ['#0A1634', '#1E3A8A', '#60A5FA']
        },
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/Pengembangan-Model-Machine-Learning-Berbasis-Regresi-Untuk-Valuasi-Harga-Hunian-di-Tangerang-Selatan',
            primary: true
          }
        ]
      }
    ]
  },
  {
    id: 'publication',
    slug: 'publication',
    index: '03',
    label: 'PUBLICATION',
    shortLabel: 'Publication',
    tagline: 'Peer-reviewed journals & national conference proceedings',
    description:
      'Four distinct academic works—three peer-reviewed journal articles and one national conference proceeding—covering hospital EMR cybersecurity posture, security control auditing, and information systems modeling.',
    accentHex: '#818CF8',
    doorColorDark: '#1E1B4B',
    doorColorLight: '#3730A3',
    spillRgb: '129, 140, 248',
    items: [
      {
        id: 'pub-jsia',
        kind: 'Peer-Reviewed Journal',
        title: 'Evaluasi Postur Keamanan Siber Sistem RME: Pendekatan Tingkatan (Tiers) NIST CSF 2.0 pada RS Radjak Salemba',
        subtitle: 'Jurnal Sistem Informasi dan Aplikasi (JSIA UPNVJ)',
        period: '2025',
        authors: 'Rahman, H. S. (First Author), Karnasyah, F. P., Manalu, R. J., Maharani, Z., Susrama, I. G., Indriana, I. H., & Kraugusteeliana',
        description:
          'Assessed hospital EMR cybersecurity posture using NIST CSF 2.0 Implementation Tiers (Tier 1 Partial through Tier 4 Adaptive) across all six core functions, formulating a 12-month roadmap toward Tier 3 (Repeatable).',
        tags: ['First Author', 'NIST CSF 2.0 Tiers', 'JSIA UPNVJ', '2025'],
        coverImage: '/assets/publications/pub-jsia.png',
        actions: [
          {
            label: 'Open DOI paper',
            url: 'https://doi.org/10.52958/jsia.v3i2.13257',
            primary: true
          }
        ]
      },
      {
        id: 'pub-seinasi',
        kind: 'National Conference Proceeding',
        title: 'Audit dan Rekomendasi Pengendalian Keamanan Sistem Rekam Medis Elektronik (RME) RS Radjak Salemba Menggunakan NIST Cybersecurity Framework',
        subtitle: 'SEINASI-KESI 2025 · Hotel Ibis Styles TB Simatupang, Jakarta',
        period: '2025',
        authors: 'Rahman, H. S. (First Author), Karnasyah, F. P., Manalu, R. J., Maharani, Z., & Kraugusteeliana',
        description:
          'Presented an end-to-end security control audit of RS Radjak Salemba EMR system on a 1–5 maturity scale at the SEINASI-KESI 2025 National Conference, identifying three urgent risk domains and structuring 12+ mitigation playbooks.',
        tags: ['First Author', 'Presenter', 'SEINASI-KESI 2025', 'Control Audit'],
        coverImage: '/assets/publications/pub-seinasi.jpg',
        actions: [
          {
            label: 'Read proceeding',
            url: 'https://drive.google.com/file/d/11qTR1KfQ3ilR2gCgjOAcVb8uYdLxhFuI/view?usp=sharing',
            primary: true
          }
        ]
      },
      {
        id: 'pub-jsimtek',
        kind: 'Peer-Reviewed Journal',
        title: 'Analisis dan Perancangan Sistem Informasi Reservasi Layanan Potong Rambut (Barbershop)',
        subtitle: 'J-SIMTEK: Jurnal Sistem Informasi, Manajemen dan Teknologi Informasi, 3(2), 136–159',
        period: '2025',
        authors: 'Rahman, H. S. (First Author), Alfariz, R. F., Naser, T. A., & Niqotaini, Z.',
        description:
          'Analyzed manual booking bottlenecks and designed a structured web-based barbershop reservation information system with UML modeling, workflow diagrams, and user interface prototypes.',
        tags: ['First Author', 'Systems Analysis', 'J-SIMTEK', '2025'],
        coverImage: '/assets/publications/pub-jsimtek.png',
        actions: [
          {
            label: 'Open DOI paper',
            url: 'https://doi.org/10.33020/jsimtek.v3i2.879',
            primary: true
          }
        ]
      },
      {
        id: 'pub-kohesi',
        kind: 'Peer-Reviewed Journal',
        title: 'Perancangan Dan Pemodelan Basis Data Untuk Sistem Informasi Reservasi Layanan Barbershop',
        subtitle: 'KOHESI: Jurnal Multidisiplin Saintek, 9(4)',
        period: '2025',
        authors: 'Naser, T. A., Alfariz, R. F., Rahman, H. S., & Niqotaini, Z.',
        description:
          'Designed and normalized the relational database schema, entity-relationship diagrams, and referential integrity rules supporting multi-branch barbershop reservation operations.',
        tags: ['Database Design', 'ERD Modeling', 'KOHESI', '2025'],
        coverImage: '/assets/publications/pub-kohesi.png',
        actions: [
          {
            label: 'Read journal article',
            url: 'https://cibangsa.com/index.php/kohesi/article/view/4749',
            primary: true
          }
        ]
      }
    ]
  },
  {
    id: 'web-dev',
    slug: 'web-dev',
    index: '04',
    label: 'WEB DEV',
    shortLabel: 'Web Dev',
    tagline: 'Full-stack platforms, POS systems & community web apps',
    description:
      'Production web applications designed and built end to end—combining clean React interfaces, operational audit trails, community workflows, and fast responsive deployments.',
    accentHex: '#22D3EE',
    doorColorDark: '#0C3547',
    doorColorLight: '#0E7490',
    spillRgb: '34, 211, 238',
    items: [
      {
        id: 'rasa-jawara',
        kind: 'Full-Stack Business Platform',
        title: 'Rasa Jawara — Storefront, Admin & POS Cashier System',
        subtitle: 'Live Production · E-Commerce & Financial Logging',
        period: '2025',
        description:
          'Architected an integrated business platform connecting a public souvenir storefront, inventory admin dashboard, and POS cashier module with automated receipt generation, financial logging, and traceable audit trails.',
        tags: ['JavaScript', 'POS System', 'Admin Dashboard', 'Audit Trails'],
        coverImage: '/assets/projects/rasa-jawara.jpg',
        actions: [
          {
            label: 'Visit live site',
            url: 'https://rasajawara.netlify.app/',
            primary: true
          },
          {
            label: 'Storefront repo',
            url: 'https://github.com/yurnszzz/RasaJawara',
            primary: false
          },
          {
            label: 'Admin repo',
            url: 'https://github.com/yurnszzz/Admin-Rasa-Jawara',
            primary: false
          }
        ]
      },
      {
        id: 'ngabers-al-quran',
        kind: 'Community Web Platform',
        title: 'Ngabers Al-Quran — Interactive Digital Worship Platform',
        subtitle: 'LDF UPNVJ · Live Netlify Deployment',
        period: '2025',
        description:
          'Built an interactive digital worship web platform featuring fair verse distribution for group Quran recitation, a Madani Mushaf reader, Hadith Arbain reference, and Al-Ma\'tsurat daily dhikr.',
        tags: ['React', 'Madani Mushaf', 'Hadith Arbain', 'Community'],
        coverImage: '/assets/projects/ngabers-al-quran.png',
        actions: [
          {
            label: 'Visit live site',
            url: 'https://ngabersalquran.netlify.app/',
            primary: true
          },
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/ngabers-al-quran',
            primary: false
          }
        ]
      },
      {
        id: 'mutabaah-yaumiyah',
        kind: 'Productivity Web App',
        title: 'Mutabaah Yaumiyah — Daily Worship Tracker',
        subtitle: 'Live Vercel Deployment · Responsive Web App',
        period: '2026',
        description:
          'A clean, distraction-free daily habit and worship tracking web application designed for consistency logging, progress reflection, and responsive mobile usage.',
        tags: ['JavaScript', 'Habit Tracker', 'Vercel', 'Responsive UI'],
        visualAccent: {
          code: 'MY-APP',
          label: 'Daily Tracker',
          metric: 'Live on Vercel',
          palette: ['#052136', '#0E5A7A', '#22D3EE']
        },
        actions: [
          {
            label: 'Visit live site',
            url: 'https://mutabaah-yaumiyah-ashen.vercel.app',
            primary: true
          },
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/Mutabaah-Yaumiyah',
            primary: false
          }
        ]
      },
      {
        id: 'plantagochi',
        kind: 'Gamified SaaS Concept',
        title: 'PLANTAGOCHI — Gamified Care Platform for Mini Succulents',
        subtitle: 'SaaS Platform · Physical-to-Digital Care Loop',
        period: '2026',
        description:
          'Interactive gamified SaaS concept built for mini cactus and succulent sellers ("Rawat Fisiknya, Level-Up Digitalnya"), turning real plant care milestones into engaging digital progression.',
        tags: ['JavaScript', 'SaaS', 'Gamification', 'Product Design'],
        visualAccent: {
          code: 'PLNT-01',
          label: 'SaaS Platform',
          metric: 'Gamified Care',
          palette: ['#062033', '#0F4C5C', '#38BDF8']
        },
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/PLANTAGOCHI',
            primary: true
          }
        ]
      },
      {
        id: 'temu-in',
        kind: 'Full-Stack PHP Web App',
        title: 'Temu.in — Structured Web Platform',
        subtitle: 'PHP Application · Backend & CRUD Workflows',
        period: '2025',
        description:
          'Server-rendered PHP web platform built to streamline discovery and structured record management with relational database integration and clean navigation.',
        tags: ['PHP', 'MySQL', 'Web Systems', 'CRUD'],
        visualAccent: {
          code: 'TEMU.IN',
          label: 'Web Platform',
          metric: 'PHP · Relational DB',
          palette: ['#0B1736', '#1B3A73', '#60A5FA']
        },
        actions: [
          {
            label: 'View repository',
            url: 'https://github.com/yurnszzz/Temu.in',
            primary: true
          }
        ]
      }
    ]
  }
];

export const STORY_CHAPTERS = [
  {
    id: 'ch-leads',
    year: '2026',
    period: 'Jan 2026 – Jun 2026',
    role: 'ITIL 4 Service Governance & Incident Management Lead',
    organization: 'UPNVJ — LPPMP & UPA TIK (LeADS Platform)',
    category: 'IT Service Governance',
    glowColor: '56, 189, 248',
    paragraphs: [
      'Evaluated Incident, Problem, and Service Level Management practices for the university e-learning platform (LeADS) serving 980+ active faculty members against ITIL 4 standards.',
      'Authored formal SLA (99.5% availability), OLA, and Underpinning Contracts alongside a 7-Step Continual Improvement (CSI) roadmap and GLPI, Prometheus, and Grafana escalation architecture.'
    ]
  },
  {
    id: 'ch-jsia',
    year: '2026',
    period: 'Dec 2025 – Early 2026',
    role: 'Lead IT Security Auditor (First Author) — NIST CSF 2.0 Tiers',
    organization: 'RS Radjak Salemba · JSIA UPNVJ Journal',
    category: 'IT Security Audit',
    glowColor: '96, 165, 250',
    paragraphs: [
      'Evaluated hospital EMR cybersecurity posture using NIST CSF 2.0 Implementation Tiers (Tier 1 Partial to Tier 4 Adaptive) across six core functions.',
      'Formulated a 12-month transformation roadmap toward Tier 3 (Repeatable). Published as First Author in Jurnal Sistem Informasi dan Aplikasi (JSIA UPNVJ).'
    ]
  },
  {
    id: 'ch-cobit',
    year: '2026',
    period: 'Dec 2025 – Jan 2026',
    role: 'IT Governance Audit Lead — COBIT 2019',
    organization: 'RS Radjak Salemba',
    category: 'IT Governance',
    glowColor: '34, 211, 238',
    paragraphs: [
      'Assessed IT governance capability levels across APO12, DSS02, and DSS05 using COBIT 2019 Design Factors, cascading Enterprise Goals to Alignment Goals.',
      'Constructed RACI decision matrices and recommended concrete controls for Mikrotik VPN connectivity, Windows Server antivirus enforcement, and automated offsite backups.'
    ]
  },
  {
    id: 'ch-seinasi',
    year: '2025',
    period: 'Oct 2025 – Nov 2025',
    role: 'First Author & Presenter — Security Control Audit',
    organization: 'SEINASI-KESI 2025 National Conference · Hotel Ibis Styles TB Simatupang',
    category: 'Conference Proceeding',
    glowColor: '129, 140, 248',
    paragraphs: [
      'Executed an end-to-end security control audit on the RS Radjak Salemba EMR system on a 1–5 maturity scale, distinct from the separate NIST Tiers journal study.',
      'Presented findings live at the SEINASI-KESI 2025 National Conference in Jakarta, highlighting three urgent risk domains (downtime, data leak, compliance) and 12+ mitigation playbooks.'
    ]
  },
  {
    id: 'ch-bso',
    year: '2025',
    period: 'Feb 2025 – Present',
    role: 'President',
    organization: 'BSO Ar-Risalah — Faculty of Computer Science, UPNVJ',
    category: 'Leadership & Governance',
    glowColor: '56, 189, 248',
    paragraphs: [
      'Direct strategic vision, operational risk management, and governance across 4 departments and 19 work programs inside the Faculty of Computer Science.',
      'Governed annual budget planning with automated spreadsheet tracking for real-time expense auditing, standardized digital archiving, and operational SOPs.'
    ]
  },
  {
    id: 'ch-vetratech',
    year: '2025',
    period: 'Aug 2025 – Nov 2025',
    role: 'Head of Competition Division (MHQ) — VETRATECH 2025',
    organization: 'UPN Veteran Jakarta',
    category: 'Event Leadership',
    glowColor: '96, 165, 250',
    paragraphs: [
      'Led end-to-end operational execution and risk control for a national-level Musabaqah Hifzil Quran (MHQ) competition under VETRATECH 2025.',
      'Managed timeline adherence, scoring integrity, contingency planning, and judge coordination with zero operational delays across national participants.'
    ]
  },
  {
    id: 'ch-origin',
    year: '2023',
    period: 'Feb 2023 – Apr 2023',
    role: 'Information Technology Intern & Academic Foundation',
    organization: 'Baitul Maal Islamic School · UPNVJ (GPA 3.91 / 4.00)',
    category: 'IT Administration',
    glowColor: '34, 211, 238',
    paragraphs: [
      'Administered institutional staff data across internal information systems, enforcing recordkeeping accuracy while supporting infrastructure and network maintenance.',
      'Built the foundation for Information Systems studies at UPN "Veteran" Jakarta, uniting governance discipline with analytical and software-building fluency.'
    ]
  }
];

export const CERTIFICATIONS = [
  {
    category: 'IBM SkillsBuild',
    badges: [
      {
        title: 'Build an AI Agent',
        issuer: 'IBM Credly',
        url: 'https://www.credly.com/badges/27a6b11c-919a-4147-b282-c1268e5f8b41/linked_in_profile'
      },
      {
        title: 'Code Generation & Optimization (IBM Granite)',
        issuer: 'IBM Credly',
        url: 'https://www.credly.com/badges/348cc932-eddb-414c-8bcf-dbd42757a085/linked_in_profile'
      },
      {
        title: 'Getting Started with Data',
        issuer: 'IBM Credly',
        url: 'https://www.credly.com/badges/3c564e16-9b5a-4f05-8e3d-dac44b83178c/public_url'
      },
      {
        title: 'Journey to Cloud — Transforming your Culture',
        issuer: 'IBM Credly',
        url: 'https://www.credly.com/badges/386647f6-f02e-4d5d-b3d8-bb0775dcbfdd/public_url'
      },
      {
        title: 'Data Literacy',
        issuer: 'IBM Credly',
        url: 'https://www.credly.com/badges/dd8132b9-f10a-4b4f-89b0-06e58436f09e/public_url'
      }
    ]
  },
  {
    category: 'Industry & Data Science Credentials',
    badges: [
      {
        title: 'IT Specialist in Data Analytics',
        issuer: 'Certiport',
        url: 'https://www.credly.com/badges/28dec9d6-5222-47eb-ba7f-4e333042cb0c'
      },
      {
        title: 'Data Science Beginner',
        issuer: 'VeteranTech KSM',
        url: 'https://drive.google.com/file/d/1BLxKgI14fHqKs3xVN4PBa2-EouzsMzAy/view?usp=drive_link'
      },
      {
        title: 'Data Science Basic',
        issuer: 'VeteranTech KSM',
        url: 'https://drive.google.com/file/d/1_HW5o0m69yaJEpJHj4q9onKk_jM_1F1d/view?usp=drive_link'
      }
    ]
  }
];

export const SKILLS = {
  frameworks: [
    'NIST CSF 2.0',
    'COBIT 2019',
    'ITIL 4',
    'OCTAVE Allegro',
    'Indeks KAMI (BSSN)',
    'NIST SP 800-30',
    'WebQual 4.0',
    'TOGAF 10 ADM',
    'ISO 27001 Principles'
  ],
  auditCompetencies: [
    'Control Testing',
    'Risk Assessment',
    'Gap Analysis',
    'Maturity Assessment (CMMI)',
    'SLA / OLA / UC Design',
    'Incident & Problem Management',
    'Business Impact Analysis (BIA)'
  ],
  exploratoryAnalytics: [
    'Data Integrity Auditing',
    'Log & Anomaly Analysis',
    'Python (Pandas, Scikit-learn)',
    'SQL (MySQL)',
    'Git & GitHub',
    'Excel Advanced Modeling',
    'React & Web Systems'
  ],
  languages: [
    'Indonesian (Native)',
    'English (Professional Working Proficiency)'
  ]
};
