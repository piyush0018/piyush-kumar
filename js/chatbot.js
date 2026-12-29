/* ==========================================================================
   PK AI PORTFOLIO ASSISTANT (js/chatbot.js)
   Live PortfolioDB-Powered Local Assistant (Zero API Key Required)
   Strict safe DOM rendering (no raw HTML injection from user input or data).
   ========================================================================== */

(function () {
  'use strict';

  const CHAT_STORAGE_KEY = 'pk_portfolio_chat_history_v1';
  const MAX_HISTORY_ITEMS = 40;

  const SUGGESTIONS = [
    { label: 'Projects', query: 'Show me Piyush’s projects' },
    { label: 'Skills', query: 'What are his technical skills?' },
    { label: 'NorthStar BI', query: 'Tell me about the NorthStar Retail project' },
    { label: 'Experience', query: 'Where has he interned?' },
    { label: 'Certifications', query: 'What certifications does he hold?' },
    { label: 'Resume & Contact', query: 'How can I contact him or download his resume?' }
  ];

  const WELCOME_MESSAGE = {
    role: 'bot',
    blocks: [
      { type: 'text', text: "Hi! I'm **PK Assistant**, Piyush Kumar's portfolio guide." },
      { type: 'text', text: 'Ask me about his **projects**, **GitHub repos**, **skills**, **experience**, **certifications**, **research paper**, or **resume**.' }
    ],
    actions: [
      { label: 'View Projects', icon: 'fa-solid fa-layer-group', section: '#projects' },
      { label: 'Open Resume', icon: 'fa-solid fa-file-pdf', openResume: true, variant: 'emerald' },
      { label: 'GitHub', icon: 'fa-brands fa-github', href: 'https://github.com/piyush0018' }
    ]
  };

  function getPortfolioData() {
    if (window.PortfolioDB && typeof window.PortfolioDB.getAll === 'function') {
      return window.PortfolioDB.getAll();
    }
    return {};
  }

  function isSafeUrl(url) {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith('#') || trimmed.startsWith('docs/') || trimmed.startsWith('assets/')) return true;
    try {
      const parsed = new URL(trimmed, window.location.href);
      return ['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  }

  function formatTime(isoOrNow) {
    const d = isoOrNow ? new Date(isoOrNow) : new Date();
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Safely parses lightweight inline **bold** syntax into DOM nodes (no innerHTML)
  function appendFormattedInline(parent, rawText) {
    const text = String(rawText || '');
    const regex = /\*\*([^*]+)\*\*/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const strong = document.createElement('strong');
      strong.textContent = match[1];
      parent.appendChild(strong);
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function createActionElement(action, closePanelIfNeeded) {
    if (action.href && isSafeUrl(action.href)) {
      const a = document.createElement('a');
      a.className = `pk-action-chip${action.variant === 'emerald' ? ' is-emerald' : ''}`;
      a.href = action.href;
      if (action.download) {
        a.setAttribute('download', action.download);
      } else if (/^https?:\/\//i.test(action.href)) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      if (action.icon) {
        const i = document.createElement('i');
        i.className = action.icon;
        i.setAttribute('aria-hidden', 'true');
        a.appendChild(i);
      }
      a.appendChild(document.createTextNode(action.label));
      return a;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pk-action-chip${action.variant === 'emerald' ? ' is-emerald' : ''}`;
    if (action.icon) {
      const i = document.createElement('i');
      i.className = action.icon;
      i.setAttribute('aria-hidden', 'true');
      btn.appendChild(i);
    }
    btn.appendChild(document.createTextNode(action.label));

    btn.addEventListener('click', () => {
      if (typeof window.playAudioClick === 'function') window.playAudioClick(480);

      if (action.openSim) {
        if (closePanelIfNeeded) closePanelIfNeeded();
        const modal = document.getElementById(`modal-sim-${action.openSim}`);
        if (modal) modal.classList.add('active');
      } else if (action.openResume) {
        if (closePanelIfNeeded) closePanelIfNeeded();
        const resumeModal = document.getElementById('modal-resume');
        if (resumeModal) resumeModal.classList.add('active');
      } else if (action.section) {
        const target = document.querySelector(action.section);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (closePanelIfNeeded && window.innerWidth <= 480) closePanelIfNeeded();
      } else if (action.askQuery && typeof window.__pkChatbotSend === 'function') {
        window.__pkChatbotSend(action.askQuery);
      }
    });

    return btn;
  }

  /* --------------------------------------------------------------------------
     KNOWLEDGE RETRIEVAL & INTENT ENGINE (Driven by live window.PortfolioDB)
     -------------------------------------------------------------------------- */
  function stripPunctuation(str) {
    return str.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function hasAny(text, keywords) {
    return keywords.some((kw) => text.includes(kw));
  }

  function findMatchingProject(q, projects) {
    if (!Array.isArray(projects)) return null;
    const matchers = [
      { id: 'proj-gst', terms: ['gst', 'cash ledger', 'tax', 'expense prediction', 'expense predictor'] },
      { id: 'proj-driving', terms: ['rush driving', 'rash driving', 'optical flow', 'webcam', 'opencv', 'speed detect', 'pyttsx3', 'driving'] },
      { id: 'proj-northstar', terms: ['northstar', 'north star', 'sales', 'business performance', 'retail', '3nf', 'star schema', '12,775', '12775', '12,415', '12415', 'discount', 'power bi project', 'margin'] },
      { id: 'proj-ecotrack', terms: ['ecotrack', 'eco track', 'carbon', 'co2', 'footprint', 'hackathon', 'werkzeug'] },
      { id: 'proj-bikes4u', terms: ['bikes4u', 'bikes 4 u', 'bike rental', 'rental system', 'php'] }
    ];

    for (const m of matchers) {
      if (hasAny(q, m.terms)) {
        return projects.find((p) => p.id === m.id) || null;
      }
    }
    return null;
  }

  function buildProjectReply(p) {
    const simKey = p.simulatorId ? p.simulatorId.replace('modal-sim-', '') : null;
    const actions = [];
    if (simKey) {
      actions.push({ label: 'Launch Demo', icon: 'fa-solid fa-play', openSim: simKey, variant: 'emerald' });
    }
    if (p.githubUrl && isSafeUrl(p.githubUrl)) {
      actions.push({ label: 'GitHub Repo', icon: 'fa-brands fa-github', href: p.githubUrl });
    }
    actions.push({ label: 'All Projects', icon: 'fa-solid fa-layer-group', section: '#projects' });

    const statsItems = (p.stats || []).map((s) => `${s.label}: **${s.value}**`);
    const blocks = [
      { type: 'text', text: `**${p.title}** (${p.categoryName || 'Featured'})` },
      { type: 'text', text: p.description || '' }
    ];
    if (statsItems.length > 0) {
      blocks.push({ type: 'list', items: statsItems });
    }
    if (Array.isArray(p.tags) && p.tags.length > 0) {
      blocks.push({ type: 'text', text: `**Stack:** ${p.tags.join(', ')}` });
    }

    return { blocks, actions };
  }

  function findSpecificSkillMatch(q, skills) {
    if (!skills || typeof skills !== 'object') return null;
    const categories = {
      dataAnalysis: { title: 'Data Analysis & BI', terms: ['data analy', 'power bi', 'dax', 'pandas', 'numpy', 'matplotlib', 'seaborn', 'eda', 'bi', 'analytics', 'dashboard'] },
      aiAndMl: { title: 'AI & Machine Learning', terms: ['ai', 'ml', 'machine learning', 'generative', 'diffusion', 'agentic', 'llm', 'prompt', 'opencv', 'chatbot', 'computer vision'] },
      webTech: { title: 'Web Technologies', terms: ['web', 'react', 'node', 'flask', 'jinja', 'html', 'css', 'bootstrap', 'rest api', 'frontend', 'front-end', 'backend', 'back-end'] },
      programming: { title: 'Programming Languages', terms: ['language', 'python', 'golang', ' go ', 'javascript', 'java', 'c++', 'programming', 'coding'] },
      databases: { title: 'Databases', terms: ['database', 'mysql', 'mongodb', 'sqlite', 'sqlalchemy', 'sql', 'dbms'] },
      networking: { title: 'Computer Networking', terms: ['network', 'tcp/ip', 'osi', 'subnet', 'dns', 'dhcp', 'firewall', 'vpn', 'routing', 'switching'] },
      itSystems: { title: 'IT Support & Systems', terms: ['it support', 'linux', 'windows', 'macos', 'active directory', 'help desk', 'troubleshoot', 'system admin'] },
      frameworksAndTools: { title: 'Frameworks & Tools', terms: ['docker', 'git', 'postman', 'jupyter', 'gin', 'unit test', 'debug', 'tool'] },
      coreConcepts: { title: 'Core CS Concepts', terms: ['dsa', 'data structure', 'algorithm', 'oop', 'sdlc', 'agile'] },
      softSkills: { title: 'Soft Skills', terms: ['soft skill', 'leadership', 'communication', 'team', 'adaptability'] }
    };

    const padded = ` ${q} `;
    for (const [key, meta] of Object.entries(categories)) {
      if (hasAny(padded, meta.terms) && Array.isArray(skills[key]) && skills[key].length > 0) {
        return { title: meta.title, list: skills[key] };
      }
    }
    return null;
  }

  function getBotReply(rawMessage) {
    const db = getPortfolioData();
    const profile = db.profile || {};
    const projects = Array.isArray(db.projects) ? db.projects : [];
    const experiences = Array.isArray(db.experience) ? db.experience : [];
    const education = Array.isArray(db.education) ? db.education : [];
    const certs = Array.isArray(db.certifications) ? db.certifications : [];
    const research = Array.isArray(db.research) ? db.research : [];
    const skills = db.skills || {};
    const resumeHref = profile.resumePdf || 'docs/Piyush_Kumar_Resume.pdf';
    const githubHref = profile.github || 'https://github.com/piyush0018';
    const linkedinHref = profile.linkedin || 'https://www.linkedin.com/in/piyush-kumar-2159b8215/';
    const email = profile.email || 'piyusjkumar763@gmail.com';
    const phone = profile.phone || '+91-9868552272';

    const q = stripPunctuation(rawMessage);

    // 1. Greetings
    if (/^(hi|hello|hey|namaste|yo|hola|good morning|good afternoon|good evening)\b/.test(q) && q.split(' ').length <= 4) {
      return {
        blocks: [
          { type: 'text', text: `Hey there! Welcome to **${profile.fullName || 'Piyush Kumar'}**'s portfolio.` },
          { type: 'text', text: 'I can share details on his **5 projects & GitHub links**, **skills**, **internships**, **certifications**, **research paper**, or **resume**.' }
        ],
        actions: [
          { label: 'Projects', icon: 'fa-solid fa-layer-group', askQuery: 'Show me all projects' },
          { label: 'Skills', icon: 'fa-solid fa-code', askQuery: 'What are his skills?' },
          { label: 'Download CV', icon: 'fa-solid fa-file-arrow-down', href: resumeHref, download: 'Piyush_Kumar_Resume.pdf', variant: 'emerald' }
        ]
      };
    }

    // 2. Gratitude / Goodbye
    if (hasAny(q, ['thank', 'thanks', 'thx', 'awesome', 'great job', 'bye', 'goodbye'])) {
      return {
        blocks: [
          { type: 'text', text: "You're welcome! Feel free to ask anything else or reach out to Piyush directly if you'd like to collaborate." }
        ],
        actions: [
          { label: 'Email Piyush', icon: 'fa-solid fa-envelope', href: `mailto:${email}` },
          { label: 'Contact Form', icon: 'fa-solid fa-paper-plane', section: '#contact' }
        ]
      };
    }

    // 3. Specific Project lookup (prioritize before generic skills like "power bi" if project named)
    const matchedProject = findMatchingProject(q, projects);
    if (matchedProject) {
      return buildProjectReply(matchedProject);
    }

    // 4. All Projects / GitHub repos
    if (hasAny(q, ['project', 'portfolio', 'built', 'created', 'work', 'repo', 'github'])) {
      if (q.includes('github') && !q.includes('project') && !q.includes('repo')) {
        return {
          blocks: [
            { type: 'text', text: `Piyush's GitHub profile is **github.com/piyush0018**. Here are the repository links from his resume:` },
            {
              type: 'list',
              items: projects.map((p) => `**${p.title}** (${p.categoryName || 'Project'})`)
            }
          ],
          actions: [
            { label: 'Open GitHub Profile', icon: 'fa-brands fa-github', href: githubHref },
            { label: 'GST Ledger Repo', icon: 'fa-solid fa-code-branch', href: 'https://github.com/piyush0018/GST-Cash-Ledger-App-main' },
            { label: 'NorthStar Repo', icon: 'fa-solid fa-chart-column', href: 'https://github.com/piyush0018/sales-business-performance-analysis' },
            { label: 'EcoTrack Repo', icon: 'fa-solid fa-leaf', href: 'https://github.com/piyush0018/ecotrack-carbon-tracker-main' }
          ]
        };
      }

      return {
        blocks: [
          { type: 'text', text: `Here are the **${projects.length} featured projects** in Piyush's portfolio:` },
          {
            type: 'list',
            items: projects.map((p) => `**${p.title}** — ${p.categoryName || 'Featured'}`)
          },
          { type: 'text', text: 'Tap a project below for details, interactive demo, and its GitHub link.' }
        ],
        actions: [
          { label: 'NorthStar BI', icon: 'fa-solid fa-chart-column', askQuery: 'Tell me about NorthStar Retail' },
          { label: 'GST Ledger', icon: 'fa-solid fa-calculator', askQuery: 'Tell me about GST Cash Ledger' },
          { label: 'Rush Driving AI', icon: 'fa-solid fa-camera', askQuery: 'Tell me about Rush Driving Detection' },
          { label: 'EcoTrack', icon: 'fa-solid fa-leaf', askQuery: 'Tell me about EcoTrack' },
          { label: 'Jump to Projects', icon: 'fa-solid fa-arrow-down', section: '#projects' }
        ]
      };
    }

    // 5. Resume / CV / Contact / Hire / Availability
    if (hasAny(q, ['resume', 'cv', 'contact', 'email', 'mail', 'phone', 'call', 'whatsapp', 'linkedin', 'hire', 'recruit', 'available', 'availability', 'location', 'delhi', 'relocate', 'remote'])) {
      return {
        blocks: [
          { type: 'text', text: `Piyush is currently **${profile.availabilityStatus || 'Seeking Entry-Level Software Developer Roles'}** based in **${profile.location || 'Delhi, India'}**.` },
          {
            type: 'list',
            items: [
              `Email: **${email}**`,
              `Phone / WhatsApp: **${phone}**`,
              'LinkedIn: **linkedin.com/in/piyush-kumar-2159b8215**',
              'GitHub: **github.com/piyush0018**'
            ]
          }
        ],
        actions: [
          { label: 'View CV Modal', icon: 'fa-solid fa-file-pdf', openResume: true, variant: 'emerald' },
          { label: 'Download PDF', icon: 'fa-solid fa-file-arrow-down', href: resumeHref, download: 'Piyush_Kumar_Resume.pdf' },
          { label: 'Send Email', icon: 'fa-solid fa-envelope', href: `mailto:${email}` },
          { label: 'LinkedIn', icon: 'fa-brands fa-linkedin', href: linkedinHref }
        ]
      };
    }

    // 6. Experience / Internships
    if (hasAny(q, ['experience', 'intern', 'job', 'company', 'nextzen', 'tech access', 'career', 'work history'])) {
      return {
        blocks: [
          { type: 'text', text: `Piyush has completed **${experiences.length} industry internships**:` },
          {
            type: 'list',
            items: experiences.map((e) => `**${e.role}** at **${e.company}** (${e.period})`)
          },
          { type: 'text', text: 'Highlights include **~25% higher user engagement** and **~20% faster page load times** at Tech Access Pvt Ltd, plus full-stack front-end/back-end delivery at NextZen Digital.' }
        ],
        actions: [
          { label: 'Jump to Experience', icon: 'fa-solid fa-briefcase', section: '#experience' },
          { label: 'Open Resume', icon: 'fa-solid fa-file-pdf', openResume: true, variant: 'emerald' }
        ]
      };
    }

    // 7. Education
    if (hasAny(q, ['education', 'degree', 'college', 'university', 'btech', 'b.tech', 'diploma', 'ggsipu', 'hmr', 'dseu', 'school', '10th', 'cbse', 'graduat'])) {
      return {
        blocks: [
          { type: 'text', text: "**Piyush's Academic Background:**" },
          {
            type: 'list',
            items: education.map((ed) => `**${ed.degree}** — ${ed.institution} (${ed.period})`)
          }
        ],
        actions: [
          { label: 'About Section', icon: 'fa-solid fa-graduation-cap', section: '#about' },
          { label: 'Open Resume', icon: 'fa-solid fa-file-pdf', openResume: true }
        ]
      };
    }

    // 8. Certifications
    if (hasAny(q, ['certif', 'credential', 'course', 'badge', 'nvidia', 'oracle', 'coursera', 'hackerrank', 'internshala', 'infosys', 'google'])) {
      return {
        blocks: [
          { type: 'text', text: `Piyush holds **${certs.length} verified certifications & badges**, including:` },
          {
            type: 'list',
            items: certs.map((c) => `**${c.name}** (${c.issuer})`)
          }
        ],
        actions: [
          { label: 'View Certificates', icon: 'fa-solid fa-award', section: '#certifications' }
        ]
      };
    }

    // 9. Research / Publication
    if (hasAny(q, ['research', 'paper', 'publication', 'publish', 'journal', 'bibtex', 'cite'])) {
      const r = research[0];
      return {
        blocks: [
          { type: 'text', text: r ? `**${r.title}**` : 'Published research paper on ML + GST compliance.' },
          { type: 'text', text: r ? (r.abstract || '') : 'Explores applying Machine Learning to improve financial transparency and tax compliance.' }
        ],
        actions: [
          { label: 'Jump to Research', icon: 'fa-solid fa-book-journal-whills', section: '#research' },
          { label: 'Try GST Simulator', icon: 'fa-solid fa-calculator', openSim: 'gst', variant: 'emerald' }
        ]
      };
    }

    // 10. Specific Skill Category Query
    const matchedSkillCat = findSpecificSkillMatch(q, skills);
    if (matchedSkillCat && !hasAny(q, ['all skill', 'every skill'])) {
      return {
        blocks: [
          { type: 'text', text: `**${matchedSkillCat.title}:**` },
          {
            type: 'list',
            items: matchedSkillCat.list.map((s) => `**${s.name}**`)
          }
        ],
        actions: [
          { label: 'Full Skills Matrix', icon: 'fa-solid fa-cubes-stacked', section: '#skills' },
          { label: 'See Projects', icon: 'fa-solid fa-layer-group', askQuery: 'Show me all projects' }
        ]
      };
    }

    // 11. General Skills Overview
    if (hasAny(q, ['skill', 'tech', 'stack', 'know', 'expertise', 'strength', 'why hire', 'fit'])) {
      return {
        blocks: [
          { type: 'text', text: 'Piyush brings a strong blend of **Full-Stack Dev**, **Data Analytics & BI**, **AI/ML**, **Databases**, and **IT/Networking**:' },
          {
            type: 'list',
            items: [
              '**Languages:** Go, Python, C, C++, Java, JavaScript',
              '**Web:** HTML, CSS, Bootstrap, React, Node.js, Flask, Jinja2, REST APIs',
              '**Data & BI:** Pandas, NumPy, Matplotlib, Seaborn, Power BI, DAX, Chart.js',
              '**Databases:** MySQL, MongoDB, SQLite, SQLAlchemy, SQL (Advanced)',
              '**AI & Vision:** GenAI, Diffusion Models, Agentic AI, LLMs, OpenCV, Predictive ML',
              '**IT & Networks:** Linux, Active Directory, TCP/IP, Subnetting, Firewalls, VPN, Docker'
            ]
          }
        ],
        actions: [
          { label: 'Full Skills Section', icon: 'fa-solid fa-code', section: '#skills' },
          { label: 'Data & BI Skills', icon: 'fa-solid fa-chart-column', askQuery: 'What are his data analysis skills?' },
          { label: 'Open Resume', icon: 'fa-solid fa-file-pdf', openResume: true, variant: 'emerald' }
        ]
      };
    }

    // 12. About / Bio / Who is Piyush
    if (hasAny(q, ['who is', 'about', 'summary', 'introduce', 'bio', 'tell me more', 'piyush'])) {
      return {
        blocks: [
          {
            type: 'text',
            text: `**${profile.fullName || 'Piyush Kumar'}** is an Information Technology graduate (B.Tech IT, GGSIPU — HMRITM) from Delhi, India with strong foundations in full-stack software development, data analysis & Power BI, database management, IT systems, and computer networking.`
          },
          {
            type: 'text',
            text: 'He has **2 industry internships**, **5 showcase projects**, **8+ verified certifications** (NVIDIA, Google, Oracle, HackerRank), and **1 research paper** on ML-driven GST compliance.'
          }
        ],
        actions: [
          { label: 'About Section', icon: 'fa-solid fa-user-astronaut', section: '#about' },
          { label: 'Projects', icon: 'fa-solid fa-layer-group', askQuery: 'Show me all projects' },
          { label: 'Download CV', icon: 'fa-solid fa-file-arrow-down', href: resumeHref, download: 'Piyush_Kumar_Resume.pdf', variant: 'emerald' }
        ]
      };
    }

    // 13. Fallback
    return {
      blocks: [
        { type: 'text', text: "I'm tuned specifically to answer questions about **Piyush Kumar's portfolio**." },
        { type: 'text', text: 'Try asking about **projects** (GST Ledger, Rush Driving AI, NorthStar Retail, EcoTrack, Bikes4U), **skills**, **internships**, **certifications**, **education**, **research**, or **how to contact him**.' }
      ],
      actions: [
        { label: 'Projects', icon: 'fa-solid fa-layer-group', askQuery: 'Show me all projects' },
        { label: 'Skills', icon: 'fa-solid fa-code', askQuery: 'What are his technical skills?' },
        { label: 'Contact & CV', icon: 'fa-solid fa-envelope', askQuery: 'How can I contact Piyush?' }
      ]
    };
  }

  /* --------------------------------------------------------------------------
     UI CONTROLLER & EVENT WIRING
     -------------------------------------------------------------------------- */
  function initChatbot() {
    const launcher = document.getElementById('pk-chat-launcher');
    const panel = document.getElementById('pk-chat-panel');
    const closeBtn = document.getElementById('pk-chat-close');
    const clearBtn = document.getElementById('pk-chat-clear');
    const messagesEl = document.getElementById('pk-chat-messages');
    const suggestionsEl = document.getElementById('pk-chat-suggestions');
    const form = document.getElementById('pk-chat-form');
    const input = document.getElementById('pk-chat-input');
    const sendBtn = document.getElementById('pk-chat-send');

    if (!launcher || !panel || !messagesEl || !form || !input) return;

    const supportsPopover = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
    let history = loadHistory();

    function isPanelOpen() {
      if (supportsPopover && panel.hasAttribute('popover')) {
        return panel.matches(':popover-open');
      }
      return panel.hasAttribute('open');
    }

    function openPanel() {
      if (isPanelOpen()) return;
      if (supportsPopover && panel.hasAttribute('popover') && typeof panel.showPopover === 'function') {
        panel.showPopover();
      } else if (typeof panel.show === 'function') {
        panel.show();
      } else {
        panel.setAttribute('open', '');
      }
      launcher.setAttribute('aria-expanded', 'true');
      launcher.setAttribute('aria-label', 'Close portfolio assistant chat');
      if (typeof window.playAudioClick === 'function') window.playAudioClick(540);
      scrollToBottom();
      setTimeout(() => input.focus(), 60);
    }

    function closePanel() {
      if (!isPanelOpen()) return;
      if (supportsPopover && panel.hasAttribute('popover') && typeof panel.hidePopover === 'function') {
        panel.hidePopover();
      } else if (typeof panel.close === 'function') {
        panel.close();
      } else {
        panel.removeAttribute('open');
      }
      launcher.setAttribute('aria-expanded', 'false');
      launcher.setAttribute('aria-label', 'Open portfolio assistant chat');
      if (typeof window.playAudioClick === 'function') window.playAudioClick(420);
      launcher.focus();
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function renderMessageNode(msg) {
      const wrapper = document.createElement('div');
      wrapper.className = `pk-msg ${msg.role === 'user' ? 'pk-msg-user' : 'pk-msg-bot'}`;

      const bubble = document.createElement('div');
      bubble.className = 'pk-msg-bubble';

      if (msg.role === 'user') {
        bubble.textContent = msg.text || '';
      } else {
        const blocks = Array.isArray(msg.blocks) ? msg.blocks : [{ type: 'text', text: msg.text || '' }];
        blocks.forEach((block) => {
          if (block.type === 'list' && Array.isArray(block.items)) {
            const ul = document.createElement('ul');
            ul.className = 'pk-msg-list';
            block.items.forEach((item) => {
              const li = document.createElement('li');
              appendFormattedInline(li, item);
              ul.appendChild(li);
            });
            bubble.appendChild(ul);
          } else {
            const p = document.createElement('p');
            p.className = 'pk-msg-paragraph';
            appendFormattedInline(p, block.text);
            bubble.appendChild(p);
          }
        });
      }

      wrapper.appendChild(bubble);

      if (msg.role === 'bot' && Array.isArray(msg.actions) && msg.actions.length > 0) {
        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'pk-msg-actions';
        msg.actions.forEach((action) => {
          actionsWrap.appendChild(createActionElement(action, closePanel));
        });
        wrapper.appendChild(actionsWrap);
      }

      if (msg.time) {
        const timeEl = document.createElement('span');
        timeEl.className = 'pk-msg-time';
        timeEl.textContent = formatTime(msg.time);
        wrapper.appendChild(timeEl);
      }

      return wrapper;
    }

    function renderAllMessages() {
      messagesEl.replaceChildren();
      history.forEach((m) => messagesEl.appendChild(renderMessageNode(m)));
      scrollToBottom();
    }

    function persistHistory() {
      try {
        sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history.slice(-MAX_HISTORY_ITEMS)));
      } catch {
        // Ignore storage quota errors
      }
    }

    function loadHistory() {
      try {
        const raw = sessionStorage.getItem(CHAT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // Ignore corrupted history
      }
      return [{ ...WELCOME_MESSAGE, time: new Date().toISOString() }];
    }

    function renderSuggestions() {
      if (!suggestionsEl) return;
      suggestionsEl.replaceChildren();
      SUGGESTIONS.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pk-suggest-btn';
        btn.textContent = s.label;
        btn.addEventListener('click', () => sendMessage(s.query));
        suggestionsEl.appendChild(btn);
      });
    }

    function showTyping() {
      const typing = document.createElement('div');
      typing.className = 'pk-typing';
      typing.setAttribute('aria-label', 'Assistant is typing');
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement('span');
        dot.className = 'pk-typing-dot';
        typing.appendChild(dot);
      }
      messagesEl.appendChild(typing);
      scrollToBottom();
      return typing;
    }

    function sendMessage(rawText) {
      const text = String(rawText || '').trim();
      if (!text) return;

      const userMsg = { role: 'user', text, time: new Date().toISOString() };
      history.push(userMsg);
      messagesEl.appendChild(renderMessageNode(userMsg));
      persistHistory();

      input.value = '';
      if (sendBtn) sendBtn.disabled = true;
      if (typeof window.playAudioClick === 'function') window.playAudioClick(500);
      scrollToBottom();

      const typingEl = showTyping();
      const delay = 280 + Math.min(text.length * 6, 360);

      setTimeout(() => {
        typingEl.remove();
        const reply = getBotReply(text);
        const botMsg = { role: 'bot', blocks: reply.blocks, actions: reply.actions, time: new Date().toISOString() };
        history.push(botMsg);
        messagesEl.appendChild(renderMessageNode(botMsg));
        persistHistory();
        if (sendBtn) sendBtn.disabled = false;
        if (typeof window.playAudioClick === 'function') window.playAudioClick(620);
        scrollToBottom();
      }, delay);
    }

    window.__pkChatbotSend = sendMessage;

    // Events
    launcher.addEventListener('click', () => {
      if (isPanelOpen()) closePanel();
      else openPanel();
    });

    if (closeBtn) closeBtn.addEventListener('click', closePanel);

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        history = [{ ...WELCOME_MESSAGE, time: new Date().toISOString() }];
        persistHistory();
        renderAllMessages();
        if (typeof window.playAudioClick === 'function') window.playAudioClick(440);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendMessage(input.value);
    });

    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closePanel();
      }
    });

    // Initial render
    renderSuggestions();
    renderAllMessages();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
})();
