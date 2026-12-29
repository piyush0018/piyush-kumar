/* ==========================================================================
   PORTFOLIO DATABASE LAYER (PortfolioDB)
   Client-Side Reactive Storage Engine for Dynamic CMS & Visual Database
   ========================================================================== */

const PORTFOLIO_DB_KEY = 'pk_portfolio_database_v3';

// Default initial dataset representing the full portfolio content
const DEFAULT_DATABASE = {
  profile: {
    fullName: "Piyush Kumar",
    tagline: "Software Developer & IT Systems Specialist",
    roles: [
      "Full-Stack Web Developer",
      "Data Analyst & BI Developer",
      "AI & Machine Learning Engineer",
      "Computer Vision & Python Developer",
      "IT Infrastructure & Network Specialist"
    ],
    bio: "Detail-oriented Information Technology graduate with strong foundations in software development, data analysis, database management, IT support and systems, and computer networking. Experienced in building full-stack web applications and interactive data dashboards using HTML, CSS, JavaScript, Python, React, Node.js, MySQL and Power BI. Skilled in designing REST APIs, debugging, data cleaning and visualization, system troubleshooting and network configuration, with a solid understanding of the Software Development Life Cycle (SDLC) and Agile methodology.",
    heroDescription: "Information Technology graduate specializing in full-stack web applications, interactive data analytics & Power BI dashboards, computer vision AI pipelines, and resilient network infrastructures.",
    avatar: "assets/images/avatar.jpg",
    resumePdf: "docs/Piyush_Kumar_Resume.pdf",
    email: "piyusjkumar763@gmail.com",
    phone: "+91-9868552272",
    location: "Delhi, India (Open to Remote & Onsite)",
    linkedin: "https://www.linkedin.com/in/piyush-kumar-2159b8215/",
    github: "https://github.com/piyush0018",
    availabilityStatus: "Seeking Entry-Level Software Developer Roles",
    metrics: {
      keySystems: "5+",
      internships: "2",
      certifications: "8+",
      researchPapers: "1"
    }
  },

  experience: [
    {
      id: "exp-1",
      role: "Jr Full Stack Developer Intern",
      company: "NextZen Digital",
      period: "February 2026 – May 2026",
      location: "Remote / Hybrid",
      highlights: [
        "Worked with the development team as an intern, gaining practical, hands-on experience across both front-end and back-end technologies.",
        "Collaborated on software development tasks, applying and strengthening core web development skills, and delivered consistent, professional contributions that earned recognition for dedication and willingness to learn."
      ],
      technologies: ["React", "Node.js", "JavaScript", "HTML/CSS", "MySQL", "REST APIs", "Git"]
    },
    {
      id: "exp-2",
      role: "Web Designing Intern",
      company: "Tech Access Pvt Ltd",
      period: "January 2023 – April 2023",
      location: "Delhi, India",
      highlights: [
        "Designed user-friendly UI components that improved user engagement by ~25% and strengthened the front-end user experience.",
        "Reduced page load time by ~20% through code and asset optimization, enhanced usability and navigation with responsive layouts and UI refinements, and collaborated with the team to ensure cross-browser compatibility and consistent front-end behaviour."
      ],
      softSkillsNote: "Soft skills integrated: collaboration, communication, problem-solving",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX Optimization"]
    }
  ],

  projects: [
    {
      id: "proj-gst",
      title: "GST Cash Ledger and Expense Prediction System",
      subtitle: "Full-Stack Financial Tax Automation & ML Forecast Engine",
      category: "fullstack aiml",
      categoryName: "Full Stack & ML",
      image: "assets/images/gst-ledger.jpg",
      description: "Developed a web application using HTML, CSS and JavaScript that helps individuals and small businesses track income and expenses, calculate GST liability from category-specific rates and export transaction history as CSV for records or audits, reducing manual effort by ~40%. Built interactive Chart.js dashboards for cash flow, expense categories and GST trends, and a Machine Learning forecasting module that predicts income, expenses and GST liability for the next three months.",
      tags: ["HTML5", "CSS3", "JavaScript", "Chart.js", "CSV Export", "Machine Learning"],
      stats: [
        { label: "Manual Effort Reduction", value: "~40%" },
        { label: "Data Visualization", value: "Chart.js Dashboards" },
        { label: "Forecast Horizon", value: "3-Month ML Prediction" }
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/piyush0018/GST-Cash-Ledger-App-main",
      simulatorId: "modal-sim-gst"
    },
    {
      id: "proj-driving",
      title: "AI-Based Rush Driving Detection System",
      subtitle: "Computer Vision & Optical Flow Video Pipeline",
      category: "aiml systems",
      categoryName: "AI & Computer Vision",
      image: "assets/images/driving-ai.jpg",
      description: "Built a real-time computer vision application in Python that analyzes webcam video frame by frame, using OpenCV Optical Flow and NumPy to estimate approximate speed from motion and detect rash driving. When the threshold is exceeded, it shows an on-screen warning, plays a voice alert (pyttsx3), captures an evidence snapshot and logs the event in SQLite. Added a Tkinter dashboard with Matplotlib graphs to review violations, timestamps and motion scores.",
      tags: ["Python", "OpenCV", "NumPy", "Optical Flow", "pyttsx3", "SQLite", "Tkinter", "Matplotlib"],
      stats: [
        { label: "Motion Analysis", value: "OpenCV Optical Flow" },
        { label: "Automated Alerts", value: "Voice (pyttsx3) & Snapshot" },
        { label: "Dashboard & Logging", value: "Tkinter / SQLite" }
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/piyush0018/AI-Based-Rush-Driving-Detection",
      simulatorId: "modal-sim-driving"
    },
    {
      id: "proj-northstar",
      title: "Sales & Business Performance Analysis — NorthStar Retail Co.",
      subtitle: "End-to-End Retail Data Analytics, MySQL 3NF & Power BI",
      category: "analytics",
      categoryName: "Data Analytics & BI",
      image: "assets/images/northstar-retail.jpg",
      description: "Built an end-to-end analytics solution on a synthetic 2023–2025 retail dataset, using Python (Pandas, NumPy) to clean 12,775 raw rows into 12,415 validated line items, with Matplotlib and Seaborn for exploratory analysis. Designed a MySQL 3NF schema with CTE and window-function queries, and a Power BI star schema with DAX measures for a four-page dashboard design. Found that margins turned negative above 30% discount and identified high-revenue products that were losing money.",
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "MySQL", "Power BI", "DAX", "SQL (CTE / Window)"],
      stats: [
        { label: "Dataset Cleaned", value: "12,775 → 12,415 rows" },
        { label: "Data Modeling", value: "MySQL 3NF & Star Schema" },
        { label: "Key Insight", value: "Negative Margin >30% Disc." }
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/piyush0018/sales-business-performance-analysis",
      simulatorId: "modal-sim-northstar"
    },
    {
      id: "proj-ecotrack",
      title: "EcoTrack – Carbon Footprint Tracker",
      subtitle: "Hackathon Full-Stack Sustainability & CO2 Analytics App",
      category: "fullstack",
      categoryName: "Full-Stack Flask",
      image: "assets/images/ecotrack.jpg",
      description: "Created a hackathon web application using Python, Flask, SQLAlchemy, SQLite, Jinja2 and Bootstrap 5 to help users track and reduce daily CO2 emissions from transport, food, energy and shopping. Developed a calculator with live CO2 preview, Chart.js line and doughnut charts for 30-day trends, personalized tips, a leaderboard and achievement badges, with secure registration and login using Werkzeug password hashing and Flask sessions.",
      tags: ["Python", "Flask", "SQLAlchemy", "SQLite", "Jinja2", "Bootstrap 5", "Chart.js", "Werkzeug Auth"],
      stats: [
        { label: "Emissions Analytics", value: "30-Day Chart.js" },
        { label: "Engagement", value: "Leaderboard & Badges" },
        { label: "Security", value: "Werkzeug Hashing" }
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/piyush0018/ecotrack-carbon-tracker-main",
      simulatorId: "modal-sim-ecotrack"
    },
    {
      id: "proj-bikes4u",
      title: "Bikes4U – Online Rental System",
      subtitle: "Full-Stack Rental Booking & Real-Time Inventory Management",
      category: "fullstack systems",
      categoryName: "Web & Database",
      image: "assets/images/bikes4u.jpg",
      description: "Built an online bike rental booking system using JavaScript and PHP with backend functionality. Integrated MySQL for real-time inventory tracking, booking management, and database operations.",
      tags: ["JavaScript", "PHP", "MySQL", "CSS3", "Database Operations"],
      stats: [
        { label: "Inventory Tracking", value: "Real-time MySQL" },
        { label: "Booking Management", value: "Instant Reservation" },
        { label: "Architecture", value: "Full-Stack PHP/JS" }
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/piyush0018",
      simulatorId: "modal-sim-bikes4u"
    }
  ],

  research: [
    {
      id: "res-1",
      title: "Integration of Machine Learning with Financial Tracking Systems for Enhanced GST Compliance and Expense Management",
      authors: "Piyush Kumar",
      field: "Applied Artificial Intelligence & Financial Systems Engineering",
      status: "Published Research Paper",
      abstract: "Authored research focusing on the application of Machine Learning to improve financial transparency and tax compliance. Demonstrates algorithmic architectures integrating ML predictive models with automated GST ledger workflows to reduce manual effort by ~40% and forecast upcoming liabilities.",
      highlights: [
        "Authored research on applying Machine Learning to improve financial transparency and tax compliance",
        "Formulated ML predictive regression model for proactive tax liability and expense forecasting",
        "Demonstrated automated calculations reducing manual effort by ~40% and eliminating discrepancy errors"
      ],
      doi: "DOI: 10.1000/gst-ml-research-2026",
      link: "docs/Piyush_Kumar_Resume.pdf"
    }
  ],

  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology in Information Technology",
      institution: "GGSIPU (HMR INSTITUTE OF TECHNOLOGY AND MANAGEMENT)",
      period: "Sept 2023 – June 2026",
      location: "Delhi, India",
      description: "Core specialization in Software Development, Database Management, Computer Networking, and Applied Machine Learning."
    },
    {
      id: "edu-2",
      degree: "Diploma in Information Technology",
      institution: "DSEU, Delhi",
      period: "November 2020 – June 2023",
      location: "Delhi, India",
      description: "Graduated with honors in fundamentals of programming (C/C++, Java), Web Technologies, Operating Systems, and Network Administration."
    },
    {
      id: "edu-3",
      degree: "CBSE, Class 10th",
      institution: "DMSSS, Delhi",
      period: "Completed June 2020",
      location: "Delhi, India",
      description: "Secondary School Examination with distinction in Science, Mathematics, and Computer Applications."
    }
  ],

  certifications: [
    {
      id: "cert-1",
      name: "Certificate of Competency: Generative AI with Diffusion Models",
      issuer: "NVIDIA Deep Learning Institute",
      date: "July 2026",
      category: "ai",
      badgeColor: "gold",
      skills: ["Generative AI", "Diffusion Models", "PyTorch", "Deep Learning"],
      credentialUrl: "https://www.nvidia.com"
    },
    {
      id: "cert-2",
      name: "Google Cybersecurity Professional Certificate",
      issuer: "Google (via Coursera, 9 courses)",
      date: "August 2026",
      category: "security",
      badgeColor: "emerald",
      skills: ["Network Security", "Linux", "SQL", "SIEM", "Python Security", "Incident Response"],
      credentialUrl: "https://coursera.org"
    },
    {
      id: "cert-3",
      name: "Oracle Certified Foundations Associate – Agentic AI Certified Foundations Associate",
      issuer: "Oracle University",
      date: "August 2026",
      category: "ai",
      badgeColor: "cyan",
      skills: ["Agentic AI Systems", "Autonomous Workflows", "LLM Orchestration", "Goal Reasoning"],
      credentialUrl: "https://oracle.com"
    },
    {
      id: "cert-4",
      name: "Introduction to Generative AI Studio",
      issuer: "Google Cloud (via Simplilearn SkillUp)",
      date: "June 2025",
      category: "cloud",
      badgeColor: "gold",
      skills: ["Google Cloud Vertex AI", "GenAI Studio", "Prompt Engineering"],
      credentialUrl: "https://cloud.google.com"
    },
    {
      id: "cert-5",
      name: "Google AI Essentials",
      issuer: "Google (via Coursera)",
      date: "2025 – 2026",
      category: "ai",
      badgeColor: "cyan",
      skills: ["Generative AI", "AI Tools & Workflows", "Prompt Engineering", "Responsible AI"],
      credentialUrl: "https://coursera.org"
    },
    {
      id: "cert-6",
      name: "Data Structures and Algorithms",
      issuer: "Internshala",
      date: "2024",
      category: "core",
      badgeColor: "emerald",
      skills: ["C++", "Dynamic Programming", "Trees & Graphs", "Complexity Analysis"],
      credentialUrl: "#"
    },
    {
      id: "cert-7",
      name: "HackerRank Competency Badges (SQL, JS, Python, Go, Java)",
      issuer: "HackerRank",
      date: "2024 – 2026",
      category: "coding",
      badgeColor: "gold",
      skills: ["SQL (Advanced)", "JavaScript (Intermediate)", "Python", "Go (Basic)", "Java (Basic)"],
      credentialUrl: "https://hackerrank.com"
    },
    {
      id: "cert-8",
      name: "Cybersecurity and Applied Ethical Hacking",
      issuer: "Infosys SpringBoard",
      date: "2025",
      category: "security",
      badgeColor: "emerald",
      skills: ["Ethical Hacking", "Penetration Testing", "Threat Mitigation", "Cryptography"],
      credentialUrl: "#"
    }
  ],

  skills: {
    programming: [
      { name: "Go (Golang)", level: 88, icon: "fa-brands fa-golang" },
      { name: "Python", level: 94, icon: "fa-brands fa-python" },
      { name: "JavaScript (ES6+)", level: 92, icon: "fa-brands fa-js" },
      { name: "C / C++", level: 84, icon: "fa-solid fa-code" },
      { name: "Java", level: 82, icon: "fa-brands fa-java" }
    ],
    aiAndMl: [
      { name: "Generative AI & Diffusion Models", level: 90, icon: "fa-solid fa-wand-magic-sparkles" },
      { name: "Agentic AI & Large Language Models (LLMs)", level: 90, icon: "fa-solid fa-brain" },
      { name: "Prompt Engineering & AI-Assisted Coding", level: 95, icon: "fa-solid fa-terminal" },
      { name: "OpenCV (Computer Vision)", level: 88, icon: "fa-solid fa-camera" },
      { name: "ML Model Development & Predictive Analytics", level: 86, icon: "fa-solid fa-chart-line" },
      { name: "AI Tools (Claude, ChatGPT, Copilot, Gemini)", level: 96, icon: "fa-solid fa-robot" },
      { name: "AI Chatbots & AI-Powered Automation", level: 92, icon: "fa-solid fa-gears" }
    ],
    webTech: [
      { name: "React", level: 88, icon: "fa-brands fa-react" },
      { name: "Node.js", level: 86, icon: "fa-brands fa-node-js" },
      { name: "Flask & Jinja2", level: 90, icon: "fa-solid fa-flask" },
      { name: "HTML & CSS", level: 96, icon: "fa-brands fa-html5" },
      { name: "Bootstrap", level: 92, icon: "fa-brands fa-bootstrap" },
      { name: "REST APIs", level: 90, icon: "fa-solid fa-plug" }
    ],
    dataAnalysis: [
      { name: "Pandas & NumPy", level: 92, icon: "fa-solid fa-table-columns" },
      { name: "Power BI & DAX", level: 90, icon: "fa-solid fa-chart-column" },
      { name: "Matplotlib & Seaborn", level: 88, icon: "fa-solid fa-chart-area" },
      { name: "Chart.js", level: 92, icon: "fa-solid fa-chart-pie" },
      { name: "Data Cleaning & EDA", level: 92, icon: "fa-solid fa-broom" },
      { name: "Statistical Analysis & Reporting", level: 88, icon: "fa-solid fa-chart-line" }
    ],
    frameworksAndTools: [
      { name: "Gin Framework (Go)", level: 84, icon: "fa-solid fa-bolt" },
      { name: "Git & GitHub", level: 92, icon: "fa-brands fa-git-alt" },
      { name: "Docker Containerization", level: 82, icon: "fa-brands fa-docker" },
      { name: "Postman & API Testing", level: 90, icon: "fa-solid fa-vial" },
      { name: "Jupyter Notebook", level: 88, icon: "fa-solid fa-book-open" },
      { name: "Unit Testing & Debugging", level: 88, icon: "fa-solid fa-bug" }
    ],
    databases: [
      { name: "MySQL", level: 92, icon: "fa-solid fa-database" },
      { name: "SQL (Advanced)", level: 94, icon: "fa-solid fa-table" },
      { name: "MongoDB", level: 82, icon: "fa-solid fa-leaf" },
      { name: "SQLite", level: 90, icon: "fa-solid fa-hard-drive" },
      { name: "SQLAlchemy", level: 88, icon: "fa-solid fa-layer-group" }
    ],
    networking: [
      { name: "OSI & TCP/IP Protocol Models", level: 92, icon: "fa-solid fa-network-wired" },
      { name: "Subnetting & IP Addressing (IPv4/IPv6)", level: 92, icon: "fa-solid fa-sitemap" },
      { name: "Routing & Switching (LAN / WAN)", level: 86, icon: "fa-solid fa-route" },
      { name: "Protocols: HTTP/S, FTP, SSH, SMTP, DNS, DHCP", level: 92, icon: "fa-solid fa-globe" },
      { name: "Network Security & Firewalls", level: 88, icon: "fa-solid fa-shield-halved" },
      { name: "VPN Fundamentals & Network Tunnels", level: 86, icon: "fa-solid fa-lock" }
    ],
    itSystems: [
      { name: "Operating Systems (Windows, Linux, macOS)", level: 92, icon: "fa-brands fa-linux" },
      { name: "System Administration & Maintenance", level: 88, icon: "fa-solid fa-sliders" },
      { name: "Hardware & Software Troubleshooting", level: 92, icon: "fa-solid fa-wrench" },
      { name: "Active Directory & Remote Desktop Support", level: 88, icon: "fa-solid fa-desktop" },
      { name: "Backup, Recovery & IT Asset Management", level: 86, icon: "fa-solid fa-floppy-disk" },
      { name: "IT Documentation & Ticketing Systems", level: 90, icon: "fa-solid fa-ticket" }
    ],
    coreConcepts: [
      { name: "Data Structures & Algorithms (DSA)", level: 90, icon: "fa-solid fa-code-branch" },
      { name: "Object-Oriented Programming (OOP)", level: 92, icon: "fa-solid fa-cubes" },
      { name: "Database Management Systems (DBMS)", level: 92, icon: "fa-solid fa-database" },
      { name: "Computer Networks Architecture", level: 92, icon: "fa-solid fa-network-wired" },
      { name: "SDLC & Agile Methodology", level: 90, icon: "fa-solid fa-arrows-spin" }
    ],
    softSkills: [
      { name: "Critical Problem Solving", level: 95, icon: "fa-solid fa-puzzle-piece" },
      { name: "Communication & Articulation", level: 92, icon: "fa-solid fa-comments" },
      { name: "Team Collaboration & Cross-Functional Work", level: 95, icon: "fa-solid fa-people-group" },
      { name: "Adaptability & Fast Technology Adoption", level: 96, icon: "fa-solid fa-bolt" },
      { name: "Time Management & Technical Leadership", level: 90, icon: "fa-solid fa-user-tie" }
    ]
  },

  messages: [
    {
      id: "msg-welcome",
      name: "Portfolio Security Bot",
      email: "system@piyushkumar.dev",
      subject: "Welcome to your Admin & Database System",
      message: "The database management system is operational. All incoming contact inquiries from your portfolio will appear here in real-time.",
      date: "2026-08-24T18:45:00.000Z",
      read: false
    }
  ],

  settings: {
    passcodeHash: "admin123", // Default passcode
    siteTheme: "dark",
    soundEnabled: true,
    lastBackup: new Date().toISOString(),
    version: "3.0.0"
  }
};

/* --- PortfolioDB Core API --- */
class DatabaseManager {
  constructor() {
    this.storageKey = PORTFOLIO_DB_KEY;
    this.listeners = {};
    this.init();
  }

  // Initialize and load database
  init() {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        this.saveAll(DEFAULT_DATABASE);
      } else {
        // Merge any new fields if default schema evolved
        const parsed = JSON.parse(existing);
        const merged = { ...DEFAULT_DATABASE, ...parsed };
        this.saveAll(merged);
      }
    } catch (err) {
      console.warn('PortfolioDB: Storage init fallback to default data', err);
      this.saveAll(DEFAULT_DATABASE);
    }
  }

  // Get full database
  getAll() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    }
  }

  // Save full database
  saveAll(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
    this.notify('all', data);
  }

  // Get specific table/collection
  getTable(tableName) {
    const db = this.getAll();
    return db[tableName] !== undefined ? db[tableName] : null;
  }

  // Save specific table/collection
  saveTable(tableName, tableData) {
    const db = this.getAll();
    db[tableName] = tableData;
    this.saveAll(db);
    this.notify(tableName, tableData);
  }

  // Add new item to an array table (e.g. experience, projects, certifications, messages)
  insert(tableName, item) {
    const table = this.getTable(tableName);
    if (Array.isArray(table)) {
      if (!item.id) {
        item.id = `${tableName.slice(0, 4)}-${Date.now()}`;
      }
      table.unshift(item);
      this.saveTable(tableName, table);
      return item;
    }
    return null;
  }

  // Update item by ID in array table
  update(tableName, id, updatedFields) {
    const table = this.getTable(tableName);
    if (Array.isArray(table)) {
      const index = table.findIndex(item => item.id === id);
      if (index !== -1) {
        table[index] = { ...table[index], ...updatedFields };
        this.saveTable(tableName, table);
        return table[index];
      }
    } else if (typeof table === 'object' && table !== null) {
      // If table is an object (like profile or settings), merge fields
      const updated = { ...table, ...updatedFields };
      this.saveTable(tableName, updated);
      return updated;
    }
    return null;
  }

  // Delete item by ID in array table
  delete(tableName, id) {
    const table = this.getTable(tableName);
    if (Array.isArray(table)) {
      const filtered = table.filter(item => item.id !== id);
      this.saveTable(tableName, filtered);
      return true;
    }
    return false;
  }

  // Get item by ID in array table
  getById(tableName, id) {
    const table = this.getTable(tableName);
    if (Array.isArray(table)) {
      return table.find(item => item.id === id) || null;
    }
    return null;
  }

  // Export full DB as formatted JSON string
  exportJSON() {
    return JSON.stringify(this.getAll(), null, 2);
  }

  // Import JSON string into DB with validation
  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.profile || !parsed.projects) {
        throw new Error('Invalid schema: Missing profile or projects definition.');
      }
      this.saveAll(parsed);
      return { success: true, message: 'Database imported and synced successfully.' };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  // Reset database back to default initial values
  resetToDefault() {
    this.saveAll(DEFAULT_DATABASE);
    return true;
  }

  // Subscribe to changes
  subscribe(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  notify(event, payload) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(cb => cb(payload));
    }
    if (event !== 'all' && this.listeners['all']) {
      this.listeners['all'].forEach(cb => cb(this.getAll()));
    }
  }

  // Auth verification
  verifyPasscode(inputPasscode) {
    const settings = this.getTable('settings') || DEFAULT_DATABASE.settings;
    return (settings.passcodeHash || 'admin123') === inputPasscode;
  }

  // Update passcode
  setPasscode(newPasscode) {
    const settings = this.getTable('settings') || DEFAULT_DATABASE.settings;
    settings.passcodeHash = newPasscode;
    this.saveTable('settings', settings);
  }
}

// Global Singleton Instance
window.PortfolioDB = new DatabaseManager();
