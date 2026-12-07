export const SOLUTIONS = [
  {
    id: 'intelligent-automation',
    aliases: ['ai-automation', 'ai-&-intelligent-automation'],
    navLabels: ['AI Automation', 'Intelligent Automation', 'AI & Intelligent Automation'],
    pill: 'Intelligent Automation',
    heroTitle: 'Turn Complex Operations Into',
    heroAccent: 'Intelligent Workflows',
    lead:
      'Pirai connects AI, workflows and enterprise systems to automate repetitive work and improve how teams operate.',
    primaryCta: 'Discuss Your Challenge',
    secondaryCta: 'Explore Capabilities',
    secondaryCtaTarget: 'cases',
    problem: {
      pill: 'The Enterprise Problem',
      titleBefore: 'Enterprise AI',
      titleAfter: ' is rarely limited by the model.',
      lead:
        'The harder problem is connecting intelligence to the systems, information and workflows that run the business.',
      image: '/images/Services/AI%20Automation/Enterprise%20Problem.png',
      items: [
        {
          number: '01',
          title: 'Fragmented information',
          body: 'Critical knowledge lives across documents, applications and disconnected systems.',
        },
        {
          number: '02',
          title: 'Manual workflows',
          body: 'Teams still move information between systems and make repetitive decisions manually.',
        },
        {
          number: '03',
          title: 'AI stuck in pilots',
          body: 'Proofs of concept demonstrate potential but struggle to become production systems.',
        },
        {
          number: '04',
          title: 'Context gaps',
          body: "Generic AI doesn't understand the organization's processes, policies and operational context.",
        },
        {
          number: '05',
          title: 'Trust & control',
          body: 'Enterprise automation needs governance, human oversight and predictable behavior.',
        },
      ],
    },
    methodology: {
      pill: 'How Pirai Works',
      titleBefore: 'One method,',
      titleAccent: 'Six disciplined stages.',
      lead:
        'The same repeatable sequence runs behind every engagement — from the first workflow map to a production rollout.',
      stages: [
        {
          number: '01',
          title: 'Understand',
          body: 'Map the workflow, users, data and decisions.',
        },
        {
          number: '02',
          title: 'Contextualize',
          body: 'Grounding models in enterprise reality.',
        },
        {
          number: '03',
          title: 'Reason',
          body: 'Apply the right AI models & intelligence.',
        },
        {
          number: '04',
          title: 'Act',
          body: 'Automate workflows and decisions.',
        },
        {
          number: '05',
          title: 'Govern',
          body: 'Keep humans, policies and controls in the loop.',
        },
        {
          number: '06',
          title: 'Learn',
          body: 'Measure outcomes and continuously improve.',
        },
      ],
    },
    pain: {
      pill: 'Operational Impact',
      titleBefore: "When intelligence can't move through the workflow,",
      titleAccent: 'the business pays for it.',
      lead:
        'Every gap above shows up on the balance sheet — in lost hours, missed deadlines, and stalled AI investment.',
    },
    painCards: [
      {
        title: 'Hours lost to manual work every week',
        icon: '/images/Services/AI%20Automation/Hours.svg',
      },
      {
        title: 'Handoffs slow delivery cycles.',
        icon: '/images/Services/AI%20Automation/Handoffs.svg',
      },
      {
        title: 'Scattered context delays delivery.',
        icon: '/images/Services/AI%20Automation/Scattered.svg',
      },
      {
        title: 'Budget spent on pilots that never ship',
        icon: '/images/Services/AI%20Automation/Budget.svg',
      },
    ],
    highlightCard: {
      brand: 'Pirai',
      body: 'We connect intelligence to the work itself.',
      cta: 'Discuss Your Challenge',
    },
    capabilities: {
      pill: 'Intelligent Enterprise',
      titleBefore: 'Five capabilities,',
      titleAccent: 'One platform.',
      lead: 'Everything below plugs into the same architecture — nothing here is a bolt-on integration.',
      numbered: true,
      interactive: true,
      items: [
        {
          title: 'AI Workflow Systems',
          body: 'Orchestrate multi-step processes with AI decisions, system actions and human approvals in one flow.',
        },
        {
          title: 'Document Intelligence',
          body: 'Extract, classify and route information from documents into the systems that need to act on it.',
        },
        {
          title: 'LLM Integrations',
          body: 'Connect large language models to enterprise data, tools and policies so answers stay grounded.',
        },
        {
          title: 'AI Agents',
          body: 'Deploy agents that monitor, decide and execute within clear operational boundaries.',
        },
        {
          title: 'Operational Automation',
          body: 'Automate repetitive operational work while keeping auditability and exception handling intact.',
        },
      ],
    },
    showcase: {
      pill: 'Intelligent Enterprise',
      titleBefore: 'Intelligence designed around',
      titleAccent: 'enterprise architecture.',
      titleYour: 'your',
      diagram: {
        illustration: '/images/Services/AI%20Automation/AI%20Enterprise.svg',
        // Visual top → bottom: matches top-down assemble (Inputs first, Outcomes last)
        left: [
          {
            title: 'Context',
            body: 'Knowledge bases, logic,\nand governance.',
          },
          {
            title: 'Workflow',
            body: 'Orchestration, rules,\nand human approvals.',
          },
          {
            title: 'Outcomes',
            body: 'Faster execution,\nless overhead.',
          },
        ],
        right: [
          {
            title: 'Inputs',
            body: 'Data, documents, APIs,\nand human entry.',
          },
          {
            title: 'Intelligence',
            body: 'LLMs, models,\nand AI agents.',
          },
          {
            title: 'Systems',
            body: 'ERP, CRM, and\noperational platforms.',
          },
        ],
      },
    },
    cases: {
      pill: 'Selected work',
      titleBefore: 'AI that works',
      titleAccent: 'beyond the prototype.',
      lead:
        'A sample of engagements across regulated industries — each one designed around the team that has to run it every day.',
      cta: 'View all case study',
    },
    architecture: {
      pill: 'The Full Stack',
      titleBefore: 'Pirai adapts AI to the enterprise',
      titleAccent: '— not the enterprise to AI.',
      lead: 'Five layers working together as one system — not five disconnected tools bolted onto the business.',
      layers: [
        {
          title: 'AI',
          icon: '/images/Services/AI%20Automation/AI.svg',
          items: ['LLMs', 'ML Models', 'AI Agents'],
        },
        {
          title: 'Data',
          icon: '/images/Services/AI%20Automation/Data.svg',
          items: ['Data Platforms', 'Vector Search', 'Knowledge Systems'],
        },
        {
          title: 'Integration',
          icon: '/images/Services/AI%20Automation/Integration.svg',
          items: ['APIs', 'Enterprise Applications', 'Event Systems'],
        },
        {
          title: 'Infrastructure',
          icon: '/images/Services/AI%20Automation/Infrastructure.svg',
          items: ['Cloud', 'Containers', 'DevOps'],
        },
        {
          title: 'Governance',
          icon: '/images/Services/AI%20Automation/Governance.svg',
          items: ['Security', 'Access Control', 'Human Approval'],
        },
      ],
    },
    caseStudyIds: ['insurance-claims', 'urban-cooperative-banks', 'predictive-quality'],
  },
  {
    id: 'enterprise-solutions',
    aliases: ['enterprise-engineering', 'enterprise-solutions'],
    navLabels: ['Enterprise Solutions', 'Enterprise Engineering'],
    pill: 'Enterprise Solutions',
    heroTitle: 'Engineering the systems',
    heroAccent: 'enterprises depend on.',
    lead:
      'Pirai designs, builds and modernizes enterprise applications — connecting platforms, data and workflows into systems that scale with the business.',
    challenges: {
      pill: 'The Engineering Challenges',
      titleBefore: 'Complex systems',
      titleAfter: ' can hold business growth back.',
      lead:
        'As technology ecosystems grow, disconnected platforms and legacy constraints can make change more difficult and operations harder to manage.',
      items: [
        {
          number: '01',
          title: 'Legacy Systems',
          body: 'Outdated technology can be difficult to maintain, extend and evolve.',
        },
        {
          number: '02',
          title: 'Disconnected Applications',
          body: 'Siloed systems create fragmented data and manual workarounds.',
        },
        {
          number: '03',
          title: 'Integration Complexity',
          body: 'Multiple platforms, APIs and third-party services must work together reliably.',
        },
        {
          number: '04',
          title: 'Scaling Limitations',
          body: 'Systems must evolve to support changing business needs and increasing complexity.',
        },
      ],
    },
    approach: {
      pill: 'Our Engineering Approach',
      titleBefore: 'From business',
      titleAccent: 'needs to resilient systems.',
      lead:
        'We take a business-aligned approach to engineering, combining deep technical expertise with domain understanding to design, build and modernize systems that are reliable, integrated and built for long-term growth.',
      cards: [
        {
          title: 'Business-Aligned Engineering',
          icon: '/images/Services/Enterprise Solutions/Business-Aligned Engineering.svg',
          body: 'Start with business goals, user needs and operational requirements.',
        },
        {
          title: 'Modern Architectures',
          icon: '/images/Services/Enterprise Solutions/Modern Architectures.svg',
          body: 'Design for maintainability, integration and future scalability.',
        },
        {
          title: 'End-to-End Partnership',
          icon: '/images/Services/Enterprise Solutions/End-to-End Partnership.svg',
          body: 'Support the journey from engineering strategy through delivery and ongoing improvement.',
        },
      ],
    },
    capabilities: {
      pill: 'Core Engineering Capabilities',
      titleBefore: 'Full-spectrum enterprise',
      titleAccent: 'engineering services.',
      lead: 'We deliver engineering services to build, integrate and modernize enterprise systems.',
      accentFirst: true,
      numbered: true,
      interactive: true,
      items: [
        {
          title: 'Full-Stack Development',
          body: 'Build modern web and mobile applications with robust back-end services.',
        },
        {
          title: 'Enterprise Application Development',
          body: 'Develop business applications designed around enterprise workflows and operations.',
        },
        {
          title: 'API & Systems Integration',
          body: 'Connect applications and services for seamless data exchange and end-to-end operations.',
        },
        {
          title: 'Legacy Modernization',
          body: 'Evolve existing platforms while minimizing disruption and improving performance and maintainability.',
        },
        {
          title: 'System Architecture',
          body: 'Design technical foundations that support reliability, integration and future growth.',
        },
      ],
    },
    architecture: {
      pill: 'Architecture & System Integration',
      placement: 'after-capabilities',
      titleBefore: 'Connected systems for a stronger,',
      titleAccent: 'more agile enterprise.',
      diagram: {
        src: '/images/Services/Enterprise Solutions/Architecture & System Integration.svg',
        width: 1222,
        height: 626,
        alt: 'Architecture diagram: user channels, the application layer, the data layer and infrastructure all connect through a central integration layer of APIs, middleware and connectors.',
      },
      layers: [
        { title: 'User Channels', items: ['Web / Mobile', 'Internal Tools', 'Partner Systems'] },
        { title: 'Application Layer', items: ['Enterprise Apps', 'Custom Applications', 'Third-Party Systems'] },
        { title: 'Integration Layer', items: ['APIs', 'Middleware', 'Connectors'] },
        { title: 'Data Layer', items: ['Operational Data', 'Analytic Data', 'External Data'] },
        { title: 'Infrastructure', items: ['Cloud', 'On-Premises', 'Hybrid'] },
      ],
    },
    process: {
      pill: 'From engineering strategy to delivery',
      titleBefore: 'A proven path to',
      titleAccent: 'enterprise impact.',
      lead: 'We follow a structured, collaborative process to take engineering projects from discovery to production.',
      steps: [
        { number: '01', title: 'Discover', body: 'Understand goals, users and requirements.' },
        { number: '02', title: 'Design', body: 'Grounding models in enterprise reality.' },
        { number: '03', title: 'Build', body: 'Develop, integrate and iterate.' },
        { number: '04', title: 'Test', body: 'Validate quality, performance & security.' },
        { number: '05', title: 'Deploy', body: 'Release to production safely.' },
        { number: '06', title: 'Evolve', body: 'Optimize, support and enhance.' },
      ],
    },
    cases: {
      pill: 'Selected work',
      titleBefore: 'AI that works',
      titleAccent: 'beyond the prototype.',
      lead:
        'A sample of engagements across regulated industries — each one designed around the team that has to run it every day.',
      cta: 'View all case study',
      placement: 'after-process',
    },
    ctaBanner: {
      title: 'Have an engineering',
      titleAccent: 'challenge to solve?',
      body: 'Tell us about your systems, integration needs or modernization goals. Let\u2019s explore the right engineering approach for your business.',
      className: 'cta-banner-section--enterprise',
    },
    outcomes: {
      pill: 'Business and Technical Outcome',
      titleBefore: 'Engineering outcomes',
      titleAccent: 'that last.',
      lead:
        'Our engineering approach aims to help enterprises operate more efficiently, adapt to change and create a strong foundation for future growth.',
      items: [
        {
          icon: '/images/Services/Enterprise Solutions/Operational efficiency.svg',
          title: 'Operational efficiency',
          body: 'Streamline workflows and reduce unnecessary system complexity.',
        },
        {
          icon: '/images/Services/Enterprise Solutions/Reliable systems.svg',
          title: 'Reliable systems',
          body: 'Build for maintainability, quality and dependable operations.',
        },
        {
          icon: '/images/Services/Enterprise Solutions/Connected operations.svg',
          title: 'Connected operations',
          body: 'Integrate applications and data across business processes.',
        },
        {
          icon: '/images/Services/Enterprise Solutions/Adaptable platforms.svg',
          title: 'Adaptable platforms',
          body: 'Create a foundation that can evolve with changing business needs.',
        },
      ],
    },
    caseStudyIds: ['insurance-claims', 'urban-cooperative-banks', 'predictive-quality'],
  },
  {
    id: 'cloud-platforms',
    v2Layout: true,
    aliases: ['cloud-platform-systems', 'cloud-&-platform-systems', 'cloud-&-platforms'],
    navLabels: ['Cloud Platforms', 'Cloud & Platform Systems', 'Cloud & Platform System'],
    pill: 'Cloud Platforms',
    heroTitle: 'Cloud platforms built to run the business',
    heroAccent: 'not just host it.',
    lead:
      'Plan, migrate and modernise your infrastructure with cloud, DevOps and database expertise. Pirai helps enterprises build secure, scalable platforms and keep critical systems running.',
    challenges: {
      pill: 'The Challenges',
      titleBefore: 'Growing systems',
      titleAfter: ' need more than infrastructure.',
      lead:
        'As applications and data grow, disconnected infrastructure and manual operations make it harder to scale, deliver and maintain reliability.',
      items: [
        {
          number: '01',
          title: 'Complex Cloud Environments',
          body: 'Managing workloads across multiple cloud platforms.',
        },
        {
          number: '02',
          title: 'Slow Software Delivery',
          body: 'Manual processes slow down development and releases.',
        },
        {
          number: '03',
          title: 'Legacy Database Systems',
          body: 'Modernising databases while protecting critical data.',
        },
        {
          number: '04',
          title: 'Limited Visibility',
          body: 'Keeping infrastructure and applications running smoothly.',
        },
      ],
    },
    whyMatters: {
      pill: 'Why It Matters',
      titleBefore: 'When infrastructure becomes complex,',
      titleAccent: 'operations feel it.',
      cards: [
        {
          title: 'Delivery Delays',
          icon: '/images/Services/Cloud Platforms/Delivery Delays.svg',
          body: 'Manual release processes make it difficult to maintain consistent software delivery.',
        },
        {
          title: 'Infrastructure Complexity',
          icon: '/images/Services/Cloud Platforms/Infrastructure Complexity.svg',
          body: 'Multiple cloud environments increase the effort required to manage systems and resources.',
        },
        {
          title: 'Migration Risk',
          icon: '/images/Services/Cloud Platforms/Migration Risk.svg',
          body: 'Critical data and applications need carefully planned transitions to maintain continuity.',
        },
        {
          title: 'Reduced Visibility',
          icon: '/images/Services/Cloud Platforms/Reduced Visibility.svg',
          body: 'Disconnected monitoring tools make it harder to identify and investigate operational issues.',
        },
      ],
    },
    approach: {
      pill: 'Our Approach',
      titleBefore: 'From cloud strategy to',
      titleAccent: 'reliable operations.',
      lead:
        'As applications and data grow, disconnected infrastructure and manual operations make it harder to scale, deliver and maintain reliability.',
      steps: [
        {
          number: '01',
          title: 'Assess & Plan',
          body: 'Evaluate existing infrastructure, workloads, dependencies and business requirements to define the right migration or modernisation roadmap.',
        },
        {
          number: '02',
          title: 'Design Target Platforms',
          body: 'Design the target cloud environment and plan workload, application and database transitions.',
        },
        {
          number: '03',
          title: 'Automate & Modernise',
          body: 'Introduce infrastructure automation, containerisation and CI/CD pipelines to establish repeatable delivery practices.',
        },
        {
          number: '04',
          title: 'Monitor & Optimise',
          body: 'Improve operational visibility through monitoring, infrastructure management, backup planning and ongoing optimisation.',
        },
      ],
    },
    capabilities: {
      pill: 'Core Engineering Capabilities',
      titleBefore: 'Everything your cloud',
      titleAccent: 'platform needs to evolve.',
      lead:
        'From initial cloud planning to infrastructure automation and database modernisation, Pirai supports the technology foundations behind enterprise applications.',
      accentFirst: true,
      numbered: true,
      interactive: true,
      items: [
        {
          title: 'Cloud Strategy & Migration',
          body: 'Cloud readiness assessment, infrastructure planning, workload migration and cloud adoption across public, private and hybrid environments.',
        },
        {
          title: 'Managed & Multi-Cloud Services',
          body: 'Cloud computing, storage, networking, security and management across cloud platforms.',
        },
        {
          title: 'DevOps & CI/CD Automation',
          body: 'Automated build, testing, integration and deployment processes to improve software delivery workflows.',
        },
        {
          title: 'Infrastructure as Code & Automation',
          body: 'Repeatable infrastructure provisioning, configuration management and deployment automation.',
        },
        {
          title: 'Database & Data Migration',
          body: 'Database assessment, schema compatibility, data replication, upgrades and migration planning across enterprise database environments.',
        },
        {
          title: 'Monitoring, Backup & Disaster Recovery',
          body: 'Infrastructure monitoring, application visibility, backup strategies, high availability and disaster recovery planning.',
        },
      ],
    },
    architecture: {
      pill: 'Connected Platform Architecture',
      placement: 'after-capabilities',
      titleBefore: 'One connected foundation',
      titleAccent: 'for modern enterprise operations.',
      lead:
        'Cloud infrastructure, application delivery and operational management work together to support dependable enterprise platforms.',
      diagram: {
        src: '/images/Services/Cloud Platforms/Connected Platform Architecture.svg',
        width: 1072,
        height: 537,
        animate: 'layers',
        alt: 'Four connected platform layers: Business Applications, Delivery & Automation, Cloud Infrastructure (AWS, Microsoft Azure, Google Cloud, hybrid) and Platform Operations.',
      },
      layers: [
        {
          title: 'Business Applications',
          items: ['Enterprise Application', 'Web Applications', 'Business Databases', 'APIs and Integrations'],
        },
        {
          title: 'Delivery & Automation',
          items: ['Source Control', 'CI/CD Pipelines', 'Automated Testing', 'Infrastructure as Code'],
        },
        {
          title: 'Platform Operations',
          items: ['Monitoring', 'Backup & Recovery', 'Security Controls', 'Cost Optimisation'],
        },
      ],
    },
    cases: {
      pill: 'Selected work',
      titleBefore: 'AI that works',
      titleAccent: 'beyond the prototype.',
      lead:
        'A sample of engagements across regulated industries — each one designed around the team that has to run it every day.',
      cta: 'View all case study',
    },
    caseStudyIds: ['insurance-claims', 'urban-cooperative-banks', 'predictive-quality'],
  },
  {
    id: 'data-intelligence',
    aliases: ['data-insights', 'data-&-intelligence', 'data-and-intelligence'],
    navLabels: ['Data & Insights', 'Data & Intelligence', 'Data Intelligence'],
    // Shares the refreshed section styling introduced on Cloud & Platform.
    v2Layout: true,
    pill: 'Data & Intelligence',
    heroTitle: 'Turn Business Data Into',
    heroAccent: 'Meaningful Intelligence.',
    lead:
      'Connect information across your business, uncover meaningful patterns and transform complex data into actionable insights that support better decisions.',
    primaryCta: 'Discuss Your Challenge',
    secondaryCta: 'Explore Capabilities',
    businessOutcomes: {
      pill: 'Business Problems',
      titleBefore: 'When data is disconnected,',
      titleAfter: 'decisions suffer.',
      lead:
        'Without a connected view of business data, leaders work with partial information and opportunities surface too late.',
      image: '/images/Services/Data and Intelligence/Business Outcomes.jpg',
      imageAlt: 'A business leader reviewing analytics dashboards on a large screen',
      items: [
        { title: 'Decisions on Partial Information', body: 'Leaders act without a complete view of performance.' },
        { title: 'Missed Opportunities', body: 'Emerging trends and risks surface too late to act on.' },
        { title: 'Misaligned Teams', body: 'Departments work from different numbers and priorities.' },
        { title: 'Planning Uncertainty', body: 'Budgets and targets rest on assumptions, not evidence.' },
        { title: 'Untapped Data Investments', body: 'Systems collect data that rarely turns into usable insight.' },
      ],
    },
    challenges: {
      pill: 'The Business Challenge',
      titleBefore: 'Making Sense of Complex',
      titleAfter: ' business data.',
      stacked: true,
      lead:
        'As organizations grow, business data becomes distributed across systems and teams. Without a connected view, understanding performance and identifying opportunities becomes difficult.',
      items: [
        { number: '01', title: 'Fragmented Business Information', body: 'Business information sits across disconnected platforms, making it difficult to build a complete picture.' },
        { number: '02', title: 'Limited Performance Visibility', body: 'Teams lack a unified view of important business and operational indicators.' },
        { number: '03', title: 'Unreliable Forecasting', body: 'Planning becomes challenging when historical trends and changing business conditions are not fully understood.' },
        { number: '04', title: 'Delayed Business Decisions', body: 'Limited access to relevant insights slows down decisions and responses to changing business needs.' },
      ],
    },
    approach: {
      pill: 'Our Approach',
      titleBefore: 'From business data to',
      titleAccent: 'meaningful intelligence.',
      lead:
        'As data spreads across systems and teams, turning it into insight leaders can trust takes a structured path from objectives to action.',
      steps: [
        { number: '01', title: 'Understand', body: 'Identify business objectives, information needs and the key questions that matter.' },
        { number: '02', title: 'Connect', body: 'Bring relevant information together to establish a more consistent view of business data.' },
        { number: '03', title: 'Analyze', body: 'Explore trends, patterns and performance indicators to uncover meaningful insights.' },
        { number: '04', title: 'Enable', body: 'Present insights through dashboards and reports that support better business decisions.' },
      ],
    },
    capabilities: {
      pill: 'Core Engineering Capabilities',
      titleBefore: 'Intelligence that drives',
      titleAccent: 'better operations.',
      stacked: true,
      lead:
        'Five capabilities that work on the same connected data, from understanding the past to shaping the next decision.',
      accentFirst: true,
      numbered: true,
      interactive: true,
      items: [
        { title: 'Business Analytics', body: 'Understand business performance, identify meaningful trends and uncover opportunities through data analysis.' },
        { title: 'Data Visualization', body: 'Translate complex information into clear visual reports that make insights easier to understand.' },
        { title: 'Predictive Forecasting', body: 'Use historical patterns and relevant data to support forward-looking business planning.' },
        { title: 'Operational Dashboards', body: 'Bring important business and operational indicators into a unified view for ongoing monitoring.' },
        { title: 'Decision Intelligence', body: 'Connect insights, business context and recommendations to support more informed decisions.' },
      ],
    },
    dataFlow: {
      pill: 'Intelligence Architecture',
      titleBefore: 'Connecting Data, Analytics',
      titleAccent: 'and Decisions.',
      accentFirst: true,
      lead:
        'A connected intelligence workflow transforms information from multiple sources into insights that business teams can understand and act on.',
      sources: ['ERP', 'CRM', 'Operational databases', 'Finance systems', 'Files & spreadsheets'],
      integration: { title: 'Connect, clean & unify', note: 'One consistent, trusted data layer' },
      analytics: ['Analytics', 'Forecasting', 'KPIs', 'Scenarios'],
      decisions: ['Planning', 'Resource allocation', 'Operational action'],
    },
    useCases: {
      pill: 'Business Use Cases',
      titleBefore: 'Intelligence Across',
      titleAccent: 'Business Functions.',
      lead:
        'From daily operations to boardroom planning, connected intelligence helps every function see clearly, plan ahead and act with confidence.',
      items: [
        { icon: '/images/Services/Data and Intelligence/Business Performance Monitoring.svg', title: 'Business Performance Monitoring', body: 'Track business indicators and understand performance across departments and functions.' },
        { icon: '/images/Services/Data and Intelligence/Revenue and Demand Forecasting.svg', title: 'Revenue and Demand Forecasting', body: 'Use historical business trends to support revenue planning and demand estimation.' },
        { icon: '/images/Services/Data and Intelligence/Operational Performance Analysis.svg', title: 'Operational Performance Analysis', body: 'Understand operational patterns, identify inefficiencies and monitor key performance indicators.' },
        { icon: '/images/Services/Data and Intelligence/Strategic Decision Support.svg', title: 'Strategic Decision Support', body: 'Bring relevant business insights together to support planning, prioritization and leadership decisions.' },
      ],
    },
    cases: {
      pill: 'Selected work',
      titleBefore: 'AI that works',
      titleAccent: 'beyond the prototype.',
      lead:
        'A sample of engagements across regulated industries — each one designed around the team that has to run it every day.',
      cta: 'View all case study',
    },
    ctaBanner: {
      title: 'Have an engineering',
      titleAccent: 'challenge to solve?',
      body: 'Tell us about your systems, integration needs or modernization goals. Let\u2019s explore the right engineering approach for your business.',
    },
    caseStudyIds: ['insurance-claims', 'urban-cooperative-banks', 'predictive-quality'],
  },
  {
    id: 'quality-reliability',
    aliases: ['quality-engineering', 'quality-&-reliability', 'quality-and-reliability', 'quality-reliability-engineering'],
    navLabels: ['Quality Engineering', 'Quality & Reliability', 'Quality & Reliability Engineering'],
    v2Layout: true,
    pill: 'Quality Engineering',
    heroTitle: 'Build Quality Into Every',
    heroAccent: 'Stage of Delivery.',
    lead:
      'Improve software quality, strengthen release confidence and deliver reliable digital experiences through intelligent testing and engineering practices.',
    primaryCta: 'Discuss Your Challenge',
    secondaryCta: 'Explore Capabilities',
    challenges: {
      pill: 'Business Problems',
      titleBefore: 'When quality slips,',
      titleAfter: ' the business feels it.',
      headingWidth: 900,
      lead:
        'Software quality issues rarely stay within engineering. They affect customers, costs and the pace at which the business can move.',
      items: [
        { number: '01', title: 'Slower Time to Market', body: 'Long validation cycles delay new features and updates.' },
        { number: '02', title: 'Rising Rework Costs', body: 'Defects found late add effort and stretch budgets.' },
        { number: '03', title: 'Customer Experience Risk', body: 'Unstable releases and slow applications erode user trust.' },
        { number: '04', title: 'Unpredictable Delivery', body: 'Unplanned issues make release dates hard to commit to.' },
      ],
    },
    moreChallenges: [
      {
        pill: 'Business Problems',
        titleBefore: 'Delivering quality,',
        titleAfter: ' at the speed of innovation.',
        headingWidth: 900,
        lead:
          'As software environments become more complex, maintaining quality across frequent releases, multiple platforms and changing requirements becomes increasingly challenging.',
        items: [
          { number: '01', title: 'Manual Testing Bottlenecks', body: 'Repetitive testing activities consume time and slow down validation cycles.' },
          { number: '02', title: 'Late Defect Detection', body: 'Issues discovered towards the end of development can increase rework and delivery effort.' },
          { number: '03', title: 'Unreliable Releases', body: 'Insufficient validation creates uncertainty around software stability and release readiness.' },
          { number: '04', title: 'Performance Under Pressure', body: 'Applications may experience performance issues when handling increased workloads and user activity.' },
        ],
      },
    ],
    whyMatters: {
      pill: 'Why It Matters',
      titleBefore: 'When infrastructure becomes complex,',
      titleAccent: 'operations feel it.',
      cards: [
        { title: 'Assess', icon: '/images/Services/Quality Engineering/Assess.svg', body: 'Understand application requirements, existing quality processes and testing needs.' },
        { title: 'Strategize', icon: '/images/Services/Quality Engineering/Strategize.svg', body: 'Define testing priorities, automation opportunities and quality objectives.' },
        { title: 'Validate', icon: '/images/Services/Quality Engineering/Validate.svg', body: 'Execute functional, automated and performance testing throughout development.' },
        { title: 'Optimize', icon: '/images/Services/Quality Engineering/Optimize.svg', body: 'Analyze results, address quality gaps and continuously improve release readiness.' },
      ],
    },
    capabilities: {
      pill: 'Our Capabilities',
      titleBefore: 'Engineering quality',
      titleAccent: 'beyond testing.',
      lead:
        'A connected set of quality engineering capabilities designed to improve software reliability, testing efficiency and release confidence.',
      accentFirst: true,
      numbered: true,
      interactive: true,
      items: [
        { title: 'Test Automation', body: 'Automate repetitive test scenarios to improve testing consistency and accelerate validation cycles.' },
        { title: 'AI-Assisted Quality Assurance', body: 'Apply AI-assisted testing approaches to support test creation, analysis and quality workflows.' },
        { title: 'Functional & Regression Testing', body: 'Validate application functionality and ensure existing features continue to work as software evolves.' },
        { title: 'Performance Engineering', body: 'Evaluate application performance, identify bottlenecks and assess system behavior under different workloads.' },
        { title: 'Release Reliability Engineering', body: 'Strengthen release readiness through structured validation, quality checks and continuous improvement.' },
      ],
    },
    pipeline: {
      pill: 'Engineering Workflow',
      titleBefore: 'From code validation to',
      titleAfter: 'confident releases.',
      lead:
        'Integrate quality checks throughout the software delivery lifecycle to identify issues early and improve release reliability.',
      stages: [
        { title: 'Development', body: 'Code changes and feature development.', tags: ['Code', 'Features'] },
        { title: 'Continuous Testing', body: 'Automated test execution and functional validation.', tags: ['Automated', 'Functional'] },
        { title: 'Quality Analysis', body: 'Defect identification, regression checks and performance evaluation.', tags: ['Defects', 'Perf', 'Regression'], highlight: true },
        { title: 'Release Validation', body: 'Final quality checks and release readiness assessment.', tags: ['Checks', 'Readiness'] },
        { title: 'Continuous Improvement', body: 'Review results and strengthen future testing cycles.', tags: ['Review', 'Improve'] },
      ],
      loopLabel: 'Feedback into the next cycle',
    },
    useCases: {
      pill: 'Industry Use Cases',
      titleBefore: 'Quality engineering',
      titleAccent: 'across industries.',
      accentFirst: true,
      variant: 'large',
      lead: 'Quality engineering applied to the systems each industry depends on most.',
      items: [
        { icon: '/images/Services/Quality Engineering/Banking.svg', title: 'Banking', body: 'Validate core banking, payment and customer journeys across channels.' },
        { icon: '/images/Services/Quality Engineering/FinTech.svg', title: 'FinTech', body: 'Test transaction flows, integrations and APIs for accuracy and stability.' },
        { icon: '/images/Services/Quality Engineering/Healthcare & Insurance.svg', title: 'Healthcare & Insurance', body: 'Verify claims, policy and patient workflows against business rules.' },
        { icon: '/images/Services/Quality Engineering/Retail.svg', title: 'Retail', body: 'Keep storefronts, checkout and inventory systems stable during peak demand.' },
        { icon: '/images/Services/Quality Engineering/Telecom.svg', title: 'Telecom', body: 'Validate CRM, billing and self-service platforms at scale.' },
        { icon: '/images/Services/Quality Engineering/High Technology.svg', title: 'High Technology', body: 'Build automated testing into fast-moving product release cycles.' },
      ],
    },
    cases: {
      pill: 'Selected work',
      titleBefore: 'AI that works',
      titleAccent: 'beyond the prototype.',
      lead:
        'A sample of engagements across regulated industries — each one designed around the team that has to run it every day.',
      cta: 'View all case study',
    },
    ctaBanner: {
      title: 'Have an engineering',
      titleAccent: 'challenge to solve?',
      body: 'Tell us about your systems, integration needs or modernization goals. Let\u2019s explore the right engineering approach for your business.',
    },
    caseStudyIds: ['insurance-claims', 'urban-cooperative-banks', 'predictive-quality'],
  },
  {
    id: 'cto-as-a-service',
    aliases: ['cto-service', 'cto-as-service', 'cto'],
    navLabels: ['CTO as a Service', 'CTO as Service'],
    v2Layout: true,
    pill: 'CTO as a Service',
    heroTitle: 'Technology Leadership That',
    heroAccent: 'Moves Your Business Forward.',
    lead:
      'Make confident technology decisions with experienced technical leadership. Align your technology strategy, architecture and engineering teams with your business goals.',
    primaryCta: 'Discuss Your Challenge',
    secondaryCta: 'Explore Capabilities',
    challenges: {
      pill: 'Business Problems',
      titleBefore: 'Without technology leadership,',
      titleAfter: ' growth stalls.',
      headingWidth: 900,
      lead:
        'When technology direction is unclear, investments drift, risks build up and engineering falls out of step with the business.',
      items: [
        { number: '01', title: 'Spend Without Direction', body: 'Technology investments lack a clear link to business goals.' },
        { number: '02', title: 'Technology Holding Back Growth', body: 'Systems limit, rather than enable, new products and markets.' },
        { number: '03', title: 'Costly Wrong Decisions', body: 'Platform and architecture choices prove hard to reverse.' },
        { number: '04', title: 'Leadership Gaps', body: 'Teams lack senior technical guidance at critical moments.' },
      ],
    },
    moreChallenges: [
      {
        pill: 'Operational Challenges',
        titleBefore: 'Growing businesses',
        titleAfter: ' need strong technology leadership.',
        headingWidth: 860,
        lead:
          'As organizations scale, technology decisions become more complex. Without clear technical leadership, businesses can struggle to align engineering investments with their strategic goals.',
        items: [
          { number: '01', title: 'No Clear Technology Roadmap', body: 'Decisions are reactive, with no long-term direction.' },
          { number: '02', title: 'Increasing Technical Complexity', body: 'More systems and choices make architecture harder.' },
          { number: '03', title: 'Engineering Team Misalignment', body: 'Development priorities drift from business goals.' },
          { number: '04', title: 'Rising Technology Costs and Risks', body: 'Unplanned spend and technical debt add long-term cost.' },
        ],
      },
    ],
    approach: {
      pill: 'Our Approach',
      titleBefore: 'From technology challenges',
      titleAccent: 'to strategic direction.',
      lead: 'We work with leaders and engineering teams to set direction and guide execution.',
      steps: [
        { number: '01', title: 'Assess', body: 'Review systems, investments, teams and business goals.' },
        { number: '02', title: 'Strategize', body: 'Set priorities, architecture direction and a practical roadmap.' },
        { number: '03', title: 'Guide', body: 'Lead architecture and engineering decisions.' },
        { number: '04', title: 'Evolve', body: 'Review progress and keep technology aligned with growth.' },
      ],
    },
    capabilities: {
      pill: 'Our Capabilities',
      titleBefore: 'Strategic leadership',
      titleAccent: 'across your technology ecosystem.',
      lead: 'Business strategy and engineering expertise, brought together.',
      headingWidth: 740,
      accentFirst: true,
      numbered: true,
      interactive: true,
      items: [
        { title: 'Technology Strategy & Roadmap', body: 'Priorities and a roadmap tied to business objectives.' },
        { title: 'Architecture & Technical Advisory', body: 'Architecture decisions, technology selection and scalable design.' },
        { title: 'Technology Governance & Risk', body: 'Technical oversight, risk evaluation and investment guidance.' },
        { title: 'Digital Transformation Advisory', body: 'Modernize systems and adopt emerging technologies.' },
        { title: 'Engineering Team Leadership', body: 'Engineering direction, standards and team alignment.' },
      ],
    },
    framework: {
      pill: 'Leadership Framework',
      titleBefore: 'Connecting business strategy',
      titleAfter: 'with technology execution.',
      lead: 'Link business priorities, technology decisions and engineering delivery.',
      levels: [
        { title: 'Business Vision', body: 'Goals, challenges and growth priorities.', icon: '/images/Services/CTO as a Service/Business Vision.svg' },
        { title: 'Technology Strategy', body: 'Objectives turned into initiatives and roadmaps.', icon: '/images/Services/CTO as a Service/Technology Strategy.svg' },
        { title: 'Architecture & Governance', body: 'Standards and decision frameworks.', icon: '/images/Services/CTO as a Service/Architecture & Governance.svg' },
        { title: 'Engineering Execution', body: 'Teams delivering against business priorities.', icon: '/images/Services/CTO as a Service/Engineering Execution.svg' },
        { title: 'Continuous Alignment', body: 'Direction adapted as business needs evolve.', icon: '/images/Services/CTO as a Service/Continuous Alignment.svg' },
      ],
    },
    useCaseTabs: {
      pill: 'Business Use Cases',
      titleBefore: 'Intelligence Across',
      titleAccent: 'Business Functions.',
      lead:
        'From daily operations to boardroom planning, connected intelligence helps every function see clearly, plan ahead and act with confidence.',
      helpLabel: 'How We Help',
      items: [
        { title: 'Startups & Growing Businesses', points: ['Technology foundations', 'Early architecture decisions', 'Engineering investment planning'] },
        { title: 'Digital Transformation', points: ['Structured technology roadmap', 'System modernization', 'Operational improvement'] },
        { title: 'Technology Modernization', points: ['Existing system assessment', 'Architecture improvement', 'Infrastructure upgrades'] },
        { title: 'Engineering Scale-Up', points: ['Engineering practices', 'Technical direction', 'Team alignment'] },
      ],
    },
    cases: {
      pill: 'Selected work',
      titleBefore: 'AI that works',
      titleAccent: 'beyond the prototype.',
      lead:
        'A sample of engagements across regulated industries — each one designed around the team that has to run it every day.',
      cta: 'View all case study',
    },
    ctaBanner: {
      title: 'Have an engineering',
      titleAccent: 'challenge to solve?',
      body: 'Tell us about your systems, integration needs or modernization goals. Let’s explore the right engineering approach for your business.',
    },
    caseStudyIds: ['insurance-claims', 'urban-cooperative-banks', 'predictive-quality'],
  },
];

export function getSolutionById(slug) {
  if (!slug) return null;
  const normalized = slug.toLowerCase();
  return (
    SOLUTIONS.find(
      (solution) =>
        solution.id === normalized ||
        solution.aliases?.includes(normalized) ||
        solution.navLabels.some((label) => label.toLowerCase().replace(/\s+/g, '-') === normalized)
    ) || null
  );
}

export function getSolutionIdFromLabel(label) {
  if (!label) return null;
  const match = SOLUTIONS.find((solution) =>
    solution.navLabels.some((item) => item.toLowerCase() === label.toLowerCase())
  );
  return match?.id || null;
}
