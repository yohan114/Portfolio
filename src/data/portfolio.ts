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
    headline: "Mechanical Engineering Technologist & In-House ERP Developer",
    subheadline:
      "Bridging heavy-machinery fleet maintenance, Lean Six Sigma process control, and full-stack ERP software.",
    currentRoleSummary:
      "Assistant Mechanical Engineer — Edward and Christie Group",
    educationSummary: "BIT (UCSC) · NDT Mechanical Engineering (ITUM)",
    siteTitle:
      "Yohan Madusanka | Mechanical Engineering Technologist & In-House ERP Developer",
    siteDescription:
      "Portfolio of Yohan Madusanka — Mechanical Engineering Technologist and In-House ERP Developer specializing in heavy-machinery fleet maintenance, Lean Six Sigma process control, SolidWorks CAD/FEA, and production ERP software.",
  },
  navigation: [
    { label: "ERP Platform", href: "#erp-case-study" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    primaryCta: {
      label: "Explore ERP Case Study",
      href: "#erp-case-study",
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
        label: "Fleet Assets Managed",
        detail: "Heavy machinery & plant equipment tracked end-to-end",
      },
      {
        id: "job-cards",
        code: "KPI-02",
        value: "~3,100",
        label: "Digital Job Cards",
        detail: "Paperless workshop execution with server-enforced price locking",
      },
      {
        id: "fuel-issues",
        code: "KPI-03",
        value: "13,691",
        label: "Fuel Issues Tracked",
        detail: "Monitored with automated fuel-loss anomaly detection",
      },
      {
        id: "billing-errors",
        code: "KPI-04",
        value: "~Rs. 9.6M",
        label: "Billing Errors Prevented",
        detail: "38 unbacked invoices blocked via fuel-integrity & rate controls",
      },
    ],
  },
  erpCaseStudy: {
    sectionCode: "SYS-01 // FLAGSHIP ARCHITECTURE",
    title: "Unified In-House Heavy-Machinery ERP Platform",
    subtitle:
      "Three tightly integrated production modules anchored to one master machine identity — built on Node.js, PostgreSQL 16, and Socket.IO to unify maintenance costing, fuel & client tax billing, and hydraulic hose accounting.",
    masterIdentityLabel: "Master Machine Registry",
    masterIdentityCode: "PRIMARY KEY: machine_id",
    masterIdentityDescription:
      "A single authoritative asset registry linking fleet maintenance history, fuel & hire billing, and hydraulic hose accounting with zero duplicate asset codes.",
    modules: [
      {
        id: "workshop-one",
        code: "MOD-01",
        tabLabel: "Workshop & Stores",
        title: "Workshop & Stores Management",
        systemName: "WorkshopOne",
        summary:
          "Full-stack enterprise ERP uniting 18 operational modules, 355 granular RBAC capabilities, and 11 user roles — replacing 5 manual books with gated job-card closure controls, stores MRN/GRN/MTN tracking, and an automated 14-sheet monthly cost pack.",
        impactBadge: "18 Modules · 355 RBAC Perms",
        metrics: [
          { label: "Machine Records", value: "1,245" },
          { label: "MRNs Processed", value: "4,364" },
          { label: "Service Records", value: "1,603" },
          { label: "Monthly Cost Pack", value: "14-Sheet Auto" },
        ],
        highlights: [
          "Replaced disconnected paper books and site spreadsheets across workshop job costing, stores & lubricants, and serial-tracked tyre/battery control.",
          "Enforced server-side job-card pricing-before-closure controls so no card closes until parts, lubricants, and labour are priced into an immutable snapshot.",
          "Engineered a learning alias resolver powering Asset 360° profiles that unify lifetime labour, parts, lubricants, and fuel costs per machine.",
          "Built enterprise RBAC covering 355 capabilities across 6 domains, store/site scoping, TOTP 2FA, and automated ExcelJS 14-sheet monthly cost packs.",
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
            src: "/images/erp-master-cockpit.webp",
            alt: "WorkshopOne Master Fleet and Workshop Cockpit showing active assets, storage tanks, and quick actions",
            title: "Master Fleet Cockpit",
            caption:
              "Executive control tower uniting live fleet health (1,422/1,480 active assets), open repair jobs, monthly fuel spend, bulk tank levels, and finalized hire revenue.",
          },
          {
            src: "/images/erp-job-cards.webp",
            alt: "WorkshopOne Job Cards Lifecycle Monitor showing approval counts and closure blockers",
            title: "Job Cards Lifecycle",
            caption:
              "State-machine maintenance workflow tracking job requests, workshop floor execution, partial closures, and missing-price closure blockers before sign-off.",
          },
          {
            src: "/images/erp-stores-pipeline.webp",
            alt: "WorkshopOne Stores and Warehouse Pipeline showing MRN, GRN, issue, and transfer queues",
            title: "Stores & MRN Pipeline",
            caption:
              "End-to-end spare-parts logistics monitor tracking MRN approvals, unpriced GRNs, ready-to-issue stock, short deliveries, and inter-store transfers (MTN).",
          },
          {
            src: "/images/erp-asset-360.webp",
            alt: "WorkshopOne Asset 360 Machine Profile for CASE Excavator HEX-43 showing 3-system lifetime cost",
            title: "Asset 360° Profile",
            caption:
              "Single source of truth per machine (CASE Excavator HEX-43), unifying lifetime labour, parts, oil, and fuel burn with open job cards and dispense logs.",
          },
          {
            src: "/images/erp-rbac-matrix.webp",
            alt: "WorkshopOne Access Control RBAC matrix managing 355 granular capabilities and 2FA settings",
            title: "Enterprise RBAC Matrix",
            caption:
              "Fine-grained security matrix managing 355 capabilities across 6 operational domains, section clearance presets, approval limits, and TOTP 2FA policies.",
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
          "Operational bulk fuel control, fleet P&L costing, and tax-compliant client billing spanning 770 machines, 44 site tanks/bowsers, and Rs. 7.23M+ in monthly diesel — automating dipstick variance alerts, 564 rate cards, and immutable SSCL & VAT invoices.",
        impactBadge: "38 Unbacked Bills Blocked",
        metrics: [
          { label: "Machines Covered", value: "770" },
          { label: "Fuel Issues Logged", value: "13,691" },
          { label: "Client Tax Bills", value: "704" },
          { label: "Active Rate Cards", value: "564" },
        ],
        highlights: [
          "Managed 44 fixed site tanks and mobile bowsers with live stock gauges, low-stock warnings, dipstick variance checks, and tank-to-tank transfers.",
          "Tracked 13,691 fuel issue logs across 770 machines covering Rs. 7.23M+ in monthly diesel with automated fuel-loss anomaly detection.",
          "Issued 704 client tax bills incorporating Sri Lankan SSCL (2.5%) & VAT (18%) rules tied to site-wise allocation and 564 structured machine rate cards.",
          "Implemented fuel-integrity checks and immutable finalized invoices that blocked 38 unbacked invoices (~Rs. 9.6M) and unified 57-site fleet P&L.",
        ],
        stack: [
          "Fuel System V2",
          "SSCL & VAT Engine",
          "Dipstick Variance Checks",
          "57-Site Fleet P&L",
        ],
        gallery: [
          {
            src: "/images/erp-fuel-tanks.webp",
            alt: "Storage Tanks and Mobile Bowsers dashboard tracking 44 site tanks and dip variances",
            title: "Bulk Tanks & Bowsers",
            caption:
              "Bulk diesel management across 44 fixed site tanks and mobile bowsers with live capacity gauges, low-stock alerts, dipstick variance flags, and transfer history.",
          },
          {
            src: "/images/erp-vehicle-pnl.webp",
            alt: "Vehicle Costing and Profitability P&L dashboard across 57 project sites",
            title: "Vehicle Costing P&L",
            caption:
              "Monthly fleet profitability view combining machine hire revenue against workshop repairs, servicing, and diesel burn across 57 project sites.",
          },
          {
            src: "/images/erp-monthly-history.webp",
            alt: "Multi-Month Workshop Cost History table covering 14 months of labour, purchases, oil, and service",
            title: "14-Month Cost History",
            caption:
              "Rolling 14-month expenditure ledger broken down by mechanic labour, head-office purchases, local purchases, lubricants, and servicing with instant drill-down.",
          },
        ],
      },
      {
        id: "hydraulic-hose",
        code: "MOD-03",
        tabLabel: "Hydraulic Hose Billing",
        title: "Hydraulic Hose Repair Billing",
        systemName: "Hydraulic Hose Module",
        summary:
          "Dedicated hydraulic crimping bench and smart billing terminal managing 143 stocked hose, ferrule, and fitting SKUs with single-action invoicing, atomic stock deduction, double-entry general ledger postings, and 60.6% average margin visibility.",
        impactBadge: "60.6% Avg Margin Visibility",
        metrics: [
          { label: "Stock Items Tracked", value: "143" },
          { label: "Average Margin", value: "60.6%" },
          { label: "Billing Workflow", value: "Single-Action" },
          { label: "Accounting", value: "Double-Entry GL" },
        ],
        highlights: [
          "Tracked 143 hydraulic hose, ferrule, adapter, and BSP fitting SKUs with automated minimum reorder notifications to prevent bench delays.",
          "Built single-action invoicing paired with atomic stock deduction and double-entry general ledger postings secured via HttpOnly authenticated sessions.",
          "Delivered real-time 60.6% average margin visibility across hose assembly and crimping bench jobs to guide pricing and procurement.",
          "Linked every hydraulic job card and billing entry directly to the canonical master machine ID for fleet-wide P&L reconciliation.",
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
              "Integrated crimping bench and smart billing terminal with low-stock hose/fitting alerts, workshop job cards, labour bills, and double-entry general ledger.",
          },
          {
            src: "/images/erp-workshop-dashboard.webp",
            alt: "Unified Workshop Operations Dashboard with quick actions, approvals, and job pipeline",
            title: "Operations Dashboard",
            caption:
              "Central workshop operations console unifying quick job actions, certification queues, job-card throughput, and stores inventory status.",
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
        outputs: ["Job-Card Price Locking", "14-Sheet Monthly Cost Pack"],
      },
      {
        id: "arch-fuel",
        moduleId: "fuel-system-v2",
        code: "MOD-02",
        title: "Fuel System V2",
        subtitle: "770 Machines · 13,691 Issues",
        outputs: ["38 Unbacked Bills Blocked", "Immutable SSCL & VAT Bills"],
      },
      {
        id: "arch-hose",
        moduleId: "hydraulic-hose",
        code: "MOD-03",
        title: "Hydraulic Hose Billing",
        subtitle: "143 Stock Items · Single-Action",
        outputs: ["Atomic Stock Deduction", "60.6% Margin Visibility"],
      },
    ],
  },
  projects: {
    sectionCode: "PRJ-02 // SELECTED ENGINEERING & SOFTWARE WORK",
    title: "Engineering & Software Projects",
    subtitle:
      "Verified industrial CAD assemblies, SolidWorks FEA stress simulations, Edge AI predictive maintenance prototypes, and full-stack enterprise database systems.",
    filters: ["All", "Software & ERP", "Mechanical & CAD"],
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
              "Static nodal von Mises stress distribution (max 1.256e+08 N/m² vs 2.068e+08 N/m² yield strength) confirming safe structural margin.",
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
          "Engineered an ESP32 industrial condition-monitoring node combining MPU6050 vibration sensing, Edge Impulse INT8 neural classification, MATLAB Simscape physics-twin residuals, and live Health Index / Remaining Useful Life (RUL) forecasting.",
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
              "Leave-one-out Health Index trajectories across 16 belt lives distinguishing gradual wear/stretch, pulley misalignment, and sudden cracks.",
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
          "Architected, developed, and deployed a unified in-house Workshop & Fleet Management ERP platform solo (Node.js, PostgreSQL 16, Socket.IO)—consolidating WorkshopOne (18 modules, 355 RBAC capabilities), Fuel System V2, and Hydraulic Hose Repair Billing.",
          "Digitised end-to-end maintenance costing across 500+ fleet assets, ~3,100 job cards, 4,364 Material Receiving Notes (MRNs), and 1,603 service records, automating the 14-sheet monthly cost pack.",
          "Implemented fuel tracking and SSCL/VAT tax billing across 770 machines and 44 site tanks (Rs. 7.23M+ monthly diesel) with fuel-integrity checks that prevented 38 unbacked invoices (~Rs. 9.6M).",
        ],
        tags: ["Node.js", "PostgreSQL 16", "ERP Architecture", "Fleet Costing", "Docker"],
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
      "A cross-disciplinary engineering toolkit spanning 3D mechanical CAD & FEA, industrial reliability engineering, full-stack ERP databases, and Linux production deployment.",
    groups: [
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
        id: "maintenance-lean",
        code: "GRP-02",
        title: "Maintenance & Lean Six Sigma",
        description:
          "Predictive diagnostics (vibration, thermal, laser, oil), root-cause control, and fleet costing.",
        skills: [
          "Preventive & Predictive Maintenance",
          "DMAIC",
          "Poka-Yoke",
          "FMEA",
          "Fleet Costing",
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
    location: "Matale, Sri Lanka",
  },
};
