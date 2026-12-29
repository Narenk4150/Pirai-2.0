import { HOMEPAGE_ASSETS } from './homepageAssets';

/**
 * Single source for industry content.
 * - Homepage bento (IndustriesSection) uses: id, title, icon/Icon, focusAreas[].title, outcomes[].title
 * - Industries page (/industries) uses everything.
 * Engineering and High Technology have no SVG asset yet, so they render a lucide icon (see `lucideIcon`).
 */
export const INDUSTRIES = [
  {
    id: 'bfsi',
    number: '01',
    title: 'BFSI',
    fullName: 'Banking, Financial Services & Insurance',
    icon: HOMEPAGE_ASSETS.industries.BFSI,
    summary:
      'Secure, compliant platforms that help banks, lenders and insurers modernize core operations without adding regulatory risk.',
    overview: [
      'Financial institutions operate under constant regulatory change, rising fraud sophistication and customer expectations set by digital-first competitors. Legacy core systems, siloed data and manual review processes make it hard to move quickly without increasing risk.',
      'Pirai builds digital banking, risk and compliance systems that are auditable by design. We modernize lending, onboarding and claims workflows, bring real-time intelligence to fraud and risk teams, and automate the reporting that regulators expect.',
    ],
    challenges: [
      'Manual compliance checks and reporting that slow down every product change',
      'Fraud patterns that evolve faster than rule-based detection systems',
      'Fragmented customer data across core banking, CRM and channel systems',
      'Legacy platforms that are expensive to maintain and hard to integrate',
    ],
    focusAreas: [
      {
        title: 'Digital Banking',
        description:
          'Customer onboarding, digital lending journeys and self-service channels built on modern, API-first architecture.',
      },
      {
        title: 'Risk Management',
        description:
          'Credit, operational and fraud risk models that surface exposure early and feed decisions in real time.',
      },
      {
        title: 'Regulatory Compliance',
        description:
          'Automated KYC/AML checks, audit trails and regulatory reporting that keep pace with changing rules.',
      },
    ],
    outcomes: [
      { title: 'Faster regulatory compliance', description: 'Automated checks and reporting shorten review and audit cycles.' },
      { title: 'Improved fraud detection', description: 'AI-assisted monitoring flags anomalies before losses occur.' },
      { title: 'Better customer experience', description: 'Faster onboarding and approvals across every channel.' },
      { title: 'More efficient financial operations', description: 'Less manual reconciliation and fewer hand-offs between teams.' },
    ],
    capabilities: ['Digital lending platforms', 'KYC & AML automation', 'Fraud analytics', 'Core system modernization', 'Regulatory reporting'],
  },
  {
    id: 'healthcare',
    number: '02',
    title: 'Healthcare',
    fullName: 'Healthcare & Life Sciences',
    icon: HOMEPAGE_ASSETS.industries.Healthcare,
    summary:
      'Connected clinical and operational systems that give care teams the right data at the right moment.',
    overview: [
      'Healthcare providers juggle clinical systems, scheduling, billing and patient records that rarely talk to one another. The result is duplicated work for staff, delays for patients and data that is difficult to trust or act on.',
      'Pirai designs integrated healthcare platforms that unify patient operations, streamline clinical workflows and make data accessible to the people who need it — while respecting the privacy and security standards the sector demands.',
    ],
    challenges: [
      'Disconnected EHR, lab, pharmacy and billing systems',
      'Administrative workload that takes time away from patient care',
      'Limited visibility into patient flow, capacity and outcomes',
      'Strict privacy and data-protection obligations on every integration',
    ],
    focusAreas: [
      { title: 'Clinical Systems', description: 'Integrations and workflow tools that connect EHRs, diagnostics and care pathways.' },
      { title: 'Patient Analytics', description: 'Dashboards and models that reveal trends in patient volume, risk and outcomes.' },
      { title: 'Care Coordination', description: 'Shared views of the patient journey across departments, providers and follow-up care.' },
      { title: 'Operational Efficiency', description: 'Scheduling, bed management and revenue-cycle automation that reduce bottlenecks.' },
    ],
    outcomes: [
      { title: 'Unified patient operations', description: 'One connected view of each patient across systems and teams.' },
      { title: 'Faster clinical workflows', description: 'Fewer manual steps between diagnosis, treatment and follow-up.' },
      { title: 'Better data accessibility', description: 'Clinicians and administrators find trusted data when they need it.' },
      { title: 'Improved patient experiences', description: 'Shorter waits, clearer communication and smoother care transitions.' },
    ],
    capabilities: ['EHR integration', 'Patient portals', 'Clinical workflow automation', 'Healthcare analytics', 'Secure data platforms'],
  },
  {
    id: 'telecom',
    number: '03',
    title: 'Telecom',
    fullName: 'Telecommunications',
    icon: HOMEPAGE_ASSETS.industries.Telecom,
    summary:
      'Intelligent network and customer operations that keep services running and subscribers satisfied.',
    overview: [
      'Telecom operators manage vast, complex networks while competing on price, reliability and customer experience. Incidents ripple quickly, billing errors erode trust and manual operations struggle to keep up with demand.',
      'Pirai helps operators automate network operations, gain real-time visibility into service health and use customer analytics to reduce churn — all on platforms that scale with traffic.',
    ],
    challenges: [
      'Slow incident detection and resolution across multi-vendor networks',
      'Billing complexity across plans, bundles and partners',
      'High churn and limited insight into customer behaviour',
      'Repetitive service tasks that still depend on manual effort',
    ],
    focusAreas: [
      { title: 'Network Operations', description: 'Monitoring, alerting and automated remediation for network events.' },
      { title: 'Customer Analytics', description: 'Usage, churn and lifetime-value insights that guide retention and offers.' },
      { title: 'Billing Systems', description: 'Accurate, flexible billing and revenue assurance for complex product catalogs.' },
      { title: 'Service Automation', description: 'Self-service provisioning and workflow automation for common requests.' },
    ],
    outcomes: [
      { title: 'Faster incident resolution', description: 'Earlier detection and guided remediation reduce downtime.' },
      { title: 'Improved network visibility', description: 'Real-time views of service health across the network.' },
      { title: 'Reduced operational overhead', description: 'Automation takes routine work off operations teams.' },
      { title: 'Better customer experience', description: 'Fewer outages, accurate bills and faster service.' },
    ],
    capabilities: ['Network monitoring (NOC) tools', 'Anomaly detection', 'Billing & revenue assurance', 'Churn analytics', 'Service orchestration'],
  },
  {
    id: 'retail',
    number: '04',
    title: 'Retail',
    fullName: 'Retail & Consumer',
    icon: HOMEPAGE_ASSETS.industries.Retail,
    summary:
      'Data-driven retail platforms that align inventory, demand and customer engagement across every channel.',
    overview: [
      'Retailers must predict what customers want, keep the right stock in the right place and deliver a consistent experience online and in store. Inaccurate forecasts and disconnected channels lead to stock-outs, overstock and lost sales.',
      'Pirai builds supply chain, forecasting and customer intelligence solutions that connect inventory to real demand and give merchandising, operations and marketing teams a shared, reliable picture.',
    ],
    challenges: [
      'Forecasts that miss seasonal shifts and local demand',
      'Inventory spread across stores, warehouses and marketplaces',
      'Customer data scattered across POS, e-commerce and loyalty systems',
      'Inconsistent experiences between online and in-store channels',
    ],
    focusAreas: [
      { title: 'Supply Chain', description: 'Replenishment, allocation and fulfilment workflows tuned to real demand.' },
      { title: 'Demand Forecasting', description: 'Machine-learning forecasts at product, store and channel level.' },
      { title: 'Customer Intelligence', description: 'Unified customer profiles, segmentation and personalization.' },
      { title: 'Omnichannel Commerce', description: 'Connected commerce platforms for web, mobile, store and marketplace.' },
    ],
    outcomes: [
      { title: 'Optimized inventory management', description: 'Less overstock and fewer stock-outs across locations.' },
      { title: 'Better demand forecasting', description: 'Plans grounded in data rather than last year’s guesswork.' },
      { title: 'Improved customer engagement', description: 'Relevant offers and experiences based on real behaviour.' },
      { title: 'More efficient retail operations', description: 'Streamlined processes from warehouse to checkout.' },
    ],
    capabilities: ['Forecasting models', 'Inventory optimization', 'Customer data platforms', 'Commerce integrations', 'Retail analytics'],
  },
  {
    id: 'manufacturing',
    number: '05',
    title: 'Manufacturing',
    fullName: 'Manufacturing & Industrial',
    icon: HOMEPAGE_ASSETS.industries.Manufacturing,
    summary:
      'Shop-floor intelligence that improves production visibility, quality and equipment reliability.',
    overview: [
      'Manufacturers face pressure to increase output and quality while controlling cost. Limited visibility into production, reactive maintenance and fragile supply chains lead to downtime, scrap and missed delivery dates.',
      'Pirai connects machines, MES and ERP data into actionable intelligence — enabling better production planning, earlier quality interventions and predictive maintenance that keeps lines running.',
    ],
    challenges: [
      'Limited real-time visibility into production status and throughput',
      'Quality issues discovered late in the process',
      'Unplanned equipment downtime from reactive maintenance',
      'Supply disruptions that are hard to anticipate',
    ],
    focusAreas: [
      { title: 'Production Planning', description: 'Capacity-aware planning and scheduling linked to live shop-floor data.' },
      { title: 'Quality Management', description: 'Inspection, defect tracking and root-cause analysis across lines.' },
      { title: 'Predictive Maintenance', description: 'Sensor and usage data used to predict failures before they happen.' },
      { title: 'Supply Chain', description: 'Material planning and supplier visibility that reduce disruption.' },
    ],
    outcomes: [
      { title: 'Improved production visibility', description: 'Live insight into output, bottlenecks and line performance.' },
      { title: 'Better quality management', description: 'Earlier detection of defects and their root causes.' },
      { title: 'Reduced equipment downtime', description: 'Maintenance planned around predicted failures.' },
      { title: 'More efficient supply chain operations', description: 'Materials and suppliers aligned with production plans.' },
    ],
    capabilities: ['AI-driven MRP', 'IoT & sensor integration', 'MES / ERP integration', 'Quality analytics', 'Predictive maintenance models'],
  },
  {
    id: 'engineering',
    number: '06',
    title: 'Engineering',
    fullName: 'Engineering & Construction',
    lucideIcon: 'DraftingCompass',
    summary:
      'Collaborative engineering environments that help teams plan, build and deliver projects faster.',
    overview: [
      'Engineering organizations coordinate large teams, complex designs and demanding timelines. Disconnected tools, on-premise infrastructure and manual workflows make it difficult to share work, scale compute and keep projects on schedule.',
      'Pirai modernizes engineering systems with cloud-ready infrastructure, collaboration platforms and workflow automation so teams spend less time on coordination and more on delivery.',
    ],
    challenges: [
      'Engineering data spread across disconnected tools and file shares',
      'Infrastructure that cannot scale for simulation and design workloads',
      'Poor visibility into project status, resources and dependencies',
      'Manual approval and review processes that delay delivery',
    ],
    focusAreas: [
      { title: 'Engineering Systems', description: 'Integration and modernization of design, PLM and engineering applications.' },
      { title: 'Project Collaboration', description: 'Shared workspaces, version control and review flows for distributed teams.' },
      { title: 'Cloud Infrastructure', description: 'Scalable, secure environments for compute-heavy engineering workloads.' },
      { title: 'Workflow Optimization', description: 'Automated approvals, hand-offs and reporting across the project lifecycle.' },
    ],
    outcomes: [
      { title: 'Improved project coordination', description: 'Everyone works from the same plan, data and status.' },
      { title: 'Scalable engineering environments', description: 'Compute and storage that grow with project demand.' },
      { title: 'Better resource utilization', description: 'Clear visibility into people, tools and capacity.' },
      { title: 'Faster project execution', description: 'Fewer delays from manual reviews and hand-offs.' },
    ],
    capabilities: ['PLM & design-tool integration', 'Cloud engineering workspaces', 'Project dashboards', 'Workflow automation', 'Document management'],
  },
  {
    id: 'high-technology',
    number: '07',
    title: 'High Technology',
    fullName: 'High Technology & Software',
    lucideIcon: 'Cpu',
    summary:
      'Scalable digital platforms and data capabilities that help technology companies innovate faster.',
    overview: [
      'Technology companies compete on speed of innovation and the reliability of their platforms. As products and user bases grow, architecture, data and delivery processes must scale without slowing teams down.',
      'Pirai partners with high-tech companies to build cloud-native platforms, accelerate product development and turn product and customer data into insight — with the engineering discipline needed to scale.',
    ],
    challenges: [
      'Platforms that struggle to scale with user growth',
      'Slow release cycles and growing technical debt',
      'Product and customer data that is hard to analyze',
      'Operational complexity across multiple clouds and services',
    ],
    focusAreas: [
      { title: 'Digital Platforms', description: 'Customer-facing and internal platforms built for reliability and growth.' },
      { title: 'Cloud Engineering', description: 'Cloud-native architecture, DevOps and platform engineering.' },
      { title: 'Product Development', description: 'End-to-end product engineering from discovery to release.' },
      { title: 'Data Analytics', description: 'Data platforms and analytics that turn usage into product decisions.' },
    ],
    outcomes: [
      { title: 'Faster product innovation', description: 'Shorter cycles from idea to production release.' },
      { title: 'Improved platform scalability', description: 'Architecture that handles growth without rework.' },
      { title: 'Better customer insights', description: 'Clear understanding of how customers use the product.' },
      { title: 'Streamlined digital operations', description: 'Automated delivery, monitoring and cost control.' },
    ],
    capabilities: ['Cloud-native architecture', 'Platform engineering & DevOps', 'Product engineering', 'Data platforms', 'Observability'],
  },
];

export const getIndustryById = (id) => INDUSTRIES.find((industry) => industry.id === id);

/** Map a menu label (e.g. "High Technology") to its id. */
export const getIndustryIdFromLabel = (label) =>
  INDUSTRIES.find((industry) => industry.title.toLowerCase() === String(label).toLowerCase())?.id;
