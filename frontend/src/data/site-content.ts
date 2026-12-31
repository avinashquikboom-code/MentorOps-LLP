import type {
  BenefitItem,
  IndustryItem,
  ProjectItem,
  ServiceItem,
  StatItem,
} from "@/types/site";

export const COMPANY_INFO = {
  name: "MentorOps LLP",
  tagline: "Engineering Performance Beyond Temperature Control.",
  description:
    "Specialized industrial HVAC and process cooling engineering partner delivering end-to-end reliability from design through long-term plant operations.",
  location: "Vadodara, Gujarat | Pune, Maharashtra",
  phone: "+91 77200 80400",
  phoneHref: "tel:+917720080400",
  email: "sales@mentorops.in",
  emailHref: "mailto:sales@mentorops.in",
  website: "www.mentorops.in",
  websiteHref: "https://www.mentorops.in",
  topBarTags: [
    "Industrial HVAC",
    "Process Cooling",
    "Utilities",
    "End-to-End Support",
  ],
  socials: {
    linkedin: "https://www.linkedin.com",
    youtube: "https://www.youtube.com",
  },
};

export const COMPANY_STATS: StatItem[] = [
  {
    value: "50+",
    label: "Projects Delivered",
    icon: "Award",
  },
  {
    value: "25+",
    label: "Industry Experts",
    icon: "Users",
  },
  {
    value: "24/7",
    label: "Technical Support",
    icon: "Headphones",
  },
  {
    value: "100%",
    label: "Lifecycle Commitment",
    sublabel: "(Design to Operations)",
    icon: "RefreshCw",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "assessment",
    title: "Assessment",
    description:
      "Evaluate your plant, processes and cooling requirements for the right solution.",
    image: "/images/service-assessment.jpg",
    icon: "ClipboardCheck",
    highlights: [
      "Thermal load profiling & energy baseline audits",
      "Chiller, pump & cooling tower efficiency diagnostics",
      "Airflow balancing and cleanroom pressure mapping",
    ],
    deliverables: [
      "Detailed Heat Load Report",
      "ROI & Energy Savings Roadmap",
      "System Upgrade Recommendations",
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    description:
      "Design efficient, reliable and future-ready HVAC and utility systems.",
    image: "/images/service-engineering.jpg",
    icon: "Compass",
    highlights: [
      "Process cooling & chilled-water plant architecture",
      "3D BIM coordination, ducting & piping schematics",
      "ASHRAE, ISHRAE & GMP-compliant engineering specs",
    ],
    deliverables: [
      "P&IDs & Hydraulic Calculations",
      "Equipment Sizing & Tender Specs",
      "BIM / AutoCAD Shop Drawings",
    ],
  },
  {
    id: "monitoring",
    title: "Detection & Monitoring",
    description:
      "Real-time system monitoring, performance tracking and early fault detection.",
    image: "/images/service-monitoring.jpg",
    icon: "Activity",
    highlights: [
      "BMS / SCADA telemetry integration for chillers & AHUs",
      "Automated anomaly alerts and predictive vibration checks",
      "Live kW/TR efficiency benchmarking dashboards",
    ],
    deliverables: [
      "24/7 Telemetry Dashboard",
      "Fault Detection & Alert Workflows",
      "Monthly Energy Performance Reports",
    ],
  },
  {
    id: "installation",
    title: "Installation",
    description:
      "Precision installation with industry best practices and safety standards.",
    image: "/images/service-installation.jpg",
    icon: "Wrench",
    highlights: [
      "Turnkey chiller, cooling tower & AHU rigging",
      "SS/MS chilled-water piping & thermal insulation",
      "Strict EHS compliance and milestone supervision",
    ],
    deliverables: [
      "Zero-Incident Site Execution",
      "Quality Checklists & Weld Logs",
      "As-Built Mechanical Documentation",
    ],
  },
  {
    id: "testing",
    title: "Testing",
    description:
      "Comprehensive testing and commissioning for optimal performance.",
    image: "/images/service-testing.jpg",
    icon: "Gauge",
    highlights: [
      "Hydrostatic pressure testing & flushing protocols",
      "TAB (Testing, Adjusting & Balancing) for air and water",
      "Full-load simulation & cleanroom validation support",
    ],
    deliverables: [
      "TAB & Commissioning Dossiers",
      "DQ / IQ / OQ Documentation",
      "Performance Guarantee Sign-off",
    ],
  },
  {
    id: "operations",
    title: "Operations",
    description:
      "Reliable day-to-day operations, maintenance and performance optimization.",
    image: "/images/service-operations.jpg",
    icon: "Settings",
    highlights: [
      "Comprehensive & non-comprehensive AMC contracts",
      "Skilled on-site O&M engineers and rapid spare support",
      "Continuous COP tuning and water treatment oversight",
    ],
    deliverables: [
      "24/7 SLA-Backed Response",
      "Preventive Maintenance Schedules",
      "Annual Efficiency Optimization Audits",
    ],
  },
];

export const WHY_EFFICIENT_BENEFITS: BenefitItem[] = [
  {
    title: "Lower Operating Costs",
    description: "Reduce energy consumption and improve efficiency.",
    icon: "TrendingDown",
  },
  {
    title: "Higher Productivity",
    description: "Maintain stable, comfortable and safe working conditions.",
    icon: "Zap",
  },
  {
    title: "Equipment Reliability",
    description: "Extend equipment life and minimize downtime.",
    icon: "ShieldCheck",
  },
  {
    title: "Sustainable Operations",
    description: "Meet compliance goals and reduce environmental impact.",
    icon: "Leaf",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "manufacturing",
    title: "Manufacturing & Process Plants",
    description:
      "Robust process cooling, ventilation, and utility loops built for continuous 24/7 production floors.",
    icon: "Factory",
  },
  {
    id: "pharma",
    title: "Pharmaceutical & Life Sciences",
    description:
      "GMP-compliant cleanrooms, precision humidity control, and validated HEPA air handling systems.",
    icon: "FlaskConical",
  },
  {
    id: "food",
    title: "Food & Beverage Processing",
    description:
      "Hygienic stainless-steel cooling, glycol chilling, and cold-chain thermal stability systems.",
    icon: "UtensilsCrossed",
  },
  {
    id: "electronics",
    title: "Electronics & Semiconductor",
    description:
      "Ultra-stable temperature, particulate control, and high-reliability process exhaust engineering.",
    icon: "Cpu",
  },
  {
    id: "automotive",
    title: "Automotive & Ancillary",
    description:
      "Paint shop air conditioning, spot cooling, and energy-optimized utility plant retrofits.",
    icon: "Car",
  },
  {
    id: "commercial",
    title: "Commercial & Large Facilities",
    description:
      "High-efficiency central chiller plants and smart BMS automation for large-scale campuses.",
    icon: "Building2",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "process-cooling-gujarat",
    title: "Process Cooling System",
    location: "Manufacturing Plant, Gujarat",
    category: "Process Cooling",
    image: "/images/project-process-cooling.jpg",
    capacity: "1,200 TR Chilled Water Plant",
    summary:
      "Design, supply, installation, and commissioning of a redundant high-efficiency process cooling plant supporting continuous extrusion and molding lines.",
    outcomes: [
      "22% reduction in specific power consumption (kW/TR)",
      "Zero unplanned thermal shutdowns over 18 months",
      "Automated VFD pumping & cooling tower sequencing",
    ],
    featured: true,
  },
  {
    id: "pharma-hvac-upgrade",
    title: "Industrial HVAC Upgrade",
    location: "Pharmaceutical Facility, Gujarat",
    category: "Cleanroom HVAC",
    image: "/images/project-pharma-hvac.jpg",
    capacity: "450 TR GMP Cleanroom System",
    summary:
      "Complete modernization of air handling units, chilled-water headers, and BMS differential pressure controls for an active pharmaceutical formulation unit.",
    outcomes: [
      "Achieved ISO Class 7 & 8 compliance on first audit",
      "18% annual energy savings via EC fan & heat-recovery upgrades",
      "Executed with zero disruption to adjacent production blocks",
    ],
    featured: true,
  },
  {
    id: "food-utility-cooling",
    title: "Utility Cooling Solution",
    location: "Food Processing Unit, Gujarat",
    category: "Utilities",
    image: "/images/project-food-cooling.jpg",
    capacity: "800 TR Glycol & Utility Loop",
    summary:
      "End-to-end engineering and turnkey execution of a food-grade stainless steel glycol chilling loop with real-time temperature telemetry and redundancy.",
    outcomes: [
      "Maintained ±0.5°C process water stability at peak load",
      "Reduced water makeup loss by 15% through closed-loop optimization",
      "Full 24/7 preventive O&M support contract active",
    ],
    featured: true,
  },
  {
    id: "automotive-paint-shop",
    title: "Central Chiller Plant Retrofit",
    location: "Automotive Facility, Halol, Gujarat",
    category: "Retrofits",
    image: "/images/service-steel.jpg",
    capacity: "950 TR Variable Primary Flow",
    summary:
      "Replacement of aging constant-speed chillers with magnetic-bearing variable speed units and smart header balancing across assembly bays.",
    outcomes: [
      "27% lower peak summer electricity demand",
      "Payback period achieved in 2.4 years",
      "Integrated live SCADA fault alerting",
    ],
    featured: false,
  },
];

export const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#why-efficient" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Us", href: "#contact" },
];
