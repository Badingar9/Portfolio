import projectEnergyImg from '../assets/images/project_smart_energy_1797019724301.jpg';
import projectFastfoodImg from '../assets/images/project_fastfood_app_1797019724747.jpg';

export type SkillFilterId = 'all' | 'core' | 'complementary' | 'professional';

export interface SkillEvidenceGroup {
  level: 'Practical Experience' | 'Foundational Knowledge' | 'Currently Learning';
  items: string[];
}

export interface CoreSkillDomain {
  id: string;
  number: string;
  title: string;
  summary: string;
  groups: SkillEvidenceGroup[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  credential: string;
  institution: string;
  note?: string;
}

export interface ProjectEntry {
  id: string;
  index: string;
  priority: 'featured' | 'standard';
  categoryLabel: string;
  statusLabel: string;
  title: string;
  problem: string;
  objectives?: string;
  architectureOrScope: string;
  role: string;
  technologies: string[];
  implemented: string[];
  underDevelopment: string[];
  repoUrl: string;
  repoLabel: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const PROFILE = {
  fullName: 'Badingar Pacome',
  location: 'Zaria, Nigeria',
  degreeLabel: "Master's in IT (Network Technology & Security Systems)",
  school: 'Ahmadu Bello University (ABU), Zaria',
  headline: 'Network & Systems Administration | Cybersecurity Enthusiast',
  subtitle:
    "I am a Master's student in Information Technology specializing in Network Technology and Security Systems at Ahmadu Bello University, developing practical skills in networking, systems administration, and cybersecurity.",
  summary:
    'With a background in Computer Engineering, hands-on IT support and infrastructure internship experience, and a SCADA electrical energy monitoring security testbed project, I am focused on network administration, systems support, and junior cybersecurity internships. I also bring complementary Flutter and Dart application development skills.',
  targetRoles: [
    'Network Administration Internships',
    'IT Infrastructure & Systems Administration Internships',
    'Junior Cybersecurity Internships',
  ],
  email: 'badingarpacome@gmail.com',
  githubUrl: 'https://github.com/Badingar9',
  githubDisplay: 'github.com/Badingar9',
  linkedinUrl: 'https://www.linkedin.com/in/pacome-badingar-4578b8288',
  linkedinDisplay: 'www.linkedin.com/in/pacome-badingar-4578b8288',
  cvUrl: '/assets/aistudio/CV_en_37fe1f53.pdf',
  cvFileName: 'Badingar_Pacome_CV.pdf',
  heroImage: '/assets/aistudio/photo_profil_9c466509.png',
  heroImageAlt: 'Professional portrait of Badingar Pacome',
};

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Background' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    period: 'Dec 2023 – Jun 2024',
    role: 'IT Agent',
    organization: 'Thomas Law Firm',
    location: "N'Djamena",
    summary:
      'Digitized and archived case files using Microsoft 365 cloud services, supporting reliable document management, user assistance, and day-to-day IT operations.',
  },
  {
    period: 'Aug 2023 – Nov 2023',
    role: 'Network & Systems Administration Intern',
    organization: 'SOTEL Tchad',
    location: 'Chad',
    summary:
      'Assisted the network and systems administrator in managing and maintaining large-scale IT infrastructure and troubleshooting operational issues.',
  },
  {
    period: 'Mar 2022 – May 2022',
    role: 'IT Intern',
    organization: 'Information Technology Department',
    location: 'Chad',
    summary:
      'Designed and implemented an LDAP authentication system in a Linux environment for centralized user account and permission management.',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: '2025 – Present',
    credential: "Master's in Information Technology (MITS — Network Technology & Security Systems)",
    institution: 'Ahmadu Bello University (ABU), Zaria, Nigeria',
    note: '800L postgraduate coursework and SCADA security testbed research; CCNA2 network training learner and Google Developer Group (GDG) ABU member.',
  },
  {
    period: 'Jan 2025 – Dec 2025',
    credential: 'Certification in Mobile & Desktop Development (Flutter / Dart)',
    institution: 'SKILL UP, Jos, Plateau State, Nigeria',
    note: 'Complementary application engineering training in UI implementation, state handling, and local data storage.',
  },
  {
    period: '2018 – 2022',
    credential: "Bachelor's Degree in Computer Science",
    institution: "University of N'Djamena, Faculty of Exact and Applied Sciences, Chad",
    note: 'Foundations in computer engineering, operating systems, networking, and software design.',
  },
];

export const SKILL_FILTERS: { id: SkillFilterId; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'core', label: 'Core Skills' },
  { id: 'complementary', label: 'Complementary' },
  { id: 'professional', label: 'Professional' },
];

export const CORE_SKILLS: CoreSkillDomain[] = [
  {
    id: 'network-admin',
    number: '01.',
    title: 'Network Administration',
    summary: 'Routing, switching, campus network segmentation, and protocol troubleshooting.',
    groups: [
      {
        level: 'Practical Experience',
        items: [
          'TCP/IP networking & IPv4 addressing',
          'Network troubleshooting & infrastructure support',
          'Cisco Packet Tracer & GNS3 lab topologies',
        ],
      },
      {
        level: 'Foundational Knowledge',
        items: ['DHCP & DNS configuration concepts', 'OSPF routing fundamentals'],
      },
      {
        level: 'Currently Learning',
        items: [
          'CCNA2: VLANs & 802.1Q trunking',
          'Inter-VLAN routing',
          'Access Control Lists (ACLs)',
        ],
      },
    ],
  },
  {
    id: 'cybersecurity',
    number: '02.',
    title: 'Cybersecurity Fundamentals',
    summary: 'Network segmentation, firewall filtering, traffic inspection, and monitoring basics.',
    groups: [
      {
        level: 'Practical Experience',
        items: [
          'Network segmentation & firewall basics (pfSense)',
          'Packet & traffic inspection (Wireshark, Zeek)',
          'Access control & LDAP authentication basics',
        ],
      },
      {
        level: 'Foundational Knowledge',
        items: [
          'Security monitoring fundamentals',
          'Basic network security testing concepts',
        ],
      },
    ],
  },
  {
    id: 'systems-support',
    number: '03.',
    title: 'Systems Administration & IT Support',
    summary: 'Operating systems, user account administration, computer maintenance, and M365 support.',
    groups: [
      {
        level: 'Practical Experience',
        items: [
          'Microsoft 365 administration & user support',
          'IT troubleshooting, user assistance & maintenance',
          'User account & permission management (LDAP on Linux)',
        ],
      },
      {
        level: 'Foundational Knowledge',
        items: ['Linux fundamentals', 'Windows administration fundamentals'],
      },
    ],
  },
];

export const COMPLEMENTARY_SKILLS = {
  title: 'Flutter and Dart Development',
  context:
    'Complementary background demonstrating full-stack problem-solving alongside core networking and systems work.',
  items: [
    'Mobile and desktop application development (Flutter / Dart)',
    'User interface implementation and responsive layouts',
    'Client-side state management and structured app architecture',
    'API integration fundamentals and embedded local storage (SQLite / Hive)',
    'Version control with Git and GitHub',
  ],
};

export const PROFESSIONAL_SKILLS = {
  title: 'Professional & Communication Skills',
  context: 'Operational and team skills applied across IT support, internships, and academic labs.',
  items: [
    'Technical documentation of network topologies and IT procedures',
    'Clear technical communication and end-user assistance',
    'Structured root-cause troubleshooting and problem-solving',
    'Project presentation and collaborative teamwork (GDG ABU)',
    'Bilingual communication: French (C1) · English (B2)',
  ],
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'abu-scada-testbed',
    index: '01',
    priority: 'featured',
    categoryLabel: 'Priority Project · SCADA Networking & Security',
    statusLabel: 'Testbed Built — Validation & Analysis Ongoing',
    title: 'ABU Smart Energy Monitoring — SCADA Testbed',
    problem:
      'University buildings require reliable electrical energy monitoring, yet industrial SCADA protocols such as Modbus/TCP lack built-in encryption and authentication—exposing monitoring networks to unauthorized access if not properly segmented and monitored.',
    objectives:
      'Design a simulated SCADA electrical energy monitoring testbed for university buildings and evaluate network segmentation, firewall filtering, and traffic visibility between corporate/campus IT and operational SCADA components.',
    architectureOrScope:
      'Virtualized testbed built with VirtualBox and GNS3 connecting an OpenPLC controller, a ScadaBR supervision server communicating over Modbus/TCP, a pfSense firewall enforcing zone segmentation, and Wireshark/Zeek for packet and protocol inspection, supported by Python (pymodbus) test scripts.',
    role:
      'Designed the testbed topology, deployed OpenPLC and ScadaBR over Modbus/TCP, configured pfSense segmentation rules, and captured baseline network traffic with Wireshark and Zeek.',
    technologies: [
      'OpenPLC',
      'ScadaBR',
      'pfSense',
      'Modbus/TCP',
      'VirtualBox',
      'GNS3',
      'Wireshark',
      'Zeek',
      'Python / pymodbus',
    ],
    implemented: [
      'Virtualized multi-zone testbed setup in VirtualBox and GNS3',
      'Modbus/TCP communication between OpenPLC and ScadaBR',
      'Initial pfSense firewall segmentation and traffic inspection in Wireshark/Zeek',
    ],
    underDevelopment: [
      'Structured security testing scenarios and documented benchmark findings',
      'Automated Zeek anomaly/alerting rules and final evaluation report',
    ],
    repoUrl: 'https://github.com/Badingar9/ABU-Smart-Energy-Monitoring.git',
    repoLabel: 'View Repository on GitHub',
    imageSrc: projectEnergyImg,
    imageAlt: 'Smart electrical energy metering hardware and solar panels on a university building',
  },
  {
    id: 'network-config-lab',
    index: '02',
    priority: 'standard',
    categoryLabel: 'Networking Lab · CCNA2 Coursework',
    statusLabel: 'In Progress — Planned Documentation',
    title: 'Campus Network Configuration Lab (VLANs, Routing & ACLs)',
    problem:
      'Flat enterprise or campus networks create broadcast congestion and allow unrestricted lateral access between user departments and infrastructure services.',
    objectives:
      'Configure, verify, and document a segmented multi-VLAN network topology with controlled inter-VLAN routing and packet filtering policies.',
    architectureOrScope:
      'Simulated multi-switch and router lab topology in Cisco Packet Tracer and GNS3 covering departmental VLANs, trunk links, inter-VLAN routing, OSPF routing, DHCP/DNS addressing, and ACL enforcement.',
    role:
      'Designing the lab topology and preparing verification checklists as part of ongoing CCNA2 network training.',
    technologies: [
      'Cisco Packet Tracer',
      'GNS3',
      'VLANs & 802.1Q Trunking',
      'Inter-VLAN Routing',
      'OSPF Fundamentals',
      'ACLs · DHCP · DNS',
    ],
    implemented: [
      'Lab architecture plan and addressing scheme aligned with CCNA2 modules',
    ],
    underDevelopment: [
      'Full router/switch configuration files and show/ping verification captures',
      'ACL traffic filtering tests and published GitHub lab documentation',
    ],
    repoUrl: 'https://github.com/Badingar9',
    repoLabel: 'GitHub Profile (Lab Pending Upload)',
  },
  {
    id: 'fastfood-app',
    index: '03',
    priority: 'standard',
    categoryLabel: 'Complementary Project · Mobile Development',
    statusLabel: 'Interface Prototype Built',
    title: 'FastFood — Restaurant Application',
    problem:
      'Provides customers with a clean, structured mobile interface to browse restaurant menu categories and organize food orders efficiently.',
    architectureOrScope:
      'Cross-platform mobile application interface implementing menu browsing views, item details, and interactive cart/order state flows.',
    role:
      'Implemented the user interface screens, navigation structure, and client-side state management in Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'UI Implementation', 'State Management', 'Git / GitHub'],
    implemented: [
      'Menu exploration layout, food category views, and core order screen flows',
    ],
    underDevelopment: [
      'Dedicated public GitHub repository release and backend/API integration',
    ],
    repoUrl: 'https://github.com/Badingar9',
    repoLabel: 'View GitHub Profile',
    imageSrc: projectFastfoodImg,
    imageAlt: 'Smartphone displaying a clean restaurant food ordering application interface',
  },
];
