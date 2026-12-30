export const projects = [
  {
    id: 1,
    title: 'RainWise',
    description:
      'AI-powered rainwater harvesting advisor and IoT tank monitoring platform for districts across India.',
    details: [
      'Recommends suitable rainwater harvesting structures using client-side Random Forest models.',
      'Covers 784 districts with rainfall, ENSO vulnerability, sizing, and conservation guidance.',
      'Supports real-time ESP32 tank monitoring with Express.js and MongoDB Atlas.',
    ],
    tech: ['React', 'JavaScript', 'Machine Learning', 'ESP32', 'Express.js', 'MongoDB'],
    github: 'https://github.com/sakthivel5126/Rainwater-advisory-system-',
    demo: 'https://rainwise-sv.vercel.app',
    image: '/project-covers/rainwise.webp',
    imageAlt: 'Rainwater from a house roof flowing into a clear storage tank',
  },
  {
    id: 2,
    title: 'AgriEdge Order Management',
    description:
      'Salesforce-based order management solution for agricultural products, inventory, approvals, payments, and deliveries.',
    details: [
      'Centralises customer, product, inventory, order, payment, and delivery information.',
      'Automates approval workflows, validations, notifications, and low-stock visibility.',
      'Uses Salesforce reports and dashboards to support operational decisions.',
    ],
    tech: ['Salesforce', 'Apex', 'Flows', 'CRM', 'Reports & Dashboards'],
    github: 'https://github.com/sakthivel5126/SalesForce_project',
    demo: null,
    image: '/project-covers/agriedge.webp',
    imageAlt: 'A produce delivery truck beside an order checklist',
  },
  {
    id: 3,
    title: 'Legal AI',
    description:
      'AI-powered legal document assistant that extracts structured insights and relevant Indian statutory references.',
    details: [
      'Analyses PDF, DOCX, TXT, and pasted contract text for facts, clauses, obligations, and risk indicators.',
      'Combines a fine-tuned Qwen model with an Indian Acts retrieval engine covering 35,892 legal sections.',
      'Includes document history, export options, and resilient local or MongoDB-backed persistence.',
    ],
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'Express.js', 'Qwen', 'MongoDB'],
    github: 'https://github.com/sakthivel5126/leagal_AI',
    demo: 'https://legalai-sv.vercel.app',
    image: '/project-covers/legal-ai.webp',
    imageAlt: 'Brass scales and a magnifier over a sealed document',
  },
  {
    id: 4,
    title: 'Food Ordering Application',
    description:
      'Food ordering web application inspired by familiar online delivery experiences such as Zomato and Swiggy.',
    details: [
      'Recreates a modern food discovery and ordering experience.',
      'Built as a JavaScript-based web application project.',
      'Explores the interface patterns used by popular food ordering platforms.',
    ],
    tech: ['JavaScript', 'Web Development', 'UI Design'],
    github: 'https://github.com/sakthivel5126/food_application',
    demo: 'https://foodhub-sv.vercel.app',
    image: '/project-covers/food-ordering.webp',
    imageAlt: 'A red delivery scooter and a takeaway bag',
  },
  {
    id: 5,
    title: 'Wastewater Analysis System',
    description:
      'Predicts wastewater quality and recommends suitable treatment steps based on water parameters and pollutant levels.',
    details: [
      'Calculates Water Quality Index and classifies samples as Good, Moderate, or Poor.',
      'Uses Random Forest and Decision Tree models for water quality prediction.',
      'Generates treatment process suggestions, usage recommendations, and pollutant visualizations.',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/sakthivel5126/Waster-water-Analysis-System-',
    demo: 'https://aquasense-sv.vercel.app',
    image: '/project-covers/wastewater.webp',
    imageAlt: 'A filtration column separating cloudy and clear water',
  },
  {
    id: 6,
    title: 'Notes App',
    description:
      'Flutter notes application built in Android Studio with Firestore-backed note storage.',
    details: [
      'Includes screens for adding and viewing notes.',
      'Uses Firebase Firestore as the database layer.',
      'Built as a mobile app project using Dart and Flutter.',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore'],
    github: 'https://github.com/sakthivel5126/NOTES-APP_NON-FORMAL',
    demo: null,
    image: '/project-covers/notes.webp',
    imageAlt: 'A phone with a yellow sticky note and pencil',
  },
  {
    id: 7,
    title: 'KEC Clubs and Cells',
    description:
      'College web platform for organizing club and cell activities with separate views for coordinators and students.',
    details: [
      'Helps coordinators share event information and updates in one place.',
      'Gives students an easier way to discover clubs, cells, and upcoming activities.',
      'Built as a college-focused web application with database-backed event information.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    github: 'https://github.com/sakthivel5126/KEC-CLUBS_AND_CELLS',
    demo: 'https://kecclubs-sv.onrender.com',
    image: '/project-covers/kec-clubs.webp',
    imageAlt: 'A stage with a microphone, camera and guitar',
  },
  {
    id: 8,
    title: 'OS Project',
    description:
      'Cloud storage allocation demo that shows how memory blocks can be assigned efficiently while reducing fragmentation.',
    details: [
      'Models variable-sized storage blocks and incoming user storage requests.',
      'Focuses on internal and external fragmentation problems.',
      'Demonstrates memory allocation behavior through a simple web app interface.',
    ],
    tech: ['JavaScript', 'Operating Systems', 'Memory Allocation'],
    github: 'https://github.com/sakthivel5126/Project-in-Os',
    demo: 'https://osmemory-sv.vercel.app',
    image: '/project-covers/os-memory.webp',
    imageAlt: 'A glowing cloud over a grid of memory blocks',
  },
  {
    id: 9,
    title: 'Hotel Table Booking Website',
    description:
      'Basic hotel table-booking website created as an early web development project.',
    details: [
      'Includes table booking and registration form sections.',
      'Presents hotel dishes and basic page content.',
      'Built with HTML and CSS as a foundation project.',
    ],
    tech: ['HTML', 'CSS', 'Website Development'],
    github: 'https://github.com/sakthivel5126/Project.1',
    demo: null,
    image: '/project-covers/table-booking.webp',
    imageAlt: 'A candlelit restaurant table set for two',
  },
  {
    id: 10,
    title: 'Leave Desk',
    description: 'Employee leave-management and advisory demo with policy checks and HR review.',
    details: [
      'Checks working days, leave balances and overlapping role conflicts before employees submit requests.',
      'Provides employee and HR dashboards for reviewing submitted leave requests.',
      'Uses fictional employee records and a sample policy for demonstrations.',
    ],
    tech: ['Python', 'Streamlit', 'SQLite', 'LangGraph', 'Groq'],
    github: 'https://github.com/sakthivel5126/Leave-Desk',
    demo: 'https://leavedesk-sv.onrender.com',
    image: '/project-covers/leave-desk.webp',
    imageAlt: 'A desk calendar with a green approval mark',
  },
  {
    id: 11,
    title: 'Prep-1000',
    description: 'Placement preparation website covering programming, core computer science and aptitude.',
    details: [
      'Organises practice questions in Java and Python alongside DBMS, OS and computer networks.',
      'Provides topic search and progress tracking for placement preparation.',
      'Uses a responsive React interface for study across devices.',
    ],
    tech: ['React', 'JavaScript', 'Vercel', 'Google Sign-In'],
    github: 'https://github.com/sakthivel5126/Prep-1000',
    demo: null,
    image: '/project-covers/prep-1000.webp',
    imageAlt: 'A laptop with a graduation cap on a stack of textbooks',
  },
  {
    "id": 12,
    "title": "CareerAI",
    "description": "Plan a career path, compare skills with a target role and track job applications.",
    "details": [
      "Build a resume and review skill gaps for a chosen role.",
      "Organize learning goals, mock interviews and job applications in a personal dashboard."
    ],
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "github": "https://github.com/sakthivel5126/Career_Enhancement_System",
    "demo": "https://careerai-sv.vercel.app",
    image: '/project-covers/career-ai.webp',
    imageAlt: 'A briefcase beneath a glass staircase leading to a star'
  },
  {
    "id": 13,
    "title": "Direct Market",
    "description": "A desktop marketplace where farmers list produce and customers compare prices and place orders.",
    "details": [
      "Manage farmer listings, customer profiles and order history.",
      "Update stock and record orders in one database transaction."
    ],
    "tech": [
      "Java",
      "Swing",
      "JDBC",
      "MySQL"
    ],
    "github": "https://github.com/sakthivel5126/DirectMarketApp",
    "demo": null,
    image: '/project-covers/direct-market.webp',
    imageAlt: 'A farmers market stall with fresh fruit and vegetables'
  },
];
