import { PortfolioData } from '../types/portfolio';

/**
 * EDITABLE ACADEMIC PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Replace any sample placeholder values below with verified faculty records.
 * All profile attributes, institutional metrics, publications, grants, patents,
 * awards, teaching records, and photographs are centrally managed here.
 */
export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Prof. (Dr.) Sanjay Deshmukh',
    shortName: 'Dr. Sanjay Deshmukh',
    honorific: 'Ph.D. (Computer Systems) · Senior Member, IEEE (Sample)',
    designation: 'Principal & Professor of Advanced Computing',
    department: 'Department of Computer Engineering & Autonomous Systems',
    institution: 'Sample Institute of Engineering & Innovation (Autonomous)',
    tagline:
      'Advancing resilient distributed architectures, institutional academic governance, and inquiry-driven engineering education.',
    executiveBio:
      'Serving as Institutional Principal and Senior Professor with over three decades of academic leadership, sponsored systems research, and postgraduate mentorship. Dedicated to cultivating rigorous engineering scholarship anchored by ethical governance and global research collaboration.',
    extendedBio: [
      'Dr. Sanjay Deshmukh leads institutional strategy, academic quality assurance, and interdisciplinary computing research across undergraduate, postgraduate, and doctoral programmes. His administrative tenure focuses on autonomous curriculum modernization, industry-embedded research laboratories, and equitable student mentorship.',
      'Across his academic career, he has guided doctoral scholars, directed extramurally funded systems laboratories, and served on statutory university boards overseeing accreditation and engineering ethics.',
      'Outside statutory administration, he teaches graduate seminars on fault-tolerant distributed architecture and champions open-access institutional repositories. Note: All records presented in this portfolio are clearly structured sample placeholders configured for institutional customization.',
    ],
    academicValues: [
      {
        title: 'First-Principles Rigor',
        description:
          'Grounding every curriculum update and research thesis in verifiable mathematical and systems foundations rather than transient toolchains.',
      },
      {
        title: 'Collegial Governance',
        description:
          'Championing transparent faculty councils, ethical research oversight, and merit-based institutional stewardship.',
      },
      {
        title: 'Translational Mentorship',
        description:
          'Bridging laboratory instrumentation and societal infrastructure through structured doctoral and undergraduate research clinics.',
      },
    ],
    portraitImage: '/src/assets/images/professor_portrait_1797068791638.webp',
    portraitCaption:
      'Fig. 01 — Office of the Principal, Central Academic Library (Sample Portrait).',
    campusImage: '/src/assets/images/campus_architecture_1797068792758.webp',
    campusCaption:
      'Fig. 02 — Main Academic Quadrangle & Engineering Colonnade at Golden Hour.',
    sampleNotice:
      'Structured Sample Academic Portfolio — Institutional metrics, degrees, grants, awards, and publication entries shown across these pages are editable sample placeholders.',
  },

  homeMetrics: [
    {
      id: 'years-leadership',
      numericValue: 32,
      suffix: '+',
      label: 'Years in Academia',
      context: 'Teaching, research & institutional governance (Sample)',
    },
    {
      id: 'peer-reviewed',
      numericValue: 240,
      suffix: '+',
      label: 'Scholarly Works',
      context: 'Journals, proceedings & technical monographs (Sample)',
    },
    {
      id: 'research-grants',
      prefix: '₹',
      numericValue: 48,
      suffix: ' Cr',
      label: 'Sponsored Grants',
      context: 'Cumulative national & industry funding (Sample)',
    },
    {
      id: 'accreditation',
      displayText: 'NAAC A+',
      label: 'Institutional Standing',
      context: 'Autonomous academic accreditation benchmark (Sample)',
    },
  ],

  qualifications: [
    {
      id: 'qual-phd',
      degree: 'Doctor of Philosophy (Ph.D.)',
      discipline: 'Distributed & Fault-Tolerant Computing Systems',
      institution: 'Sample National Institute of Technology',
      year: '2004',
      note: 'Doctoral Fellow · Systems Architecture Track (Sample)',
      thesisTitle:
        'Deterministic Edge Consensus Protocols Under Asymmetric Network Partitioning (Sample Thesis)',
    },
    {
      id: 'qual-mtech',
      degree: 'Master of Technology (M.Tech.)',
      discipline: 'Computer Science & Engineering',
      institution: 'Sample Institute of Engineering Sciences',
      year: '1997',
      note: 'First Class with Distinction · Academic Merit Medalist (Sample)',
      thesisTitle: 'Real-Time Task Migration in Clustered Micro-Kernels (Sample Thesis)',
    },
    {
      id: 'qual-be',
      degree: 'Bachelor of Engineering (B.E.)',
      discipline: 'Computer Engineering',
      institution: 'Sample State University Faculty of Engineering',
      year: '1994',
      note: 'Honours Standing in Systems Programming (Sample)',
    },
  ],

  certificationsAndTraining: [
    {
      year: '2022',
      title: 'Executive Leadership in Autonomous Higher Education Governance (Sample)',
      provider: 'National Academic Leadership Academy',
    },
    {
      year: '2019',
      title: 'Outcome-Based Accreditation & Academic Audit Assessor Training (Sample)',
      provider: 'National Board of Engineering Quality',
    },
    {
      year: '2014',
      title: 'Visiting Research Fellowship in Cyber-Physical Verification (Sample)',
      provider: 'European Systems Engineering Consortium',
    },
  ],

  currentChairs: [
    {
      title: 'Institutional Principal & Chairperson, Academic Council',
      organization: 'Sample Institute of Engineering & Innovation',
      since: '2018 – Present',
    },
    {
      title: 'Principal Investigator, Centre for Autonomous Systems',
      organization: 'Department of Advanced Computing',
      since: '2015 – Present',
    },
    {
      title: 'Editorial Advisory Member',
      organization: 'Journal of Resilient Cyber-Physical Architectures (Sample)',
      since: '2021 – Present',
    },
  ],

  careerTimeline: [
    {
      id: 'mile-2018',
      period: '2018 – Present',
      yearStart: 2018,
      role: 'Principal & Professor of Advanced Computing',
      department: 'Executive Administration & Computer Engineering',
      institution: 'Sample Institute of Engineering & Innovation',
      location: 'Pune, India (Sample)',
      summary:
        'Steered institutional transition toward outcome-based autonomy, expanded doctoral research centres, and established multi-institutional MoUs.',
      responsibilities: [
        'Chairing Academic Council, Board of Governors Secretariat, and IQAC',
        'Directing institutional strategic roadmap and autonomous curriculum reforms',
        'Supervising doctoral candidates in distributed systems and edge consensus',
      ],
      highlight: 'Institutional Accreditation & Autonomous Curriculum Reform',
    },
    {
      id: 'mile-2012',
      period: '2012 – 2018',
      yearStart: 2012,
      role: 'Dean of Research & Head of Computing',
      department: 'Department of Computer Engineering',
      institution: 'Sample Institute of Engineering & Innovation',
      location: 'Pune, India (Sample)',
      summary:
        'Founded the Distributed Computing Laboratory, formalized sponsored grant governance, and launched postgraduate specialization tracks.',
      responsibilities: [
        'Established extramural grant review desks and patent facilitation cell',
        'Designed M.Tech. curriculum in Autonomous & Embedded Computing',
        'Mentored 18 early-career faculty toward doctoral completion',
      ],
      highlight: '4x Growth in Sponsored Research & Doctoral Intake',
    },
    {
      id: 'mile-2005',
      period: '2005 – 2012',
      yearStart: 2005,
      role: 'Associate Professor of Computer Systems',
      department: 'Computer Science & Engineering',
      institution: 'Sample Engineering College',
      location: 'Maharashtra, India (Sample)',
      summary:
        'Led undergraduate and postgraduate systems curricula while publishing foundational research on low-latency sensor networks.',
      responsibilities: [
        'Instructed Operating Systems, Distributed Architecture, and Real-Time Systems',
        'Coordinated institutional NBA/NAAC departmental self-assessment dossiers',
        'Co-authored foundational protocols for deterministic edge telemetry',
      ],
      highlight: 'Faculty Mentorship Distinction (Sample)',
    },
    {
      id: 'mile-1994',
      period: '1994 – 2005',
      yearStart: 1994,
      role: 'Lecturer & Systems Researcher',
      department: 'Computer Engineering Faculty',
      institution: 'Sample State Polytechnic & Engineering Faculty',
      location: 'Maharashtra, India (Sample)',
      summary:
        'Initiated academic career instructing operating systems, computer architecture, and compiler construction alongside doctoral research.',
      responsibilities: [
        'Developed laboratory manuals for micro-kernel and assembly instrumentation',
        'Guided undergraduate honours hardware-software co-design teams',
      ],
    },
  ],

  recentHighlights: [
    {
      id: 'hl-vision',
      category: 'Institutional Governance',
      date: '2025 – 2030 Mandate',
      title: 'Autonomous Academic Vision & Interdisciplinary Curriculum Framework',
      summary:
        'Introduced modular credit pathways integrating foundational computing theory with applied systems design studios and ethical AI governance.',
      targetPage: 'leadership',
      actionLabel: 'Read Vision & Governance',
    },
    {
      id: 'hl-lab',
      category: 'Sponsored Research',
      date: '2024 – 2027 Cycle',
      title: 'Centre for Autonomous & Distributed Computing Systems Expansion',
      summary:
        'Commissioned high-density edge telemetry testbeds supporting doctoral fellows and national collaborative engineering grants.',
      targetPage: 'laboratory',
      actionLabel: 'Inspect Laboratory Facilities',
    },
    {
      id: 'hl-mentorship',
      category: 'Pedagogy & Mentorship',
      date: 'Academic Year 2025–26',
      title: 'Graduate Seminar Series & Doctoral Supervision Colloquium',
      summary:
        'Mentoring active postgraduate and doctoral scholars through structured research clinics, peer-review workshops, and international symposia.',
      targetPage: 'mentorship',
      actionLabel: 'Explore Scholar Mentorship',
    },
  ],

  leadership: {
    philosophyQuote:
      'A lasting academic institution is built not merely upon infrastructure, but upon intellectual integrity, shared faculty governance, and the courage to prepare students for problems not yet formulated.',
    philosophyAttribution: 'Dr. Sanjay Deshmukh — Convocation Address (Sample Excerpt)',
    visionTitle: 'Institutional Vision 2030',
    visionBody:
      'To cultivate an autonomous, research-intensive engineering institution recognized globally for principled technological innovation, transparent academic governance, and accessible excellence across socio-economic communities.',
    missionTitle: 'Executive Mission & Academic Stewardship',
    missionBody:
      'Empower faculty autonomy through sustained research infrastructure, align curricula with rigorous first-principles inquiry and industry practice, and uphold uncompromising standards in accreditation, ethics, and student welfare.',
    convocationImage: '/src/assets/images/leadership_convocation_1797068792159.webp',
    convocationCaption:
      'Fig. 03 — Annual Academic Senate & Institutional Governance Council Deliberation.',
    initiatives: [
      {
        id: 'init-01',
        pillarCode: '01. Curriculum Autonomy',
        title: 'Outcome-Based Modular Engineering Curriculum',
        horizon: '2022 – 2026',
        summary:
          'Redesigned engineering degree pathways around studio-based systems laboratories, computational mathematics, and mandatory humanities electives.',
        deliverables: [
          'Flexible honours & minor degree specializations in Autonomous Computing',
          'Industry-co-authored capstone evaluation rubrics',
          'Continuous faculty pedagogical development seminars',
        ],
        outcomeMetric: '100% Programme Alignment with National Credit Framework (Sample)',
      },
      {
        id: 'init-02',
        pillarCode: '02. Research Ecosystem',
        title: 'Institutional Research & Incubation Catalyst',
        horizon: '2021 – Present',
        summary:
          'Established seed-grant mechanisms for early-career faculty, streamlined patent filing desks, and expanded translational incubation partnerships.',
        deliverables: [
          'Dedicated pre-incubation studio for student hardware & software ventures',
          'Annual intramural seed funding for interdisciplinary prototypes',
          'Centralized high-performance computing cluster access',
        ],
        outcomeMetric: '18 Translational Prototypes & 12 Institutional Patents Filed (Sample)',
      },
      {
        id: 'init-03',
        pillarCode: '03. Global Collaborations',
        title: 'International Academic Mobility & Twin-Lab Alliances',
        horizon: '2023 – 2028',
        summary:
          'Formalized bilateral research consortia enabling joint doctoral co-supervision, visiting scholar fellowships, and shared symposium proceedings.',
        deliverables: [
          'Joint graduate colloquia with partner technical universities',
          'Co-supervised doctoral thesis exchange fellowships',
          'Open-access digital monograph repository',
        ],
        outcomeMetric: '9 Active Bilateral Academic MoUs Across 4 Regions (Sample)',
      },
      {
        id: 'init-04',
        pillarCode: '04. Campus Stewardship',
        title: 'Sustainable Campus & Digital Governance',
        horizon: '2020 – Present',
        summary:
          'Modernized academic administration with transparent digital examination workflows, energy-audited laboratory buildings, and solar microgrids.',
        deliverables: [
          'Paperless Academic Council & examination audit workflow',
          'Campus-wide solar energy offset and rainwater harvesting grid',
          'Accessible learning commons with extended research hours',
        ],
        outcomeMetric: '42% Reduction in Campus Grid Energy Draw (Sample)',
      },
    ],
    governanceRoles: [
      {
        id: 'gov-1',
        body: 'Board of Governors (BoG)',
        designation: 'Ex-Officio Member Secretary',
        tenure: '2018 – Present',
        mandate:
          'Stewards institutional fiscal policy, capital infrastructure allocation, and long-horizon strategic planning.',
      },
      {
        id: 'gov-2',
        body: 'Academic Council & Senate',
        designation: 'Chairperson',
        tenure: '2018 – Present',
        mandate:
          'Presides over degree regulations, interdisciplinary syllabus approvals, and academic assessment standards.',
      },
      {
        id: 'gov-3',
        body: 'Internal Quality Assurance Cell (IQAC)',
        designation: 'Chair & Institutional Coordinator',
        tenure: '2018 – Present',
        mandate:
          'Directs periodic academic audits, accreditation readiness reviews, and faculty appraisal benchmarks.',
      },
      {
        id: 'gov-4',
        body: 'Institutional Research & Ethics Committee',
        designation: 'Senior Presiding Member',
        tenure: '2016 – Present',
        mandate:
          'Oversees data governance, authorship integrity, and human-subject compliance across sponsored research.',
      },
      {
        id: 'gov-5',
        body: 'University Board of Studies (Computing)',
        designation: 'Nominated Expert Member',
        tenure: '2020 – Present',
        mandate:
          'Advises affiliated university departments on postgraduate computing curricula and doctoral examination standards.',
      },
    ],
    institutionalMilestones: [
      {
        id: 'im-2025',
        year: '2025',
        category: 'Global Recognition',
        title: 'International Symposium on Resilient Systems Hosted',
        description:
          'Convened 320+ researchers and academic leaders for a three-day colloquium on sustainable edge infrastructure (Sample).',
      },
      {
        id: 'im-2023',
        year: '2023',
        category: 'Accreditation',
        title: 'Conferred Institutional Autonomous Status & NAAC A+ Cycle',
        description:
          'Led comprehensive institutional self-study and peer review culminating in top-tier accreditation renewal (Sample).',
      },
      {
        id: 'im-2021',
        year: '2021',
        category: 'Infrastructure',
        title: 'Inauguration of Central Autonomous Systems Laboratory',
        description:
          'Established a 4,500 sq. ft. multidisciplinary research facility equipped with real-time hardware-in-the-loop benches (Sample).',
      },
      {
        id: 'im-2019',
        year: '2019',
        category: 'Digital Governance',
        title: 'Institutional Open-Access Digital Archive Launched',
        description:
          'Unified thesis repositories, syllabus archives, and faculty scholarship under a transparent institutional portal (Sample).',
      },
    ],
  },

  research: {
    metrics: [
      {
        id: 'res-hindex',
        numericValue: 54,
        label: 'h-index',
        context: 'Cumulative scholarly citation profile (Sample)',
      },
      {
        id: 'res-citations',
        numericValue: 9420,
        label: 'Total Citations',
        context: 'Across indexed journals & proceedings (Sample)',
      },
      {
        id: 'res-i10',
        numericValue: 142,
        label: 'i10-index',
        context: 'Works with 10+ scholarly citations (Sample)',
      },
      {
        id: 'res-patents',
        numericValue: 12,
        label: 'Patents Filed',
        context: 'Granted & published hardware/system filings (Sample)',
      },
      {
        id: 'res-phd',
        numericValue: 28,
        label: 'Ph.D. Scholars',
        context: 'Awarded & currently supervised researchers (Sample)',
      },
    ],
    innovationPillars: [
      {
        code: '01. Edge Resilience',
        title: 'Deterministic Consensus Under Partition',
        summary:
          'Designing bounded-round distributed protocols that maintain safety and bounded latency across intermittent industrial wireless topologies.',
        metric: '37% Lower Tail Synchronization Latency (Sample Benchmark)',
      },
      {
        code: '02. Green Compute',
        title: 'Thermal-Aware & Carbon-Proportional Scheduling',
        summary:
          'Dynamic workload migration across heterogeneous edge accelerators and campus micro-clouds to curb peak thermal draw.',
        metric: '21% Energy Reduction Across Sustained Inference (Sample)',
      },
      {
        code: '03. Runtime Safety',
        title: 'Verifiable Cyber-Physical Assurance',
        summary:
          'Lightweight formal safety shields and hardware-rooted attestation wrappers for autonomous robotic field platforms.',
        metric: '18 KB SRAM Attestation Footprint (Sample)',
      },
    ],
    laboratory: {
      name: 'Centre for Autonomous & Distributed Computing Systems',
      subtitle: 'Flagship Systems Research & Instrumentation Facility (Sample Lab)',
      established: 'Established 2015 · Expanded 2021',
      location: 'Academic Block B, Second Floor · Rooms 204–208',
      areaSqFt: '4,500 sq. ft. Dedicated Instrumentation Space (Sample)',
      description:
        'The laboratory investigates deterministic scheduling, fault-tolerant edge orchestration, and energy-proportional computing architectures for mission-critical cyber-physical infrastructure. Equipped for both theoretical verification and hardware-in-the-loop prototyping.',
      image: '/src/assets/images/research_laboratory_1797068793835.webp',
      imageCaption:
        'Fig. 04 — Autonomous Systems Instrumentation Bench & Edge Telemetry Cluster.',
      focusAreas: [
        {
          title: 'Deterministic Edge Consensus',
          description:
            'Low-overhead Byzantine and crash-fault tolerance protocols tailored for bandwidth-constrained industrial sensor topologies.',
        },
        {
          title: 'Energy-Proportional Distributed Systems',
          description:
            'Thermal-aware workload migration and dynamic voltage scheduling across heterogeneous embedded clusters.',
        },
        {
          title: 'Verifiable Cyber-Physical Control',
          description:
            'Formal runtime assurance wrappers guaranteeing safety bounds for autonomous mobile platforms.',
        },
        {
          title: 'Privacy-Preserving Federated Telemetry',
          description:
            'Split-learning compression schemes enabling collaborative diagnostic models without raw institutional data egress.',
        },
      ],
      equipmentHighlights: [
        {
          name: '16-Node Heterogeneous Edge & GPU Compute Rack',
          specification: 'Dual-10GbE TSN Fabric · Hardware PTP Synchronization',
          purpose: 'Evaluating distributed consensus protocols and federated telemetry benchmarks.',
        },
        {
          name: 'Hardware-in-the-Loop (HIL) Oscilloscope Benches',
          specification: '4-Channel Mixed-Signal Analyzers · Microsecond Triggering',
          purpose: 'Measuring deterministic interrupt latency and power-rail transients on embedded cores.',
        },
        {
          name: 'Autonomous Quadruped & Wheeled Robotics Platforms',
          specification: '3D LiDAR + Stereo Depth + Onboard Jetson Compute',
          purpose: 'Field validation of verifiable runtime safety monitors and SLAM pipelines.',
        },
        {
          name: 'FPGA Time-Sensitive Switching Testbed',
          specification: 'Multi-Port Deterministic Ring Emulation Chassis',
          purpose: 'Prototyping hardware-assisted packet scheduling and zero-trust attestation cores.',
        },
      ],
      labPolicies: [
        'Open weekly research colloquia every Thursday at 16:00 IST for undergraduate honours and doctoral scholars.',
        'Mandatory reproducibility checklists and open artifact versioning for all laboratory publications.',
        'Joint academic-industry instrumentation access available via approved institutional research proposals.',
      ],
    },
    publications: [
      {
        id: 'pub-2025-01',
        title:
          'Deterministic Edge Consensus Under Intermittent Link Partitioning in Cyber-Physical Grids',
        authors: 'S. Deshmukh, A. Kulkarni, M. Narayanan',
        venue: 'Sample Transactions on Distributed & Autonomous Systems',
        year: 2025,
        category: 'Journal',
        volumeIssue: 'Vol. 19, No. 2, pp. 114–129',
        doi: '10.0000/sample.tdas.2025.0192',
        externalUrl: 'https://scholar.google.com/',
        abstract:
          'We formulate a bounded-round consensus protocol for geo-distributed edge controllers experiencing asymmetric packet loss. Experimental validation across a 24-node hardware testbed demonstrates a 37% reduction in tail synchronization latency compared against classical Raft variants.',
        keywords: ['Edge Consensus', 'Fault Tolerance', 'Cyber-Physical Systems'],
        citationsCount: 42,
      },
      {
        id: 'pub-2024-01',
        title:
          'Thermal-Aware Workload Orchestration for Heterogeneous Embedded AI Accelerators',
        authors: 'R. Joshi, S. Deshmukh, K. Iyer',
        venue: 'Sample Journal of Sustainable Computing Architecture',
        year: 2024,
        category: 'Journal',
        volumeIssue: 'Vol. 14, No. 4, pp. 402–418',
        doi: '10.0000/sample.jsca.2024.0418',
        externalUrl: 'https://scholar.google.com/',
        abstract:
          'This article introduces a lightweight thermal-predictive scheduler that balances inference throughput against junction temperature constraints on compact neural accelerators, achieving 21% energy savings under sustained vision workloads.',
        keywords: ['Sustainable Computing', 'Embedded AI', 'Scheduling'],
        citationsCount: 89,
      },
      {
        id: 'pub-2024-02',
        title:
          'Zero-Trust Firmware Attestation for Resource-Constrained Industrial Microcontrollers',
        authors: 'S. Deshmukh, P. Gokhale',
        venue: 'Proceedings of the International Symposium on Resilient Systems (Sample)',
        year: 2024,
        category: 'Conference',
        volumeIssue: 'Symposium Proceedings, pp. 78–89',
        doi: '10.0000/sample.isrs.2024.0078',
        externalUrl: 'https://orcid.org/',
        abstract:
          'Proposes a compact hardware-rooted remote attestation scheme operating within 18 KB SRAM budgets, enabling continuous verification of safety-critical field controllers without halting deterministic control loops.',
        keywords: ['Security', 'Attestation', 'Embedded Systems'],
        citationsCount: 64,
      },
      {
        id: 'pub-2023-01',
        title:
          'Adaptive Split-Federated Diagnostics for Multi-Campus Manufacturing Testbeds',
        authors: 'N. Bhatia, S. Deshmukh, V. Rao',
        venue: 'Sample IEEE/ACM Conference on Edge Intelligence',
        year: 2023,
        category: 'Conference',
        volumeIssue: 'Proceedings Vol. 8, pp. 210–221',
        doi: '10.0000/sample.cei.2023.0210',
        externalUrl: 'https://scholar.google.com/',
        abstract:
          'Demonstrates gradient-quantized split-federated learning across five geographically separated metrology benches, cutting uplink bandwidth consumption by 64% while preserving diagnostic F1 parity.',
        keywords: ['Federated Learning', 'Bandwidth Compression', 'Metrology'],
        citationsCount: 118,
      },
      {
        id: 'pub-2023-02',
        title:
          'Apparatus and Method for Deterministic Time-Sensitive Packet Switching in Edge Rings',
        authors: 'S. Deshmukh, A. Kulkarni (Inventors)',
        venue: 'Sample Patent & Intellectual Property Registry',
        year: 2023,
        category: 'Patent & Monograph',
        volumeIssue: 'Patent Filing Ref. IN-SAMPLE-2023-4410',
        doi: '10.0000/sample.pat.2023.4410',
        externalUrl: 'https://orcid.org/',
        abstract:
          'Describes a deterministic ring-topology packet scheduler employing dual hardware timestamp queues to guarantee microsecond-level jitter bounds for industrial robotics telemetry.',
        keywords: ['Time-Sensitive Networking', 'Patent', 'Hardware Switching'],
        citationsCount: 19,
      },
      {
        id: 'pub-2022-01',
        title:
          'Foundations of Resilient Distributed Architecture: Principles & Verification (Monograph)',
        authors: 'S. Deshmukh',
        venue: 'Sample University Press — Engineering Monograph Series',
        year: 2022,
        category: 'Patent & Monograph',
        volumeIssue: 'ISBN 978-0-0000-0000-0 (Sample)',
        doi: '10.0000/sample.monograph.2022',
        externalUrl: 'https://scholar.google.com/',
        abstract:
          'A graduate-level reference monograph synthesizing formal state-machine verification, clock synchronization, and fault-injection methodology for practising systems engineers and doctoral candidates.',
        keywords: ['Monograph', 'Distributed Systems', 'Formal Verification'],
        citationsCount: 215,
      },
      {
        id: 'pub-2021-01',
        title:
          'Energy-Balanced Task Migration Across Heterogeneous Campus Micro-Clouds',
        authors: 'S. Deshmukh, D. Patwardhan',
        venue: 'Sample International Journal of Parallel & Cloud Computing',
        year: 2021,
        category: 'Journal',
        volumeIssue: 'Vol. 11, No. 3, pp. 185–201',
        doi: '10.0000/sample.ijpcc.2021.0185',
        externalUrl: 'https://scholar.google.com/',
        abstract:
          'Evaluates live container checkpointing policies across mixed-architecture server nodes, reducing peak cooling demand during academic examination and simulation spikes.',
        keywords: ['Micro-Clouds', 'Energy Efficiency', 'Task Migration'],
        citationsCount: 152,
      },
    ],
    patents: [
      {
        id: 'pat-01',
        title: 'Deterministic Time-Sensitive Packet Switching Core for Edge Rings',
        inventors: 'S. Deshmukh, A. Kulkarni',
        filingNumber: 'IN-SAMPLE-2023-4410',
        year: '2023',
        status: 'Granted (Sample)',
        jurisdiction: 'National Patent Office (Sample)',
        abstract:
          'Hardware-assisted dual-queue timestamp scheduler guaranteeing sub-microsecond jitter bounds across ring-connected robotics and telemetry nodes.',
        claimSummary:
          '14 claims covering deterministic arbitration logic, fallback ring healing, and zero-copy DMA telemetry buffering.',
      },
      {
        id: 'pat-02',
        title: 'Low-SRAM Hardware-Rooted Firmware Attestation Module for Field Controllers',
        inventors: 'S. Deshmukh, P. Gokhale',
        filingNumber: 'IN-SAMPLE-2024-1182',
        year: '2024',
        status: 'Published (Sample)',
        jurisdiction: 'National Patent Office (Sample)',
        abstract:
          'Cryptographic attestation pipeline executing integrity proofs in parallel with real-time control interrupts within an 18 KB SRAM footprint.',
        claimSummary:
          '9 claims addressing split-hash verification windows and deterministic watchdog reset immunity.',
      },
      {
        id: 'pat-03',
        title: 'Thermal-Predictive Workload Allocator for Clustered Embedded Accelerators',
        inventors: 'R. Joshi, S. Deshmukh, K. Iyer',
        filingNumber: 'IN-SAMPLE-2025-0309',
        year: '2025',
        status: 'Under Examination (Sample)',
        jurisdiction: 'National Patent Office (Sample)',
        abstract:
          'Closed-loop inference scheduling controller combining on-die thermal gradients with deadline-aware voltage scaling.',
        claimSummary:
          '11 claims covering predictive thermal throttling avoidance and multi-node task migration.',
      },
    ],
    books: [
      {
        id: 'book-01',
        title: 'Foundations of Resilient Distributed Architecture: Principles & Verification',
        role: 'Sole Author',
        publisher: 'Sample University Press — Engineering Monograph Series',
        year: '2022',
        isbn: 'ISBN 978-0-0000-0000-0 (Sample)',
        pages: '412 Pages · Hardcover & Digital Archive',
        summary:
          'A graduate textbook and research monograph bridging formal state-machine verification, logical time synchronization, and practical fault-injection engineering.',
        chapters: [
          'Logical Clocks, Vector Causality & Asynchronous Snapshots',
          'State-Machine Replication & Deterministic Quorum Proofs',
          'Partition Recovery, Time-Sensitive Edge Rings & Telemetry',
          'Case Studies in Verifiable Cyber-Physical Infrastructure',
        ],
      },
      {
        id: 'book-02',
        title: 'Autonomous Systems & Sustainable Computing: Edited Symposium Compendium',
        role: 'Volume Editor',
        publisher: 'Sample Technical Academic Press',
        year: '2024',
        isbn: 'ISBN 978-0-0000-0001-7 (Sample)',
        pages: '296 Pages · Peer-Reviewed Edited Volume',
        summary:
          'Curated anthology of invited chapters examining energy-proportional edge architectures, federated diagnostics, and safety assurance in autonomous systems.',
        chapters: [
          'Editorial Preface: Engineering Responsibility at Civic Scale',
          'Carbon-Aware Scheduling in Academic & Industrial Clusters',
          'Hardware Security Primitives for Resource-Constrained Devices',
        ],
      },
    ],
    projects: [
      {
        id: 'proj-01',
        title: 'Resilient Edge Telemetry Fabric for Renewable Microgrids',
        fundingAgency: 'National Science & Engineering Grant Council (Sample)',
        role: 'Principal Investigator',
        grantAmount: '₹1.85 Cr (Sample)',
        duration: '2024 – 2027',
        status: 'Active',
        domain: 'Distributed Energy Systems',
        collaborators: 'Sample Power Systems Institute & Grid Innovation Lab',
        summary:
          'Designing fault-tolerant real-time telemetry nodes capable of sub-cycle fault isolation across distributed solar-battery microgrids.',
        outcomes: [
          '24-node hardware-in-the-loop microgrid consensus testbed deployed',
          '2 doctoral fellowships funded across 36 months',
          'Open benchmark telemetry dataset released for academic validation',
        ],
      },
      {
        id: 'proj-02',
        title: 'Verifiable Autonomy Stack for Precision Agricultural Rovers',
        fundingAgency: 'Ministry of Electronics & Innovation Fellowship (Sample)',
        role: 'Co-Principal Investigator',
        grantAmount: '₹1.20 Cr (Sample)',
        duration: '2023 – 2026',
        status: 'Active',
        domain: 'Cyber-Physical Robotics',
        collaborators: 'Regional Agricultural Engineering Directorate',
        summary:
          'Developing low-power SLAM localization and deterministic safety monitors for semi-structured orchard environments.',
        outcomes: [
          'Field prototype evaluated across 3 regional test orchards',
          'Published zero-trust firmware attestation specification',
          'Co-supervised 4 postgraduate engineering theses',
        ],
      },
      {
        id: 'proj-03',
        title: 'Hardware-Rooted Attestation Core for Industrial IoT Gateways',
        fundingAgency: 'Industry-Sponsored Systems Consortium (Sample)',
        role: 'Principal Investigator',
        grantAmount: '₹68 Lakhs (Sample)',
        duration: '2020 – 2023',
        status: 'Completed',
        domain: 'Embedded Hardware Security',
        collaborators: 'Embedded Systems Industry Partner',
        summary:
          'Delivered open verification benchmarks and FPGA reference cores for secure remote firmware auditing.',
        outcomes: [
          'Delivered verified FPGA reference RTL core to consortium',
          'Resulted in 3 peer-reviewed publications and 1 patent filing',
          'Integrated into undergraduate hardware security laboratory modules',
        ],
      },
    ],
    collaborations: [
      {
        institution: 'Sample Technical University Partner Lab',
        country: 'Germany',
        focus: 'Time-Sensitive Cyber-Physical Networking & Doctoral Exchange',
        since: 'Since 2021',
      },
      {
        institution: 'Sample Nordic Institute for Sustainable Computing',
        country: 'Sweden',
        focus: 'Carbon-Aware Distributed Workload Scheduling',
        since: 'Since 2023',
      },
      {
        institution: 'Sample National Centre for Embedded Systems',
        country: 'India',
        focus: 'Indigenous Hardware Attestation & Autonomous Testbeds',
        since: 'Since 2019',
      },
    ],
  },

  teaching: {
    philosophyHeadline: 'Pedagogy Rooted in First Principles & Studio Inquiry',
    philosophyParagraphs: [
      'Engineering education transcends syntax and transient toolchains. Every lecture and laboratory seminar is designed to cultivate structural intuition: how memory hierarchies shape algorithmic performance, why distributed protocols fail under partial partitions, and how ethical judgment governs systems deployed in society.',
      'Across undergraduate lectures and doctoral mentorship clinics, students engage with primary research literature, construct hardware-grounded prototypes, and defend architectural trade-offs before peers—building habits of precision, intellectual honesty, and lifelong scholarly curiosity.',
    ],
    mentorshipImage: '/src/assets/images/mentorship_seminar_1797068793575.webp',
    mentorshipCaption:
      'Fig. 05 — Postgraduate Systems Design Colloquium & Circuit Verification Clinic.',
    symposiumImage: '/src/assets/images/symposium_lecture_1797068793398.webp',
    symposiumCaption:
      'Fig. 06 — Keynote Address at the International Engineering Symposium.',
    pedagogicalPillars: [
      {
        title: 'Studio-Based Systems Labs',
        summary:
          'Every theoretical lecture pairs directly with a hardware or kernel-level laboratory where failure modes are observed empirically.',
      },
      {
        title: 'Primary Literature Seminars',
        summary:
          'Students critique foundational computing papers alongside contemporary benchmarks rather than memorizing static textbook summaries.',
      },
      {
        title: 'Oral Defense & Rubric Clarity',
        summary:
          'Structured viva-voce reviews train engineers to articulate architectural trade-offs with clarity and mathematical precision.',
      },
    ],
    courses: [
      {
        id: 'cs-601',
        code: 'CS 601',
        title: 'Distributed Systems & Fault-Tolerant Architecture',
        level: 'Postgraduate & Doctoral',
        term: 'Autumn Semester',
        credits: '4 Credits · 3L + 2Lab',
        description:
          'Rigorous examination of logical clocks, state-machine replication, Byzantine consensus, and geo-distributed consistency models.',
        syllabusTopics: [
          'Lamport Clocks, Vector Timestamps & Global Snapshots',
          'Paxos, Raft & Viewstamped Replication Proofs',
          'Byzantine Fault Tolerance & Cryptographic Quorums',
          'Distributed Storage Engines & Partition Recovery Labs',
        ],
        assessmentModel: '40% Systems Implementation Labs · 30% Literature Seminar · 30% Written Exam',
      },
      {
        id: 'cs-514',
        code: 'CS 514',
        title: 'Autonomous Cyber-Physical Systems',
        level: 'Postgraduate & Doctoral',
        term: 'Spring Semester',
        credits: '4 Credits · 3L + 2Lab',
        description:
          'Integration of real-time scheduling, sensor fusion, and formal runtime safety monitors on embedded robotic platforms.',
        syllabusTopics: [
          'Deterministic Real-Time Operating Systems & WCET Analysis',
          'Kalman Filtering & Multi-Sensor Telemetry Fusion',
          'Control-Theoretic Stability & Runtime Assurance Shields',
          'Hardware-in-the-Loop Autonomous Navigation Capstone',
        ],
        assessmentModel: '50% Hardware Capstone · 25% Formal Verification Briefs · 25% Viva Voce',
      },
      {
        id: 'cs-402',
        code: 'CS 402',
        title: 'Operating Systems & Kernel Engineering',
        level: 'Undergraduate',
        term: 'Autumn Semester',
        credits: '4 Credits · 3L + 2Lab',
        description:
          'Foundational systems course exploring virtual memory, concurrency synchronization, file system journaling, and kernel-space debugging.',
        syllabusTopics: [
          'Process Scheduling, Context Switching & Trap Handling',
          'Page Tables, TLB Shootdowns & Copy-on-Write Memory',
          'Lock-Free Synchronization & Deadlock Avoidance',
          'Crash-Consistent File Systems & Storage Drivers',
        ],
        assessmentModel: '45% Kernel Lab Modules · 20% Mid-Term · 35% Comprehensive Examination',
      },
      {
        id: 'cs-308',
        code: 'CS 308',
        title: 'Computer Architecture & Hardware Organization',
        level: 'Undergraduate',
        term: 'Spring Semester',
        credits: '3 Credits · 3L',
        description:
          'Instruction set architecture, pipelined datapaths, cache coherence protocols, and quantitative performance analysis.',
        syllabusTopics: [
          'RISC-V Pipeline Design & Hazard Mitigation',
          'Multi-Level Cache Hierarchies & MESI Coherence',
          'Branch Prediction & Out-of-Order Execution',
          'Memory Consistency Models & Accelerator Interfaces',
        ],
        assessmentModel: '35% Architecture Simulation Labs · 25% Quizzes · 40% Final Exam',
      },
    ],
    scholars: [
      {
        id: 'sch-01',
        scholarName: 'Dr. Ananya Kulkarni (Sample)',
        program: 'Ph.D. Dissertation',
        year: 'Awarded 2024',
        researchArea: 'Distributed Consensus',
        thesisTitle: 'Bounded-Latency Consensus Protocols for Partitioned Edge Topologies',
        outcome: 'Assistant Professor, Sample Institute of Technology',
      },
      {
        id: 'sch-02',
        scholarName: 'Dr. Rohan Joshi (Sample)',
        program: 'Ph.D. Dissertation',
        year: 'Awarded 2023',
        researchArea: 'Embedded AI Scheduling',
        thesisTitle: 'Thermal-Aware Scheduling on Embedded Neural Accelerators',
        outcome: 'Principal Systems Architect, Autonomous Mobility Lab',
      },
      {
        id: 'sch-03',
        scholarName: 'Priya Gokhale (Sample)',
        program: 'M.Tech. Thesis',
        year: 'Completed 2024',
        researchArea: 'Firmware Security',
        thesisTitle: 'Lightweight Hardware Attestation for Deterministic Field Controllers',
        outcome: 'Doctoral Fellow, European Cyber-Physical Consortium',
      },
      {
        id: 'sch-04',
        scholarName: 'Siddharth Nair (Sample)',
        program: 'M.Tech. Thesis',
        year: 'In Progress (2025)',
        researchArea: 'Federated Telemetry',
        thesisTitle: 'Split-Federated Telemetry Compression for Microgrid Inverters',
        outcome: 'Graduate Research Assistant, Autonomous Systems Lab',
      },
      {
        id: 'sch-05',
        scholarName: 'Meera Deshpande & Team (Sample)',
        program: 'Undergraduate Honors',
        year: 'Honors 2024',
        researchArea: 'Time-Sensitive Networking',
        thesisTitle: 'Time-Sensitive Ethernet Ring Switch on FPGA Testbed',
        outcome: 'Best Undergraduate Capstone Award · IEEE Student Paper',
      },
      {
        id: 'sch-06',
        scholarName: 'Kabir Verma (Sample)',
        program: 'Undergraduate Honors',
        year: 'Honors 2025',
        researchArea: 'Kernel Telemetry',
        thesisTitle: 'Deterministic Kernel Tracer for Real-Time Robotics Workloads',
        outcome: 'Admitted to M.S. Systems Research Programme',
      },
    ],
    supervisionFramework: [
      {
        step: '01',
        title: 'Problem Formulation & Literature Clinic',
        detail:
          'First-semester scholars complete a critical survey of 30+ foundational papers to isolate an open systems bottleneck.',
      },
      {
        step: '02',
        title: 'Weekly Bench & Proof Reviews',
        detail:
          'Bi-directional critique combining formal state-machine invariants with hardware oscilloscope or cluster telemetry.',
      },
      {
        step: '03',
        title: 'Scholarly Writing & Open Artifact Release',
        detail:
          'Every dissertation culminates in peer-reviewed archival publication and reproducible benchmark scripts.',
      },
    ],
    events: [
      {
        id: 'ev-01',
        date: 'November 2025',
        year: 2025,
        type: 'Keynote Address',
        title: 'Engineering Autonomy: Bridging First-Principles Theory and Civic Scale',
        venue: 'International Engineering Symposium (IES), Auditorium Hall A (Sample)',
        audience: '450+ Academic Leaders, Faculty & Doctoral Researchers',
        summary:
          'Delivered the opening plenary examining curriculum resilience, ethical computation, and institutional research stewardship.',
      },
      {
        id: 'ev-02',
        date: 'August 2025',
        year: 2025,
        type: 'Conference Chair',
        title: 'General Co-Chair — Workshop on Resilient Cyber-Physical Infrastructure',
        venue: 'Sample National Institute of Engineering, Pune',
        audience: 'International Program Committee & 180 Symposium Delegates',
        summary:
          'Chaired technical program committee reviewing 94 submissions and moderating the doctoral consortium.',
      },
      {
        id: 'ev-03',
        date: 'March 2025',
        year: 2025,
        type: 'Invited Workshop',
        title: 'Faculty Development Programme on Outcome-Based Systems Pedagogy',
        venue: 'DYPCOEI Academic Innovation Series (Sample)',
        audience: '65 Engineering Faculty Members & Curriculum Leads',
        summary:
          'Led two-day hands-on curriculum design workshop on rubric calibration, studio laboratories, and research mentorship.',
      },
      {
        id: 'ev-04',
        date: 'October 2024',
        year: 2024,
        type: 'Guest Lecture',
        title: 'Formal Runtime Assurance in Safety-Critical Autonomous Vehicles',
        venue: 'Distinguished Lecture Series · Dept. of Electrical & Computer Engineering',
        audience: 'Postgraduate Scholars & Industry Research Fellows',
        summary:
          'Presented live hardware-in-the-loop verification benchmarks to postgraduate researchers and industry fellows.',
      },
      {
        id: 'ev-05',
        date: 'February 2023',
        year: 2023,
        type: 'Keynote Address',
        title: 'Sustainable Edge Compute Architectures for Smart Campuses',
        venue: 'National Conference on Green Engineering & Digital Governance (Sample)',
        audience: '300+ Institutional Heads & Systems Engineers',
        summary:
          'Outlined empirical energy-proportional scheduling strategies deployed across campus micro-clouds.',
      },
    ],
    gallery: [
      {
        id: 'gal-01',
        title: 'Keynote Plenary at the International Engineering Symposium',
        category: 'Teaching & Symposia',
        date: 'November 2025',
        location: 'Main Symposium Auditorium',
        caption:
          'Delivering the plenary lecture on resilient engineering institutions and autonomous curriculum reform.',
        image: '/src/assets/images/symposium_lecture_1797068793398.webp',
        aspect: 'wide',
      },
      {
        id: 'gal-02',
        title: 'Postgraduate Systems Colloquium & Schematic Review',
        category: 'Teaching & Symposia',
        date: 'September 2025',
        location: 'Graduate Seminar Room 302',
        caption:
          'Weekly doctoral and postgraduate seminar reviewing distributed hardware schematics and consensus proofs.',
        image: '/src/assets/images/mentorship_seminar_1797068793575.webp',
        aspect: 'landscape',
      },
      {
        id: 'gal-03',
        title: 'Autonomous Systems & Robotics Instrumentation Bench',
        category: 'Research & Lab',
        date: 'June 2025',
        location: 'Centre for Autonomous Systems, Block B',
        caption:
          'Researchers calibrating quadruped robotics hardware alongside real-time telemetry oscilloscopes.',
        image: '/src/assets/images/research_laboratory_1797068793835.webp',
        aspect: 'landscape',
      },
      {
        id: 'gal-04',
        title: 'Annual Academic Senate & Governance Council',
        category: 'Campus & Governance',
        date: 'April 2025',
        location: 'Council Chamber, Heritage Wing',
        caption:
          'Statutory Senate deliberation approving autonomous honours tracks and research seed endowments.',
        image: '/src/assets/images/leadership_convocation_1797068792159.webp',
        aspect: 'landscape',
      },
      {
        id: 'gal-05',
        title: 'Main Academic Quadrangle & Engineering Colonnade',
        category: 'Campus & Governance',
        date: 'January 2025',
        location: 'Central Campus Courtyard',
        caption:
          'Evening illumination across the limestone colonnade and landscaped student commons.',
        image: '/src/assets/images/campus_architecture_1797068792758.webp',
        aspect: 'wide',
      },
      {
        id: 'gal-06',
        title: 'Principal’s Study & Central Reference Library',
        category: 'Campus & Governance',
        date: 'December 2024',
        location: 'Central Library Reading Room',
        caption:
          'Official academic portrait captured inside the heritage engineering reference library.',
        image: '/src/assets/images/professor_portrait_1797068791638.webp',
        aspect: 'portrait',
      },
    ],
  },

  awards: [
    {
      id: 'aw-2025',
      year: '2025',
      title: 'Distinguished Institutional Leadership Citation (Sample)',
      conferringBody: 'National Forum for Autonomous Engineering Colleges',
      category: 'Institutional',
      location: 'New Delhi (Sample)',
      citation:
        'Recognized for exemplary autonomous academic governance, research seed endowments, and student-centric curriculum transformation.',
    },
    {
      id: 'aw-2024',
      year: '2024',
      title: 'Best Systems Paper Commendation (Sample)',
      conferringBody: 'International Symposium on Resilient Systems',
      category: 'Research Excellence',
      location: 'Bengaluru (Sample)',
      citation:
        'Awarded for pioneering hardware-rooted remote attestation protocols operating within deterministic industrial microcontroller budgets.',
    },
    {
      id: 'aw-2022',
      year: '2022',
      title: 'Senior Academic Fellow Induction (Sample)',
      conferringBody: 'Society for Computing Architecture & Distributed Systems',
      category: 'Fellowship',
      location: 'Mumbai (Sample)',
      citation:
        'Elected Fellow in acknowledgment of sustained scholarly monographs and two decades of doctoral research supervision.',
    },
    {
      id: 'aw-2019',
      year: '2019',
      title: 'Exemplary Postgraduate Mentor Award (Sample)',
      conferringBody: 'State Council of Technical Education',
      category: 'Pedagogy & Mentorship',
      location: 'Pune (Sample)',
      citation:
        'Honoured for mentoring graduate theses translating foundational computing research into societal and microgrid prototypes.',
    },
    {
      id: 'aw-2014',
      year: '2014',
      title: 'Visiting International Systems Research Fellowship (Sample)',
      conferringBody: 'European Cyber-Physical Research Network',
      category: 'Fellowship',
      location: 'Munich, Germany (Sample)',
      citation:
        'Awarded collaborative summer residency investigating time-sensitive switching fabrics for autonomous platforms.',
    },
  ],

  activities: [
    {
      id: 'act-01',
      category: 'Editorial Service',
      role: 'Editorial Advisory Board Member',
      organization: 'Journal of Resilient Cyber-Physical Architectures (Sample)',
      period: '2021 – Present',
      description:
        'Oversees peer-review standards, special issue curation on deterministic edge networks, and research reproducibility guidelines.',
    },
    {
      id: 'act-02',
      category: 'Accreditation & Policy',
      role: 'Peer Review Assessor & Academic Audit Chair',
      organization: 'Autonomous Engineering Quality Consortium (Sample)',
      period: '2019 – Present',
      description:
        'Conducts institutional outcome-based education audits, laboratory readiness inspections, and governance policy evaluations across regional institutes.',
    },
    {
      id: 'act-03',
      category: 'Technical Societies',
      role: 'Executive Committee Member — Computing Chapter',
      organization: 'Regional Engineering & Technology Society (Sample)',
      period: '2017 – Present',
      description:
        'Coordinates annual faculty colloquia, student research paper competitions, and industry-academia standards roundtables.',
    },
    {
      id: 'act-04',
      category: 'Community & Industry',
      role: 'Faculty Advisor — Incubation & Innovation Studio',
      organization: 'DYPCOEI Incubation Centre & Regional Startups Cell (Sample)',
      period: '2020 – Present',
      description:
        'Mentors early-stage student engineering teams on intellectual property readiness, hardware prototyping, and sustainable civic deployments.',
    },
    {
      id: 'act-05',
      category: 'Technical Societies',
      role: 'Doctoral Thesis External Examiner',
      organization: 'Multiple State & National Technical Universities (Sample)',
      period: '2012 – Present',
      description:
        'Evaluated 35+ Ph.D. dissertations in distributed systems, embedded AI scheduling, and cyber-physical security.',
    },
  ],

  contact: {
    officeTitle: 'Office of the Principal & Professor of Advanced Computing',
    officeRoom: 'Administrative Wing, Room 101 · Academic Block A',
    institutionAddress:
      'Sample Institute of Engineering & Innovation, Knowledge Park Road, Pune 411000 (Sample Address)',
    email: 'principal.office@sample-institute.edu.example',
    phone: '+91 (020) 2400-0101 (Sample)',
    officeHours: 'Monday – Friday · 10:30 – 17:00 IST (By Prior Appointment)',
    socialLinks: [
      { label: 'Google Scholar', url: 'https://scholar.google.com/' },
      { label: 'ORCID Registry', url: 'https://orcid.org/' },
      { label: 'Scopus Profile', url: 'https://www.scopus.com/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    ],
  },
};
