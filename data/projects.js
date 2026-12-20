/**
 * Portfolio Data & Profile Configuration
 *
 * HOW TO UPDATE THIS FILE:
 * 1. Replace placeholder SVGs with real renders:
 *    - Export 1600x1000 (16:10) PNG or WebP renders from Fusion 360 / CATIA / ANSYS / Altair Inspire.
 *    - Save them in assets/<slug>/ using lowercase filenames (e.g., assets/chakra/cover.png).
 *    - Update `coverImage` and `gallery` entries below.
 * 2. Add verified metrics:
 *    - Populate `resultsMetrics` with objects like { label: "Mass Reduction", value: "34%", note: "Altair Inspire" }.
 *    - Empty arrays are cleanly omitted by the UI.
 * 3. Add optional 3D models:
 *    - Export from CAD to OBJ/FBX, convert to .glb (scaled 0.001 mm-to-m, +Y Up).
 *    - Save as assets/<slug>/model.glb and set `glbSrc: "assets/<slug>/model.glb"`.
 *    - Leave `glbSrc: ""` to keep the 2D gallery only (no 3D script loaded).
 */

window.PROFILE = {
  name: "Shaurya Pathania",
  role: "Mechanical Engineering Undergraduate | CAD, FEA & Structural Optimization",
  affiliation:
    "B.Tech Mechanical Engineering (Minor in Quantum Computing & Quantum Communication), Punjab Engineering College (PEC), Chandigarh",
  summary:
    "Focused on physics-accurate CAD assemblies, structural finite element analysis, topology optimization, and electromechanical prototyping.",
  positions: [
    "Research Intern, Electromagnetic-Mechanical Structures (PEC)",
    "Core Member, Mechanical Team & Logistics, Robotics Society (PEC)"
  ],
  links: {
    github: "https://github.com/Infurnus19",
    linkedin: "https://www.linkedin.com/in/shaurya-pathania",
    notion:
      "https://buttery-pigment-be9.notion.site/Shaurya-s-CAD-Portfolio-3382bb3688a6806db32aeace478903fb"
  },
  tools: [
    "Autodesk Fusion 360",
    "CATIA",
    "Siemens NX",
    "ANSYS Workbench",
    "Altair Inspire",
    "Altair HyperMesh",
    "Altair SimSolid",
    "PlatformIO / Arduino / ESP32",
    "Python / SQL"
  ],
  certifications: [
    {
      title: "CAD Design",
      issuer: "Udemy"
    },
    {
      title: "Project Management Foundations Awareness",
      issuer: "Credential"
    },
    {
      title: "Rheology Characterization",
      issuer: "Anton Paar"
    },
    {
      title: "Machine Learning",
      issuer: "NPTEL"
    }
  ]
};

window.PROJECTS = [
  {
    id: "PRJ-01",
    slug: "inspection-robot",
    title: "Six-Wheeled Security Inspection Robot",
    category: "CAD & Robotics",
    role: "Co-inventor",
    dateStatus: "April 2026 | Registered Design Patent",
    tools: ["CAD Assembly & Mechanical Design"],
    keySpec: "Design Patent No. 491819-001 (Patent Office, Government of India)",
    summary:
      "Co-invented six-wheeled security inspection robot granted a registered design patent in India.",
    coverImage: "assets/inspection-robot/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Develop a compact, six-wheeled mobile platform tailored for security inspection tasks with a cohesive mechanical envelope suitable for formal industrial design registration.",
    setupDetails: [
      "Full 3D mechanical assembly and external industrial design packaging.",
      "Six-wheeled chassis layout engineered for stability and inspection payload integration."
    ],
    resultsNotes: [
      "Granted Registered Design Patent No. 491819-001 by the Patent Office, Government of India (April 2026)."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/inspection-robot/cover.svg",
        caption: "PRJ-01 — Six-Wheeled Security Inspection Robot schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-02",
    slug: "chakra",
    title: "Chakra — Featherweight Combat Robot",
    category: "CAD & Robotics",
    role: "Mechanical Designer & Builder",
    dateStatus: "Featherweight Class (Robo Wars)",
    tools: ["Autodesk Fusion 360"],
    keySpec: "12–15 kg vertical spinner; Aluminum 6061-T6 tab-and-slot chassis",
    summary:
      "Combat robot chassis and mechanical layout engineered for competitive Robo Wars using a tab-and-slot Aluminum 6061-T6 architecture modeled in Autodesk Fusion 360.",
    coverImage: "assets/chakra/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Meet strict 12–15 kg featherweight class mass limits while surviving high-energy impacts and housing a vertical spinner weapon system.",
    setupDetails: [
      "Modeled in Autodesk Fusion 360 using a tab-and-slot interlocking chassis architecture.",
      "Primary structural material: Aluminum 6061-T6 for strength-to-weight efficiency and machinability."
    ],
    resultsNotes: [
      "Completed mechanical layout and tab-and-slot chassis packaging for competitive Robo Wars."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/chakra/cover.svg",
        caption: "PRJ-02 — Chakra Featherweight Combat Robot schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-03",
    slug: "drone-arm",
    title: "Drone Arm Topology Optimization & FEA",
    category: "FEA & Optimization",
    role: "Minor Project (SIRP)",
    dateStatus: "December 2026 | Siemens Industry Readiness Program",
    tools: ["Altair Inspire"],
    keySpec:
      "Steel AISI 304; M5 fasteners; cantilever supports; 25 N loads; 0.003 m min thickness",
    summary:
      "Minimum-mass topology optimization and finite element analysis of a structural drone arm under cantilever boundary conditions and 25 N applied loads in Altair Inspire, with a 0.003 m minimum thickness manufacturing constraint.",
    coverImage: "assets/drone-arm/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Minimize structural mass of a drone arm while respecting manufacturability (0.003 m minimum member thickness) and sustaining cantilever operational loads.",
    setupDetails: [
      "Material: Steel AISI 304.",
      "Boundary conditions: Cantilever supports at M5 fastener mounting locations.",
      "Loading: 25 N applied loads.",
      "Optimization objective: Minimum mass with 0.003 m minimum thickness constraint in Altair Inspire."
    ],
    resultsNotes: [
      "Completed topology optimization and FEA verification under the Siemens Industry Readiness Program (SIRP)."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/drone-arm/cover.svg",
        caption: "PRJ-03 — Drone Arm Topology Optimization schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-04",
    slug: "mre-characterization",
    title: "MRE Material Characterization & Test Fixtures",
    category: "FEA & Optimization",
    role: "Research Intern, Electromagnetic-Mechanical Structures",
    dateStatus: "March 2026 – Present | PEC Chandigarh",
    tools: ["ANSYS", "CATIA"],
    keySpec: "Magnetorheological Elastomers (MRE); custom assembly fixtures & test rigs",
    summary:
      "Simulation of Magnetorheological Elastomers and structural assemblies in ANSYS alongside custom assembly fixtures and mechanical test rigs designed in CATIA for physical prototyping.",
    coverImage: "assets/mre-characterization/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Characterize the coupled electromagnetic-mechanical behavior of Magnetorheological Elastomers (MRE) and provide repeatable physical test setups for specimen evaluation.",
    setupDetails: [
      "Numerical simulation of MRE specimens and structural assemblies in ANSYS.",
      "Custom assembly fixtures and mechanical test rigs designed in CATIA for physical prototyping."
    ],
    resultsNotes: [
      "Ongoing research internship work at Punjab Engineering College (PEC), Chandigarh."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/mre-characterization/cover.svg",
        caption: "PRJ-04 — MRE Material Characterization & Test Fixtures schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-05",
    slug: "aerospace",
    title: "Aerospace Surface Modeling & CFD/FEA",
    category: "Aerospace",
    role: "Independent Engineering Study",
    dateStatus: "Surface Modeling & Analysis",
    tools: ["Autodesk Fusion 360", "ANSYS Workbench"],
    keySpec: "F-16, B-2 stealth bomber, Airbus A350 wing surfaces",
    summary:
      "Complex aerodynamic surface modeling of an F-16, B-2 stealth bomber, and Airbus A350 wing in Autodesk Fusion 360 paired with concept-level aerodynamic and structural evaluation in ANSYS Workbench.",
    coverImage: "assets/aerospace/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Construct smooth, watertight multi-curvature aerodynamic surfaces suitable for downstream concept-level CFD and structural FEA evaluation.",
    setupDetails: [
      "Surface modeling of F-16, B-2 stealth bomber, and Airbus A350 wing geometries in Autodesk Fusion 360.",
      "Concept-level aerodynamic and structural evaluation in ANSYS Workbench."
    ],
    resultsNotes: [
      "Independent study demonstrating complex lofting, surface continuity, and simulation preparation."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/aerospace/cover.svg",
        caption: "PRJ-05 — Aerospace Surface Modeling & CFD/FEA schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-06",
    slug: "tuning-fork",
    title: "Tuning Fork Gyroscope Prototype",
    category: "Prototyping",
    role: "Prototype Developer",
    dateStatus: "December 2026 | Grade A",
    tools: ["PlatformIO", "Arduino Uno", "MPU-9250 IMU"],
    keySpec: "128 Hz, 256 Hz, 512 Hz tuning forks; piezoelectric sensors",
    summary:
      "Functional tuning fork gyroscope hardware prototype combining 128 Hz, 256 Hz, and 512 Hz tuning forks with piezoelectric sensing, an MPU-9250 IMU, and an Arduino Uno programmed via PlatformIO.",
    coverImage: "assets/tuning-fork/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Demonstrate vibratory Coriolis gyroscope principles using physical acoustic resonators coupled with low-cost piezoelectric transducers and inertial reference.",
    setupDetails: [
      "Mechanical resonators: 128 Hz, 256 Hz, and 512 Hz tuning forks.",
      "Sensing & compute: Piezoelectric sensors, MPU-9250 IMU, and Arduino Uno.",
      "Firmware & data acquisition developed in PlatformIO."
    ],
    resultsNotes: [
      "Completed functional hardware prototype and awarded Grade A (December 2026)."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/tuning-fork/cover.svg",
        caption: "PRJ-06 — Tuning Fork Gyroscope Prototype schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-07",
    slug: "robotic-arm",
    title: "Multi-DOF Robotic Arm Assembly",
    category: "CAD & Robotics",
    role: "CAD Designer",
    dateStatus: "Mechanical Assembly",
    tools: ["3D CAD Modeling"],
    keySpec: "Multi-degree-of-freedom articulated arm assembly",
    summary:
      "Mechanical design and multi-part CAD assembly of a multi-degree-of-freedom robotic arm focused on joint articulation, assembly constraints, and packaging.",
    coverImage: "assets/robotic-arm/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Design an articulated multi-DOF robotic arm with clean joint interfaces, proper kinematic constraints, and compact component packaging.",
    setupDetails: [
      "Multi-part 3D CAD assembly with defined revolute joint constraints and link clearances.",
      "Focused on mechanical packaging and range-of-motion verification."
    ],
    resultsNotes: [
      "Completed multi-DOF articulated arm CAD assembly."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/robotic-arm/cover.svg",
        caption: "PRJ-07 — Multi-DOF Robotic Arm Assembly schematic placeholder"
      }
    ]
  },
  {
    id: "PRJ-08",
    slug: "rc-boat",
    title: "Embedded RC Boat Prototype",
    category: "Prototyping",
    role: "Hardware & Embedded Builder",
    dateStatus: "DIY Hardware Prototype",
    tools: ["ESP32 / Arduino", "PlatformIO"],
    keySpec: "2S/3S 500–750 mAh LiPo; XY3606 / LM2596 buck converters; soldered perfboard",
    summary:
      "Weight-conscious remote-controlled boat prototype built around ESP32/Arduino control, 2S/3S 500–750 mAh LiPo power with XY3606/LM2596 DC-DC buck regulation, and soldered perfboard interconnects for reliability.",
    coverImage: "assets/rc-boat/cover.svg",
    glbSrc: "",
    problemConstraints:
      "Maintain low hull displacement weight while ensuring reliable power regulation and vibration-resistant electrical interconnects on water.",
    setupDetails: [
      "Controller: ESP32 / Arduino programmed via PlatformIO.",
      "Powertrain: 2S/3S 500–750 mAh LiPo battery with XY3606 / LM2596 DC-DC buck converters.",
      "Interconnects: Soldered perfboard assembly for mechanical reliability."
    ],
    resultsNotes: [
      "Built and tested functional weight-conscious RC boat hardware prototype."
    ],
    resultsMetrics: [],
    gallery: [
      {
        src: "assets/rc-boat/cover.svg",
        caption: "PRJ-08 — Embedded RC Boat Prototype schematic placeholder"
      }
    ]
  }
];
