export type Project = {
  title: string;
  context: string;
  role: string[];
  approachTitle: string;
  approach: string[];
  risks: string[];
  results: string[];
  technologies: string[];
  learnings: string[];
  repoUrls?: {
    label: string;
    url: string;
  }[];
  demoUrl?: string;
};

export const portfolioData = {
  hero: {
    eyebrow: "QA Engineer Portfolio",
    title: "QA Engineer with an Engineering Background",
    description:
      "I don’t just test features — I analyze systems, identify risks, and validate behavior end-to-end. Focused on building reliable and robust software systems.",
  },

  about: {
    title: "About",
    paragraphs: [
      "I am a QA engineer with a strong engineering background, focused on understanding how systems actually behave — not just how they are supposed to work.",
      "I approach testing as a structured process: analyzing system architecture, identifying critical risks, and designing targeted test strategies.",
      "My goal is to validate system behavior and improve overall reliability — not just detect bugs.",
    ],
  },

  projects: [
    {
      title: "E2E Test Automation Suite | Practice Software Testing",

      context:
        "Robust End-to-End automated testing suite designed to validate functional requirements, edge cases, and user workflows for a modern e-commerce web application.",

      role: [
        "Designed and implemented an automated E2E testing framework from scratch using Playwright and TypeScript.",
        "Applied the Page Object Model (POM) design pattern to separate test execution logic from UI element locators.",
        "Automated critical user journeys including authentication, multi-criteria catalog filtering, dynamic cart management, and checkout flows.",
      ],

      approachTitle: "Testing Strategy",

      approach: [
        "Prioritized stable data attributes (such as data-test) over fragile structural CSS selectors to ensure test resilience.",
        "Configured cross-browser execution support (Chromium, Firefox) with parallel worker management.",
        "Integrated automated execution pipelines using GitHub Actions for CI/CD validation.",
        "Validated data persistence and user history by verifying generated invoices post-checkout.",
      ],

      risks: [
        "UI element fragility leading to flaky tests due to dynamic changes or unstable locators.",
        "State management inconsistencies across complex multi-step checkout and cart workflows.",
        "Authentication and authorization failures during session state transitions.",
        "Cross-browser rendering and performance discrepancies.",
      ],

      results: [
        "Built a stable and maintainable automated suite covering core e-commerce business processes.",
        "Achieved reliable execution across multiple browsers with optimized parallel processing.",
        "Eliminated flaky test behaviors through stable selector strategies and proper asynchronous waits.",
      ],

      technologies: [
        "Playwright 1.62.0",
        "TypeScript",
        "Page Object Model (POM)",
        "CI/CD",
        "GitHub Actions",
        "E2E Testing",
      ],

      learnings: [
        "Mastered modern E2E test automation architecture using Playwright and TypeScript.",
        "Strengthened expertise in implementing scalable Page Object Model designs.",
        "Learned to build resilient CI/CD automated testing pipelines for web applications.",
      ],

      repoUrls: [
        {
          label: "Automation Repository",
          url: "https://github.com/Sahar-Gr/e2e-practice-testing",
        },
      ],
    },
    {
      title: "Online Banking Consulting Platform",

      context:
        "Web-based platform managing interactions between clients, consultants, and administrators, including role-based access, document workflows, and project tracking.",

      role: [
        "Worked across backend development and QA validation.",
        "Designed and executed API testing strategy for core system workflows.",
        "Validated role-based system behavior across Admin, Client, and Consultant flows.",
      ],

      approachTitle: "Testing Strategy",

      approach: [
        "Designed structured API test scenarios covering authentication, authorization, and CRUD operations.",
        "Validated role-based access control by simulating multiple user roles and permission boundaries.",
        "Tested critical workflows involving projects, documents, and user interactions.",
        "Automated API checks using Postman and Newman, including response validation, timing analysis, and negative testing.",
        "Verified system behavior under invalid and unauthorized access scenarios.",
      ],

      risks: [
        "Unauthorized access due to incorrect role-based access control.",
        "Data inconsistency across interconnected entities (projects, documents, users).",
        "Performance degradation on authentication and critical endpoints.",
        "Incorrect handling of edge cases in multi-role workflows.",
      ],

      results: [
        "Identified a performance bottleneck on the authentication endpoint (~2s response time).",
        "Validated robustness of role-based access control across multiple user roles.",
        "Ensured consistency of data across project and document workflows.",
        "Strengthened API reliability through structured validation scenarios.",
      ],

      technologies: [
        "React",
        "Spring Boot",
        "Firebase",
        "Postman",
        "Newman",
      ],

      learnings: [
        "Developed structured API testing strategies for real-world backend systems.",
        "Improved ability to identify security and access control risks.",
        "Learned to validate complex multi-role workflows and data consistency.",
      ],

      repoUrls: [
        {
          label: "Full Stack Repository",
          url: "https://github.com/Sahar-Gr/bankadvisr",
        },
      ],
    },
    {
      title: "Interactive Automotive Training Application (DSG System)",

      context:
        "Real-time system combining ECU data acquisition (CAN/UDS), embedded processing, and a visualization interface to analyze DSG (Dual-Clutch Transmission) behavior in both real and simulated conditions.",

      role: [
        "Developed embedded data acquisition using ESP32 with CAN bus communication.",
        "Designed and implemented a Flutter application for real-time vehicle data visualization.",
        "Led system-level validation of data consistency from ECU to user interface.",
      ],

      approachTitle: "System Validation Approach",

      approach: [
        "Reverse engineered CAN/UDS communication to identify valid parameter IDs (PIDs).",
        "Analyzed raw ECU frames and validated decoding logic to ensure accurate physical values.",
        "Verified end-to-end data flow from ECU → ESP32 → Firebase → application.",
        "Designed validation scenarios comparing real-time data and simulation outputs.",
        "Tested system behavior under unstable communication conditions.",
      ],

      risks: [
        "Incorrect PID mapping leading to false system interpretation.",
        "Data corruption or delay due to unstable CAN communication.",
        "Decoding errors causing incorrect physical values (RPM, temperature, gear).",
        "Mismatch between real-time data and simulation mode.",
      ],

      results: [
        "Identified and corrected inconsistencies in ECU data mapping and decoding logic.",
        "Validated reliability of real-time data visualization across the full system chain.",
        "Ensured stable communication between embedded system and ECU using CAN/UDS.",
        "Built a consistent simulation mode aligned with real-world system behavior.",
      ],

      technologies: [
        "Flutter",
        "ESP32",
        "CAN Bus",
        "UDS Protocol",
        "SOLIDWORKS",
        "Blender",
        "PlatformIO",
        "Firebase",
      ],

      learnings: [
        "Developed a system-level validation mindset for complex real-time systems.",
        "Learned to analyze low-level communication protocols and their impact on system behavior.",
        "Improved ability to detect hidden risks in data pipelines and ensure data reliability.",
      ],

      repoUrls: [
        {
          label: "Vehicle Data Extraction",
          url: "https://github.com/Sahar-Gr/VehicleDataExtraction",
        },
        {
          label: "Mobile Application",
          url: "https://github.com/Sahar-Gr/TechShift-Mobile-Application",
        },
      ],
    },
  ] satisfies Project[],

  mindset: {
    title: "Testing Mindset",
    intro:
      "I approach testing with an engineering mindset, focusing on understanding systems before validating them.",

    items: [
      {
        title: "Understand the System",
        text: "Before testing, I focus on understanding how the system actually behaves — including its architecture, data flow, and interactions between components.",
      },
      {
        title: "Identify Risks",
        text: "I identify critical areas where failures can impact the system, such as security vulnerabilities, data inconsistencies, and performance bottlenecks.",
      },
      {
        title: "Design Test Scenarios",
        text: "I design structured test scenarios that cover both expected use cases and edge cases, ensuring realistic system validation.",
      },
      {
        title: "Validate System Behavior",
        text: "I validate system behavior through API and functional testing, ensuring consistency between frontend, backend, and real data.",
      },
      {
        title: "Improve Reliability",
        text: "I analyze test results to detect issues and improve system reliability, not just to confirm that features work.",
      },
    ],

    closing:
      "Testing is not just about finding bugs — it's about understanding systems deeply and ensuring they behave reliably under real conditions.",
  },

  contact: {
    title: "Contact",
    text: "Open to QA / Test & Validation Engineering opportunities — onsite in Tunisia, remote, or international. If you're working on complex systems and need reliable validation, let's connect.",
    github: "https://github.com/Sahar-Gr",
    linkedin: "https://www.linkedin.com/in/sahar-grira/",
    email: "sahar.grira13@gmail.com",
  },
};