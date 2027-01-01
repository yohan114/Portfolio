export type ProjectCategory = "Software & ERP" | "Mechanical & CAD";

export type ProjectFilter = "All" | ProjectCategory;

export interface NavItem {
  label: string;
  href: string;
}

export interface KpiStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  code: string;
}

export interface ErpModuleMetric {
  label: string;
  value: string;
}

export interface MediaSlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface ErpModule {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  systemName: string;
  summary: string;
  impactBadge: string;
  metrics: ErpModuleMetric[];
  highlights: string[];
  stack: string[];
  gallery: MediaSlide[];
}

export interface ArchitectureNode {
  id: string;
  moduleId: string;
  code: string;
  title: string;
  subtitle: string;
  outputs: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  organization: string;
  category: ProjectCategory;
  impactMetric: string;
  summary: string;
  tags: string[];
  gallery?: MediaSlide[];
}

export interface ArchiveDomain {
  label: string;
  count: string;
  highlights: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  focus: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  shortInstitution: string;
  period: string;
  status: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ContactLinks {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  cvPath: string;
  location: string;
}

export interface EngineeringMethod {
  id: string;
  area: string;
  title: string;
  summary: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    shortName: string;
    headline: string;
    subheadline: string;
    currentRoleSummary: string;
    educationSummary: string;
    siteTitle: string;
    siteDescription: string;
  };
  navigation: NavItem[];
  hero: {
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    kpis: KpiStat[];
  };
  engineeringMethods: {
    title: string;
    subtitle: string;
    items: EngineeringMethod[];
  };
  erpCaseStudy: {
    sectionCode: string;
    title: string;
    subtitle: string;
    masterIdentityLabel: string;
    masterIdentityCode: string;
    masterIdentityDescription: string;
    modules: ErpModule[];
    architectureNodes: ArchitectureNode[];
  };
  projects: {
    sectionCode: string;
    title: string;
    subtitle: string;
    filters: ProjectFilter[];
    items: ProjectItem[];
    archiveNote: {
      heading: string;
      summary: string;
      domains: ArchiveDomain[];
    };
  };
  experience: {
    sectionCode: string;
    title: string;
    subtitle: string;
    workHistory: ExperienceItem[];
    education: EducationItem[];
    certifications: CertificationItem[];
  };
  skills: {
    sectionCode: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  contact: ContactLinks;
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Yohan Madusanka",
    shortName: "YM",
    headline: "Mechanical Engineering Technologist",
    subheadline:
      "I maintain heavy-machinery fleets using reliability, maintenance planning and Lean methods, and I build the software that puts those methods to work every day.",
    currentRoleSummary:
      "Assistant Mechanical Engineer — Edward and Christie Group",
    educationSummary: "BIT (UCSC) · NDT Mechanical Engineering (ITUM)",
    siteTitle:
      "Yohan Madusanka | Mechanical Engineering Technologist",
    siteDescription:
      "Portfolio of Yohan Madusanka, Mechanical Engineering Technologist: heavy-machinery maintenance, reliability analysis, Lean methods, SolidWorks CAD and FEA, and in-house maintenance software.",
  },
  navigation: [
    { label: "Methods", href: "#methods" },
    { label: "Projects", href: "#projects" },
    { label: "ERP System", href: "#erp-case-study" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    primaryCta: {
      label: "See Engineering Methods",
      href: "#methods",
    },
    secondaryCta: {
      label: "Download CV (PDF)",
      href: "/cv/Yohan_Madusanka_CV.pdf",
    },
    kpis: [
      {
        id: "fleet-assets",
        code: "KPI-01",
        value: "500+",
        label: "Vehicles & Machines",
        detail: "Planned and breakdown maintenance across the fleet",
      },
      {
        id: "drawings",
        code: "KPI-02",
        value: "20+",
        label: "Engineering Drawings",
        detail: "SolidWorks and AutoCAD drawings to ISO standards at Michelin",
      },
      {
        id: "safety",
        code: "KPI-03",
        value: "0",
        label: "Safety Incidents",
        detail: "Four contractor teams coordinated over six months",
      },
      {
        id: "job-cards",
        code: "KPI-04",
        value: "~3,100",
        label: "Job Cards Digitised",
        detail: "Maintenance history and cost recorded for each machine",
      },
    ],
  },
  engineeringMethods: {
    title: "Engineering Methods I Put Into Practice",
    subtitle:
      "These methods run inside the maintenance system I built at Edward and Christie Group. Each one turns workshop records into an engineering decision.",
    items: [
      {
        id: "preventive-maintenance",
        area: "Maintenance",
        title: "Preventive maintenance planning",
        summary:
          "Services are planned by running hours or kilometres, on 250, 500, 1,000, 2,000 and 4,000 hour steps. Due dates are projected from how hard each machine is working.",
      },
      {
        id: "reliability",
        area: "Reliability",
        title: "MTBF, downtime and utilisation",
        summary:
          "For each machine, the system works out the average running time between repairs, the days lost to breakdowns and how much the machine is used.",
      },
      {
        id: "opportunistic",
        area: "Maintenance",
        title: "Service during breakdown",
        summary:
          "When a machine is already stopped for repair, the plan flags any service due soon, so both jobs can be done in one stop.",
      },
      {
        id: "fuel-analysis",
        area: "Energy",
        title: "Fuel consumption analysis",
        summary:
          "Actual L/hr or km/L is compared with the expected range for each machine. Sudden spikes, meter rollbacks and fuel issued on breakdown days are flagged.",
      },
      {
        id: "tank-reconciliation",
        area: "Energy",
        title: "Tank dip reconciliation",
        summary:
          "Physical dipstick readings are compared with the calculated tank balance, and differences above a set limit are raised for checking.",
      },
      {
        id: "mistake-proofing",
        area: "Lean",
        title: "Mistake-proofing (Poka-Yoke)",
        summary:
          "A job card cannot be closed until every part, litre of oil and labour hour has a price, so incomplete costs never reach the reports.",
      },
      {
        id: "pareto",
        area: "Lean",
        title: "Pareto and ABC analysis",
        summary:
          "Filters, consumables and machines are ranked by yearly spend with a cumulative percentage, which shows the few items that drive most of the cost.",
      },
      {
        id: "life-cycle-cost",
        area: "Costing",
        title: "Cost of ownership per machine",
        summary:
          "Labour, parts, oil, outside repairs and fuel are added up for each machine and divided by its running hours or kilometres.",
      },
      {
        id: "inventory-control",
        area: "Inventory",
        title: "Inventory control",
        summary:
          "Stock is valued at weighted average cost. Orders, receipts and bills are matched, and days of cover show when lubricants need reordering.",
      },
    ],
  },
  erpCaseStudy: {
    sectionCode: "SYS-01 // FLAGSHIP ARCHITECTURE",
    title: "The Maintenance System Behind the Methods",
    subtitle:
      "Job cards, stores, fuel and billing used to sit in separate paper books and spreadsheets. I designed, built and deployed one system with three modules that share a single machine ID.",
    masterIdentityLabel: "Master Machine Registry",
    masterIdentityCode: "PRIMARY KEY: machine_id",
    masterIdentityDescription:
      "One shared asset ID connecting maintenance, fuel billing, and hydraulic repair costs.",
    modules: [
      {
        id: "workshop-one",
        code: "MOD-01",
        tabLabel: "Workshop & Stores",
        title: "Workshop & Stores Management",
        systemName: "WorkshopOne",
        summary:
          "Replaced paper books with one record of every job, part, service and cost for each machine.",
        impactBadge: "Service planning · Job costing",
        metrics: [
          { label: "Machine Records", value: "1,245" },
          { label: "MRNs Processed", value: "4,364" },
          { label: "Service Records", value: "1,603" },
          { label: "Monthly Cost Pack", value: "14-Sheet Auto" },
        ],
        highlights: [
          "Service plans and filter kits worked out from each machine's meter readings and service history.",
          "Job cards that close only when all parts and labour are priced, with the final cost then frozen.",
          "Annual reports with MTBF, downtime, ABC analysis and cost per running hour.",
        ],
        stack: [
          "Node.js & Express",
          "PostgreSQL 16",
          "Socket.IO",
          "ExcelJS",
          "RBAC + TOTP 2FA",
        ],
        gallery: [
          {
            src: "/images/erp-job-cards.webp",
            alt: "WorkshopOne Job Cards Lifecycle Monitor showing approval counts and closure blockers",
            title: "Job Cards Lifecycle",
            caption:
              "Tracks job approvals, floor execution, and missing-price closure blockers.",
          },
          {
            src: "/images/erp-stores-pipeline.webp",
            alt: "WorkshopOne Stores and Warehouse Pipeline showing MRN, GRN, issue, and transfer queues",
            title: "Stores & MRN Pipeline",
            caption:
              "Monitors MRN requests, unpriced GRNs, ready-to-issue parts, and site transfers.",
          },
        ],
      },
      {
        id: "fuel-system-v2",
        code: "MOD-02",
        tabLabel: "Fuel, Hire & Billing",
        title: "Fuel, Hire & Client Billing",
        systemName: "Fuel System V2",
        summary:
          "Measures fuel use for each machine and tank, and checks it against meter readings before a client is billed.",
        impactBadge: "L/hr · km/L · Tank dips",
        metrics: [
          { label: "Machines Covered", value: "770" },
          { label: "Fuel Issues Logged", value: "13,691" },
          { label: "Client Tax Bills", value: "704" },
          { label: "Active Rate Cards", value: "564" },
        ],
        highlights: [
          "Dipstick readings compared with calculated balances for site tanks and mobile bowsers.",
          "Fuel use per hour or kilometre compared with the expected range for that machine.",
          "Checks that flag meter rollbacks, sudden spikes and fuel issued on breakdown days.",
        ],
        stack: [
          "Next.js & TypeScript",
          "Prisma",
          "SSCL & VAT billing",
        ],
        gallery: [
        ],
      },
      {
        id: "hydraulic-hose",
        code: "MOD-03",
        tabLabel: "Hydraulic Hose Billing",
        title: "Hydraulic Hose Repair Billing",
        systemName: "Hydraulic Hose Module",
        summary:
          "Records hose repairs, the fittings used and the cost of each job against the machine it was made for.",
        impactBadge: "Stock · Costing · Invoicing",
        metrics: [
          { label: "Stock Valuation", value: "Weighted Avg" },
          { label: "Purchase Check", value: "3-Way Match" },
          { label: "Billing Workflow", value: "Single-Action" },
          { label: "Accounting", value: "Double-Entry GL" },
        ],
        highlights: [
          "Single-action invoicing paired with automatic stock deduction and reorder alerts.",
          "Freight and duty shared across received items, so stock carries its true cost.",
          "Every hose job links directly to the master machine ID for machine cost history.",
        ],
        stack: [
          "Single-Action Invoicing",
          "Atomic Stock Deduction",
          "Double-Entry GL",
          "Reorder Alerts",
        ],
        gallery: [
          {
            src: "/images/erp-hydraulic-shop.webp",
            alt: "Hydraulic Hose Shop and Smart Billing overview showing low-stock BSP fitting alerts and billing ledger",
            title: "Hydraulic Hose Terminal",
            caption:
              "Crimping jobs, low-stock fitting alerts, smart invoicing, and double-entry ledger.",
          },
          {
            src: "/images/erp-workshop-dashboard.webp",
            alt: "Unified Workshop Operations Dashboard with quick actions, approvals, and job pipeline",
            title: "Operations Dashboard",
            caption:
              "Central console for quick job actions, approvals, and stores status.",
          },
        ],
      },
    ],
    architectureNodes: [
      {
        id: "arch-workshop",
        moduleId: "workshop-one",
        code: "MOD-01",
        title: "WorkshopOne",
        subtitle: "1,245 Machines · 4,364 MRNs",
        outputs: ["Service Planning & MTBF", "Job-Card Price Locking"],
      },
      {
        id: "arch-fuel",
        moduleId: "fuel-system-v2",
        code: "MOD-02",
        title: "Fuel System V2",
        subtitle: "770 Machines · 13,691 Issues",
        outputs: ["Fuel Consumption Analysis", "Tank Dip Reconciliation"],
      },
      {
        id: "arch-hose",
        moduleId: "hydraulic-hose",
        code: "MOD-03",
        title: "Hydraulic Hose Billing",
        subtitle: "Stock · Costing · Invoicing",
        outputs: ["Weighted Average Cost", "Three-Way Matching"],
      },
    ],
  },
  projects: {
    sectionCode: "PRJ-02 // SELECTED ENGINEERING & SOFTWARE WORK",
    title: "Engineering & Software Projects",
    subtitle:
      "Verified industrial CAD assemblies, SolidWorks FEA stress simulations, Edge AI predictive maintenance prototypes, and full-stack enterprise database systems.",
    filters: ["All", "Mechanical & CAD", "Software & ERP"],
    items: [
      {
        id: "iso-fire-safety-layouts",
        code: "PRJ-001",
        title: "ISO Fire Safety Layouts, 3D Plant CAD & Structural FEA",
        organization: "Michelin Lanka (Pvt) Ltd",
        category: "Mechanical & CAD",
        impactMetric: "100% ISO · 336 CAD Assets",
        summary:
          "Led technical drawing and 3D SolidWorks design for plant fire-safety canopies, control room container enclosures, stainless cable tray assemblies, and static FEA validation of AC mounting brackets (0.833 mm max URES displacement; 125.6 MPa max von Mises stress).",
        tags: [
          "SolidWorks 3D",
          "AutoCAD A2 Sheets",
          "SolidWorks FEA",
          "100% ISO Compliance",
        ],
        gallery: [
          {
            src: "/images/cad-michelin-fire-drawing.webp",
            alt: "A2 engineering drawing of CMP Fire Project full assembly with canopy drawn by Yohan Madusanka",
            title: "CMP Fire Project — A2 Blueprint",
            caption:
              "Isometric A2 engineering drawing for the plant fire-safety control area and structural canopy assembly (Scale 1:10).",
          },
          {
            src: "/images/cad-michelin-container-3d.webp",
            alt: "SolidWorks 3D isometric model of the CPD container box control office assembly",
            title: "Control Room Container 3D CAD",
            caption:
              "Full 3D SolidWorks isometric assembly of the modified steel container control room with glazing, AC unit, cable trunking, and workstation layout.",
          },
          {
            src: "/images/cad-michelin-cable-tray.webp",
            alt: "Stainless steel cable tray support assembly engineering drawing",
            title: "Cable Tray Support Assembly",
            caption:
              "Stainless steel cable tray routing and support assembly drawing engineered for safe plant fire-alarm and power conduit distribution.",
          },
          {
            src: "/images/cad-ac-bracket-fea-displacement.webp",
            alt: "SolidWorks Static FEA displacement contour plot of AC mounting bracket showing 0.833 mm max deflection",
            title: "AC Bracket FEA — Displacement",
            caption:
              "SolidWorks Simulation static displacement analysis (URES max 0.833 mm; equivalent strain max 2.75e-04) verifying structural rigidity under load.",
          },
          {
            src: "/images/cad-ac-bracket-fea-stress.webp",
            alt: "SolidWorks Static FEA von Mises stress contour plot of AC mounting bracket showing 125.6 MPa max stress",
            title: "AC Bracket FEA — von Mises Stress",
            caption:
              "Static nodal von Mises stress distribution (max 1.256e+08 N/m² vs 2.068e+08 N/m² yield strength) a safety factor of about 1.65 on yield.",
          },
        ],
      },
      {
        id: "vbelt-predictive-iot",
        code: "PRJ-002",
        title: "Smart V-Belt Predictive Maintenance (IoT + Edge AI)",
        organization: "Mechatronics & Edge AI Engineering",
        category: "Mechanical & CAD",
        impactMetric: "INT8 Edge NN · Digital Twin",
        summary:
          "Condition-monitoring design that classifies belt vibration on an ESP32 and uses a MATLAB Simscape digital twin to estimate belt health and remaining life. The health model was tested on 16 simulated belt lives.",
        tags: [
          "ESP32",
          "Edge Impulse INT8",
          "Digital Twin",
          "Predictive Maintenance",
        ],
        gallery: [
          {
            src: "/images/iot-vbelt-digital-twin.webp",
            alt: "Digital twin concept diagram linking physical V-belt drive, ESP32 edge node, MATLAB Simscape physics twin, and data twin",
            title: "Hybrid Digital Twin Concept",
            caption:
              "Residual anomaly architecture combining ESP32 measured vibration/slip/IR drift against a MATLAB Simscape physics twin and plant-trained HI/RUL data twin.",
          },
          {
            src: "/images/iot-vbelt-hi-curves.webp",
            alt: "Health index degradation curves across 16 synthetic V-belt lives showing Warning at 70 and Fault at 40",
            title: "Health Index & RUL Curves",
            caption:
              "Leave-one-out Health Index trajectories across 16 simulated belt lives distinguishing gradual wear/stretch, pulley misalignment, and sudden cracks.",
          },
          {
            src: "/images/iot-vbelt-architecture.webp",
            alt: "Seven-layer IoT reference model and four-stage architecture for the industrial V-belt node",
            title: "7-Layer IoT Reference Model",
            caption:
              "End-to-end 7-layer industrial IoT stack from MPU6050/IR/NTC sensors and ESP32 edge inference to MQTT/TLS cloud telemetry and work-order alerts.",
          },
        ],
      },
      {
        id: "coconut-shell-machine",
        code: "PRJ-007",
        title: "Coconut Shell Cleaning Machine",
        organization: "University of Moratuwa",
        category: "Mechanical & CAD",
        impactMetric: "40% Efficiency Gain",
        summary:
          "Led the mechanical design team in SolidWorks to develop a sustainable coconut shell cleaning machine and working prototype that replaced manual labour and improved processing efficiency by 40%.",
        tags: [
          "SolidWorks",
          "Mechanical Design",
          "Working Prototype",
          "40% Efficiency Gain",
        ],
      },
      {
        id: "v-type-engine-fixtures",
        code: "PRJ-008",
        title: "V-Type Engine Pressure Testing Fixtures",
        organization: "Diesel & Motor Engineering PLC (DIMO)",
        category: "Mechanical & CAD",
        impactMetric: "Precision Engine Diagnostics",
        summary:
          "Engineered custom 3D-modelled pressure testing fixtures for heavy-duty V-type engines to improve fixture accuracy, diagnostic test reliability, and workshop maintenance efficiency.",
        tags: [
          "3D Modelling",
          "Fixture Design",
          "Engine Diagnostics",
          "Boring & Honing",
        ],
      },
      {
        id: "production-monitoring",
        code: "PRJ-006",
        title: "Advanced Production Monitoring System",
        organization: "Access Engineering PLC",
        category: "Software & ERP",
        impactMetric: "Real-Time Plant Visibility",
        summary:
          "Designed and deployed custom Python and MySQL software to digitise production tracking for the Autosteel division, enabling real-time monitoring of manufacturing stages and significantly reducing manual reporting time.",
        tags: ["Python", "MySQL", "Data Visualization", "Autosteel Division"],
      },
      {
        id: "ecey-ev-manufacturing-erp",
        code: "PRJ-003",
        title: "E-CEY Multi-Currency EV Manufacturing & Export ERP",
        organization: "Enterprise Systems Architecture",
        category: "Software & ERP",
        impactMetric: "DB Column-Level RBAC",
        summary:
          "Built a Python, Flask, and SQL Server manufacturing and export ERP enforcing strict separation of duties at the database engine layer (column-level DENY between Production Planners and QC Inspectors) alongside multi-currency billing.",
        tags: [
          "Python",
          "Flask",
          "SQL Server",
          "Column-Level RBAC",
        ],
        gallery: [
          {
            src: "/images/sys-ecey-ev-erp.webp",
            alt: "E-CEY EV Manufacturing and Quality Control web interface demonstrating SQL Server role separation",
            title: "Manufacturing & QC Separation",
            caption:
              "Live production recording and QC gate enforcing database-level DENY on QCStatus updates so production planners cannot self-approve vehicle release.",
          },
        ],
      },
      {
        id: "electa-pos-dbms",
        code: "PRJ-004",
        title: "Electa Electronics POS & Repair DBMS",
        organization: "Enterprise Desktop & Database Systems",
        category: "Software & ERP",
        impactMetric: "RBAC · Invoicing & Repairs",
        summary:
          "Architected a C# WinForms and SQL Server retail POS, repair tracking, and executive analytics platform featuring role-restricted workflows, automated low-stock alerts, invoice ledgers, and monthly LKR revenue visualization.",
        tags: [
          "C# WinForms",
          "SQL Server",
          "RBAC",
          "Repair & POS Analytics",
        ],
        gallery: [
          {
            src: "/images/sys-electa-pos-dbms.webp",
            alt: "Electa Electronics Outlet DBMS desktop dashboard displaying monthly LKR revenue chart, low-stock alerts, and latest invoices",
            title: "Executive POS & Repair Dashboard",
            caption:
              "Live SQL Server analytics dashboard surfacing monthly LKR revenue trends, open repair tickets, low-stock reorder triggers, and recent invoices.",
          },
        ],
      },
      {
        id: "cisco-multibranch-network",
        code: "PRJ-005",
        title: "Enterprise Multi-Branch Cisco Network Architecture",
        organization: "Infrastructure & Networking",
        category: "Software & ERP",
        impactMetric: "OSPF · 802.1Q VLANs",
        summary:
          "Designed and verified a collapsed-core multi-branch LAN/WAN topology connecting Colombo Head Office and Kegalle Branch over OSPF Area 0, Rapid-PVST, 802.1Q trunks, segregated departmental VLANs, DHCP/DNS servers, and SSH v2 hardening.",
        tags: [
          "Cisco Packet Tracer",
          "OSPF / Rapid-PVST",
          "802.1Q VLANs",
          "Network Blueprint",
        ],
        gallery: [
          {
            src: "/images/sys-cisco-topology.webp",
            alt: "Multi-branch logical network topology blueprint showing Colombo Head Office and Kegalle Branch with OSPF and VLAN tables",
            title: "Multi-Site Logical Topology",
            caption:
              "Hierarchical dual-site Cisco network blueprint detailing Catalyst L3 switches, OSPF serial WAN link, server room services, and per-floor VLAN subnets.",
          },
        ],
      },
    ],
    archiveNote: {
      heading: "Additional Documented Engineering & Software Archive (18 Systems)",
      summary:
        "Beyond the featured industrial highlights above, my engineering archive spans 18 complete systems (316+ verified screenshots) across five domains:",
      domains: [
        {
          label: "Web & E-Commerce",
          count: "05 Systems",
          highlights: "PHP/MySQL stores, subscription billing, WCAG-accessible HCI mobile apps",
        },
        {
          label: "Enterprise ERP & DBMS",
          count: "09 Systems",
          highlights: "Python/Flask, C# WinForms, Java 21 Swing OOP, SQL Server RBAC & DSA",
        },
        {
          label: "IoT & Edge AI",
          count: "01 System",
          highlights: "ESP32, Edge Impulse INT8 NN, Wokwi hardware twin & Arduino IoT Cloud",
        },
        {
          label: "Networking & Data/ML",
          count: "03 Systems",
          highlights: "Cisco OSPF/HSRP multi-branch topologies, Pandas/Scikit-Learn churn ML & BI",
        },
      ],
    },
  },
  experience: {
    sectionCode: "EXP-03 // CAREER & ACADEMIC TRACK",
    title: "Experience, Education & Certifications",
    subtitle:
      "Hands-on heavy-machinery and plant engineering roles combined with dual formal foundations in Mechanical Engineering Technology and Information Technology.",
    workHistory: [
      {
        id: "edward-christie",
        role: "Assistant Mechanical Engineer — Vehicle Maintenance & Costing",
        organization: "Edward and Christie Group — Central Workshop, Badalgama",
        period: "Jan 2026 – Present",
        current: true,
        focus: "500+ Heavy-Machinery Fleet Maintenance, Costing & Unified In-House ERP",
        highlights: [
          "Oversee planned and breakdown maintenance for 500+ vehicles and heavy machines, working with workshop teams, stores and vendors.",
          "Built meter-based preventive maintenance planning and reliability tracking (MTBF, downtime, utilisation) for each machine, with Pareto analysis of maintenance spend.",
          "Applied fuel consumption analysis, tank dip reconciliation and mistake-proofed job closing to find losses and keep cost records complete.",
          "Designed, built and deployed the in-house workshop and fleet ERP that runs these methods, digitising about 3,100 job cards.",
        ],
        tags: ["Preventive Maintenance", "MTBF", "Pareto", "Fleet Costing", "Node.js", "PostgreSQL"],
      },
      {
        id: "access-engineering",
        role: "Assistant Mechanical Engineer",
        organization: "Access Engineering PLC",
        period: "Aug 2025 – Jan 2026",
        focus: "Lorry Body Manufacturing, Autosteel Production & Monitoring Software",
        highlights: [
          "Developed and deployed an Advanced Production Monitoring System (Python, MySQL) for the Autosteel division to track real-time production metrics and reduce manual reporting time.",
          "Streamlined manufacturing workflows and refined lorry body designs in SolidWorks and AutoCAD while managing quality inspection and safety compliance protocols.",
        ],
        tags: ["Python", "MySQL", "SolidWorks", "AutoCAD", "Production Planning"],
      },
      {
        id: "michelin-lanka",
        role: "Mechanical Engineering Trainee",
        organization: "Michelin Lanka (Pvt) Ltd — Ekala",
        period: "Oct 2024 – Apr 2025",
        focus: "ISO Fire Safety Plant Layouts, 3D CAD, Structural FEA & Contractor Safety",
        highlights: [
          "Led technical drawing, 3D SolidWorks modelling, and static FEA validation for fire-safety canopies, control room enclosures, and cable tray supports, achieving 100% ISO standards compliance.",
          "Coordinated four contractor teams in safety-critical operations with zero incidents across a six-month project period and rolled out training protocols that cut procedural violations by 30%.",
        ],
        tags: ["SolidWorks", "AutoCAD", "SolidWorks FEA", "ISO Compliance"],
      },
      {
        id: "dimo",
        role: "Mechanical Engineering Trainee",
        organization: "Diesel & Motor Engineering PLC (DIMO)",
        period: "Feb 2024 – Aug 2024",
        focus: "Heavy-Engine Diagnostics, Pressure Testing & Precision Fixtures",
        highlights: [
          "Engineered custom 3D-modelled pressure testing fixtures for V-type engines, improving fixture accuracy and diagnostic test reliability.",
          "Performed hands-on engine diagnostics including pressure testing, cylinder boring, and honing to support workshop turnaround and maintenance quality.",
        ],
        tags: ["3D Modelling", "Engine Diagnostics", "Pressure Testing", "Workshop Tooling"],
      },
    ],
    education: [
      {
        id: "ucsc-bit",
        degree: "Bachelor of Information Technology (BIT)",
        institution: "University of Colombo School of Computing",
        shortInstitution: "UCSC",
        period: "2023 – Present",
        status: "In Progress",
        focus: "Software engineering, relational databases, web systems, and enterprise application development.",
      },
      {
        id: "itum-ndt",
        degree: "National Diploma in Technology (NDT) — Mechanical Engineering Technology",
        institution: "Institute of Technology, University of Moratuwa",
        shortInstitution: "ITUM",
        period: "2021 – 2025",
        status: "Completed",
        focus: "Mechanical design, CAD/CAM, plant maintenance, manufacturing systems, and industrial process control.",
      },
    ],
    certifications: [
      {
        id: "cert-lss",
        name: "Lean Six Sigma",
        issuer: "Coursera",
      },
      {
        id: "cert-solidworks-fea",
        name: "SolidWorks: Introduction to Finite Element Analysis (FEA)",
        issuer: "Udemy",
      },
      {
        id: "cert-maintenance-reliability",
        name: "Maintenance and Reliability Principles & Processes",
        issuer: "GO1",
      },
      {
        id: "cert-manufacturing-components",
        name: "Manufacturing - Components of Production",
        issuer: "GO1",
      },
      {
        id: "cert-fusion-360",
        name: "3D Modeling for 3D Printing & Laser Cutting on Fusion 360",
        issuer: "GO1",
      },
      {
        id: "cert-fluid-power",
        name: "Fundamentals of Fluid Power",
        issuer: "Coursera",
      },
      {
        id: "cert-arduino-uno",
        name: "Arduino UNO Bootcamp for Beginners",
        issuer: "Udemy",
      },
    ],
  },
  skills: {
    sectionCode: "SKL-04 // TECHNICAL COMPETENCIES",
    title: "Technical Skills Matrix",
    subtitle:
      "Maintenance and mechanical design first, supported by the software skills I use to put engineering methods into practice.",
    groups: [
      {
        id: "maintenance-lean",
        code: "GRP-02",
        title: "Maintenance & Lean Six Sigma",
        description:
          "Predictive diagnostics (vibration, thermal, laser, oil), root-cause control, and fleet costing.",
        skills: [
          "Preventive & Predictive Maintenance",
          "Reliability: MTBF & Downtime",
          "Vibration, Thermal & Oil Analysis",
          "Laser Alignment",
          "DMAIC, Poka-Yoke, FMEA",
          "Pareto & ABC Analysis",
          "Fleet Life-Cycle Costing",
        ],
      },
      {
        id: "cad-design",
        code: "GRP-01",
        title: "CAD & Design",
        description:
          "3D mechanical assemblies, SolidWorks FEA simulation, plant safety layouts, and CAM.",
        skills: [
          "SolidWorks & Static FEA",
          "AutoCAD",
          "Fusion 360",
          "SolidCAM",
        ],
      },
      {
        id: "software-databases",
        code: "GRP-03",
        title: "Full-Stack & Databases",
        description:
          "In-house ERP platforms, relational databases, industrial monitoring, and PLC/Edge AI.",
        skills: [
          "Node.js / Express & ERP Systems",
          "PostgreSQL, MySQL & SQL Server",
          "Python, Java & C# (.NET)",
          "Data Monitoring & Edge AI (ESP32)",
          "TIA Portal (PLC/HMI)",
        ],
      },
      {
        id: "tools-deployment",
        code: "GRP-04",
        title: "DevOps & Deployment",
        description:
          "Self-hosted Linux production infrastructure, containerization, networking, and version control.",
        skills: ["Linux VPS", "Docker", "Git", "Nginx", "Cisco Networking (OSPF/VLANs)"],
      },
    ],
  },
  contact: {
    email: "yohanudara58@gmail.com",
    phone: "+94 761 803 211",
    linkedin: "https://linkedin.com/in/yohan-udara",
    github: "https://github.com/yohan114",
    cvPath: "/cv/Yohan_Madusanka_CV.pdf",
    location: "Sri Lanka & Worldwide",
  },
};
