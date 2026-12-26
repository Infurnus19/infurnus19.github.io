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
    coverImage: "assets/inspection-robot/01-isometric-cad.jpg.jpeg",
    glbSrc: "",
    problemConstraints:
      "Develop a compact, six-wheeled mobile platform tailored for security inspection tasks with a cohesive mechanical envelope suitable for formal industrial design registration.",
    setupDetails: [
      "Full 3D mechanical assembly and external industrial design packaging.",
      "Six-wheeled chassis layout engineered for stability and inspection payload integration."
    ],
    resultsNotes: [
      "Goal accomplished: Co-invented a cohesive six-wheeled security inspection platform and secured formal industrial design protection.",
      "Granted Registered Design Patent No. 491819-001 by the Patent Office, Government of India (April 2026)."
    ],
    resultsMetrics: [],
    videos: [],
    gallery: [
      {
        src: "assets/inspection-robot/01-isometric-cad.jpg.jpeg",
        caption: "Isometric CAD"
      },
      {
        src: "assets/inspection-robot/02-physical-prototype.jpg.jpeg",
        caption: "Physical Prototype"
      },
      {
        src: "assets/inspection-robot/03-design-patent-certificate.jpg.jpeg",
        caption: "Design Patent Certificate"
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
    coverImage: "assets/chakra/01-chassis-isometric-cad.jpg.jpeg",
    glbSrc: "",
    problemConstraints:
      "Meet strict 12–15 kg featherweight class mass limits while surviving high-energy impacts and housing a vertical spinner weapon system.",
    setupDetails: [
      "Modeled in Autodesk Fusion 360 using a tab-and-slot interlocking chassis architecture.",
      "Primary structural material: Aluminum 6061-T6 for strength-to-weight efficiency and machinability."
    ],
    resultsNotes: [
      "Goal accomplished: Designed a 12–15 kg featherweight vertical spinner combat robot using an interlocking Aluminum 6061-T6 tab-and-slot chassis in Autodesk Fusion 360.",
      "Built the physical prototype and validated drivetrain mobility in an outdoor drive test."
    ],
    resultsMetrics: [],
    videos: [
      {
        src: "assets/chakra/04-outdoor-drive-test.mp4",
        caption: "Outdoor Drive Test"
      }
    ],
    gallery: [
      {
        src: "assets/chakra/01-chassis-isometric-cad.jpg.jpeg",
        caption: "Chassis Isometric CAD"
      },
      {
        src: "assets/chakra/02-weapon-cad.jpg.jpeg",
        caption: "Weapon CAD"
      },
      {
        src: "assets/chakra/03-physical-prototype.jpg.jpeg",
        caption: "Physical Prototype"
      }
    ]
  },
  {
    id: "PRJ-03",
    slug: "drone-arm",
    title: "Drone Arm Topology Optimization & FEA",
    category: "FEA & Optimization",
    role: "Structural Optimization & FEA",
    dateStatus: "December 2026",
    tools: ["Altair Inspire"],
    keySpec:
      "Steel AISI 304; M5 fasteners; cantilever supports; 25 N loads; 0.003 m min thickness",
    summary:
      "Minimum-mass topology optimization and finite element analysis of a structural drone arm under cantilever boundary conditions and 25 N applied loads in Altair Inspire, with a 0.003 m minimum thickness manufacturing constraint.",
    coverImage: "assets/drone-arm/01-topology-optimized-truss.jpeg",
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
      "Goal accomplished: Achieved a 53.9% mass reduction (1.137 kg baseline down to 0.5244 kg, saving 0.613 kg) in 43 iterations in Altair Inspire 2026.1 while maintaining structural integrity.",
      "Ensured a minimum Factor of Safety of 5.3 (Horizontal case, 40.56 MPa max von Mises stress) and 5.8 (Vertical case, 36.94 MPa max von Mises stress) under 25 N cantilever loads."
    ],
    resultsMetrics: [],
    resultsKpis: [
      { label: "Baseline Mass", value: "1.137 kg" },
      { label: "Optimized Mass", value: "0.5244 kg", sublabel: "0.079 kg center span" },
      { label: "Mass Reduction", value: "53.9%", sublabel: "0.613 kg saved" },
      { label: "Convergence", value: "43 iterations", sublabel: "Altair Inspire 2026.1" }
    ],
    resultsTable: {
      headers: ["Run", "Load Case", "Min FoS", "Max von Mises Stress", "Total Mass"],
      rows: [
        ["OPTIMISE_min_mass(6) [Baseline]", "Result Envelope", "36.0", "5.972 MPa (5.972e+06 Pa)", "1.137 kg"],
        ["OPTIMISE_min_mass(6) [Baseline]", "Vertical case", "36.0", "5.972 MPa (5.972e+06 Pa)", "1.137 kg"],
        ["OPTIMISE_min_mass(6) [Baseline]", "Horizontal case", "233.4", "0.921 MPa (9.210e+05 Pa)", "1.137 kg"],
        ["Min Mass SF 2.5 (5) [Optimized]", "Result Envelope", "5.3", "40.56 MPa (4.056e+07 Pa)", "0.5244 kg"],
        ["Min Mass SF 2.5 (5) [Optimized]", "Horizontal case", "5.3", "40.56 MPa (4.056e+07 Pa)", "0.5244 kg"],
        ["Min Mass SF 2.5 (5) [Optimized]", "Vertical case", "5.8", "36.94 MPa (3.694e+07 Pa)", "0.5244 kg"]
      ]
    },
    videos: [],
    gallery: [
      {
        src: "assets/drone-arm/01-topology-optimized-truss.jpeg",
        caption: "Converged 4-rail space-frame truss topology — Altair Inspire 2026.1 (43 iterations)"
      },
      {
        src: "assets/drone-arm/02-defeaturing-sequence.jpeg",
        caption: "Defeaturing sequence: (1a) motor-pad edge rounds, (1b) upper channel pocket suppression, (1c) longitudinal edge chamfers, (1d) defeatured prismatic B-Rep baseline"
      },
      {
        src: "assets/drone-arm/03-compare-results-table.jpeg",
        caption: "Raw Altair Inspire Compare Results output"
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
      "Goal accomplished: Developed ANSYS simulations for Magnetorheological Elastomers (MRE) and designed custom CATIA assembly fixtures and mechanical test rigs for repeatable physical specimen testing.",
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
    coverImage: "assets/aerospace/a350_1.jpeg",
    glbSrc: "",
    problemConstraints:
      "Construct smooth, watertight multi-curvature aerodynamic surfaces suitable for downstream concept-level CFD and structural FEA evaluation.",
    setupDetails: [
      "Surface modeling of F-16, B-2 stealth bomber, and Airbus A350 wing geometries in Autodesk Fusion 360.",
      "Concept-level aerodynamic and structural evaluation in ANSYS Workbench."
    ],
    resultsNotes: [
      "Goal accomplished: Constructed smooth, watertight multi-curvature aerodynamic surface models (F-16, B-2 stealth bomber, Airbus A350 wing) in Autodesk Fusion 360 and prepared them for concept-level CFD/FEA in ANSYS Workbench."
    ],
    resultsMetrics: [],
    videos: [
      {
        src: "assets/aerospace/rapidsave.com_airbus_350-z4jc8dbmb9ah1-.mp4",
        caption: "Airbus A350 Surface & Flow Visualization"
      }
    ],
    gallery: [
      {
        src: "assets/aerospace/a350_1.jpeg",
        caption: "Airbus A350 Wing Surface — View 1"
      },
      {
        src: "assets/aerospace/a350_2.jpeg",
        caption: "Airbus A350 Wing Surface — View 2"
      },
      {
        src: "assets/aerospace/f-16 front_1.jpeg",
        caption: "F-16 Surface Model — Front View"
      },
      {
        src: "assets/aerospace/f16_2.jpeg",
        caption: "F-16 Surface Model — View 2"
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
    coverImage: "assets/tuning-fork/real_gyro.jpeg",
    glbSrc: "",
    problemConstraints:
      "Demonstrate vibratory Coriolis gyroscope principles using physical acoustic resonators coupled with low-cost piezoelectric transducers and inertial reference.",
    setupDetails: [
      "Mechanical resonators: 128 Hz, 256 Hz, and 512 Hz tuning forks.",
      "Sensing & compute: Piezoelectric sensors, MPU-9250 IMU, and Arduino Uno.",
      "Firmware & data acquisition developed in PlatformIO."
    ],
    resultsNotes: [
      "Goal accomplished: Built and demonstrated a functional vibratory gyroscope prototype integrating 128 Hz, 256 Hz, and 512 Hz tuning forks, piezoelectric sensors, an MPU-9250 IMU, and Arduino Uno firmware via PlatformIO.",
      "Awarded Grade A (December 2026)."
    ],
    resultsMetrics: [],
    videos: [],
    gallery: [
      {
        src: "assets/tuning-fork/real_gyro.jpeg",
        caption: "Tuning Fork Gyroscope Hardware Prototype"
      },
      {
        src: "assets/tuning-fork/turning fork.jpeg",
        caption: "Tuning Fork & Piezoelectric Sensor Setup"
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
    coverImage: "assets/robotic-arm/roboticarm.webp",
    glbSrc: "",
    problemConstraints:
      "Design an articulated multi-DOF robotic arm with clean joint interfaces, proper kinematic constraints, and compact component packaging.",
    setupDetails: [
      "Multi-part 3D CAD assembly with defined revolute joint constraints and link clearances.",
      "Focused on mechanical packaging and range-of-motion verification."
    ],
    resultsNotes: [
      "Goal accomplished: Completed a multi-part 3D CAD assembly of a multi-DOF articulated robotic arm with defined revolute joint constraints, link clearances, and compact packaging."
    ],
    resultsMetrics: [],
    videos: [],
    gallery: [
      {
        src: "assets/robotic-arm/roboticarm.webp",
        caption: "Multi-DOF Robotic Arm CAD Assembly"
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
      "Goal accomplished: Built and tested a weight-conscious RC boat prototype using ESP32/Arduino control, 2S/3S 500–750 mAh LiPo power with XY3606/LM2596 buck regulation, and soldered perfboard interconnects."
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
