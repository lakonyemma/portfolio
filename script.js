/* Lakony Emmanuel, framework free. Works when index.html is opened directly. */
'use strict';

// PERSONALIZE BEFORE PUBLISHING:
// Enter the email address you explicitly want to make public, or leave empty.
// When blank, the contact form copies the inquiry instead of sending it anywhere.
const CONTACT_EMAIL = '';

const PROJECTS = [
  {
    "id": "taskly",
    "name": "Taskly",
    "subtitle": "Task and team management platform",
    "category": [
      "web",
      "systems"
    ],
    "label": "FULL STACK PLATFORM",
    "status": "In development",
    "year": "2026",
    "description": "A task and team management platform for workspaces, assignments, deadlines, collaboration, notifications and productivity reporting.",
    "highlights": [
      "Task and workspace management",
      "Team collaboration and role permissions",
      "Recurring tasks and reminders",
      "Offline access and synchronisation"
    ],
    "stack": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma"
    ],
    "repositories": [
      {
        "label": "TaskManager",
        "url": "https://github.com/lakonyemma/TaskManager",
        "private": true
      },
      {
        "label": "Taskly-Platform",
        "private": true
      },
      {
        "label": "TasklyPlatform.-",
        "private": true
      }
    ],
    "preview": "<h4>Today’s overview</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "workwise",
    "name": "Workwise",
    "subtitle": "Role-based task allocation and workload management",
    "category": [
      "web",
      "systems"
    ],
    "label": "BUSINESS MANAGEMENT SYSTEM",
    "status": "In development",
    "year": "2026",
    "description": "A role-based task allocation and workload management system with separate frontend and backend implementations across several repositories. Development includes ASP.NET MVC, APIs, MySQL and workflow planning.",
    "highlights": [
      "Admin, supervisor and employee workspaces",
      "Task creation and allocation workflows",
      "Workload dashboards and reports",
      "Multiple implementation tracks"
    ],
    "stack": [
      "ASP.NET Core",
      "ASP.NET MVC 5",
      "C#",
      "Entity Framework Core",
      "MySQL",
      "JavaScript"
    ],
    "repositories": [
      {
        "label": "Workwise-Frontend",
        "private": true
      },
      {
        "label": "WorkWise-Backend",
        "private": true
      },
      {
        "label": "SmartTask-Frontend",
        "private": true
      },
      {
        "label": "SmartTask-Backend",
        "private": true
      },
      {
        "label": "New",
        "url": "https://github.com/lakonyemma/New"
      }
    ],
    "preview": "<h4>Team workload</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "shevault",
    "name": "SheVault",
    "subtitle": "Savings group management platform",
    "category": [
      "web",
      "systems"
    ],
    "label": "FULL STACK WEB PLATFORM",
    "status": "In development",
    "year": "2026",
    "description": "A savings group management platform for members, contribution cycles, meetings, notifications, Mobile Money collection workflows and audit records.",
    "highlights": [
      "Member and group management",
      "Contribution ledger and reporting",
      "Meetings and attendance",
      "Mobile Money integration layer"
    ],
    "stack": [
      "Next.js",
      "TypeScript",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Redis"
    ],
    "repositories": [
      {
        "label": "shevault-frontend",
        "url": "https://github.com/lakonyemma/shevault-frontend"
      },
      {
        "label": "shevault-backend",
        "url": "https://github.com/lakonyemma/shevault-backend"
      }
    ],
    "preview": "<h4>Group overview</h4><div class=\"vault-balance\">TOTAL CONTRIBUTIONS <b>···</b></div><div class=\"vault-pills\"><i></i><i></i><i></i></div>"
  },
  {
    "id": "jarvis",
    "name": "JARVIS",
    "subtitle": "Hybrid personal AI assistant for Android and Windows",
    "category": [
      "mobile",
      "systems"
    ],
    "label": "AI ASSISTANT",
    "status": "In development",
    "year": "2026",
    "description": "A cross-platform personal assistant with Android and Windows clients, shared logic, local and cloud model routing, secure sessions and encrypted conversation storage.",
    "highlights": [
      "Android and Windows applications",
      "Hybrid local and cloud AI routing",
      "Device-bound authentication sessions",
      "Encrypted conversation storage at rest"
    ],
    "stack": [
      "React Native",
      "Expo",
      "Tauri",
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL"
    ],
    "repositories": [
      {
        "label": "Jvs",
        "private": true
      }
    ],
    "preview": "<h4>JARVIS SYSTEMS</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "fieldgrid",
    "name": "FIELDGRID",
    "subtitle": "Operations platform for field-based organisations",
    "category": [
      "web",
      "systems"
    ],
    "label": "OPERATIONS PLATFORM",
    "status": "In development",
    "year": "2026",
    "description": "A secure operations management platform for infrastructure, utilities, development programmes and field operations. The product direction covers projects, workforce, assets, work orders, inspections, incidents, inventory and reporting with offline synchronisation.",
    "highlights": [
      "Project and workforce operations",
      "Assets, work orders and inspections",
      "Incident and inventory records",
      "Offline field data synchronisation"
    ],
    "stack": [
      "React",
      "TypeScript",
      "PostgreSQL",
      "Auth0",
      "Render"
    ],
    "repositories": [
      {
        "label": "FIELDGRID",
        "private": true
      }
    ],
    "preview": "<h4>FIELD OPERATIONS</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "kay",
    "name": "Kay",
    "subtitle": "Technology-focused web platform",
    "category": [
      "web"
    ],
    "label": "WEB PLATFORM",
    "status": "In development",
    "year": "2026",
    "description": "A technology website project with a modern responsive interface, team information and opportunity-focused navigation.",
    "highlights": [
      "Responsive technology website",
      "Team and company information",
      "Internship and opportunity sections",
      "Sign-up and login entry points"
    ],
    "stack": [
      "Web development",
      "Frontend engineering"
    ],
    "repositories": [
      {
        "label": "Kay",
        "private": true
      }
    ],
    "preview": "<h4>KAY / TECHNOLOGY</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "campushub",
    "name": "Campus Hub",
    "subtitle": "Academic companion with contextual AI assistance",
    "category": [
      "mobile",
      "systems"
    ],
    "label": "ANDROID APPLICATION",
    "status": "In development",
    "year": "2026",
    "description": "An Android-first academic companion for timetables, assignments, study materials and a contextual assistant that works with selected course documents.",
    "highlights": [
      "Academic dashboard and timetable",
      "Assignment progress tracking",
      "PDF study workspace",
      "Contextual study assistant roadmap"
    ],
    "stack": [
      "React Native",
      "Expo",
      "JavaScript",
      "Android"
    ],
    "repositories": [
      {
        "label": "Campus-Hub",
        "url": "https://github.com/lakonyemma/Campus-Hub"
      }
    ],
    "preview": "<h4>YOUR STUDY SPACE</h4><div class=\"campus-timetable\"><i></i><i></i><i></i></div>"
  },
  {
    "id": "commandcenter",
    "name": "Lakony Command Center",
    "subtitle": "Android command centre for everyday operations",
    "category": [
      "mobile",
      "systems"
    ],
    "label": "ANDROID PRODUCTIVITY APP",
    "status": "In development",
    "year": "2026",
    "description": "An Android command centre bringing together tasks, notifications, calendar, inbox, developer tools, devices, systems and finance planning. External integrations require approved access and credentials.",
    "highlights": [
      "Unified dashboard and control centre",
      "Offline-first tasks and notifications",
      "Calendar, inbox and developer workspaces",
      "Secure integration surfaces"
    ],
    "stack": [
      "Kotlin",
      "Jetpack Compose",
      "Android",
      "Gradle"
    ],
    "repositories": [
      {
        "label": "Command-center",
        "url": "https://github.com/lakonyemma/Command-center"
      }
    ],
    "preview": "<h4>CONTROL CENTER</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "mt5bot",
    "name": "Personal MT5 Trading Bot",
    "subtitle": "MetaTrader 5 strategy and account automation",
    "category": [
      "systems"
    ],
    "label": "TRADING AUTOMATION",
    "status": "Private project",
    "year": "2026",
    "description": "A personal MetaTrader 5 trading assistant focused on order-block setups, market structure, account-aware symbol detection, risk controls and broker execution safeguards.",
    "highlights": [
      "Order-block based setup detection",
      "Account and symbol detection",
      "Risk-aware position sizing",
      "Signal and execution safeguards"
    ],
    "stack": [
      "Python",
      "MetaTrader 5",
      "Ruff",
      "pytest"
    ],
    "repositories": [
      {
        "label": "bot",
        "private": true
      }
    ],
    "preview": "<h4>MT5 / STRATEGY ENGINE</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "mpk",
    "name": "MPK Mining SARL",
    "subtitle": "Corporate website for a mining company",
    "category": [
      "web"
    ],
    "label": "CORPORATE WEBSITE",
    "status": "Published project",
    "year": "2026",
    "description": "A responsive corporate website presenting the company profile, mining and mineral processing focus, multilingual content and buyer enquiry information.",
    "highlights": [
      "Responsive corporate website",
      "Seven-language interface",
      "Company and service information",
      "Buyer enquiry email flow"
    ],
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "repositories": [
      {
        "label": "mpkminingsarl",
        "url": "https://github.com/lakonyemma/mpkminingsarl"
      }
    ],
    "preview": "<h4>MPK MINING SARL</h4><div class=\"mine-dashboard\"><span>GOLD · MINING · TRADE</span><b>Built on value.</b><i></i><i></i><i></i></div>"
  },
  {
    "id": "campuswars",
    "name": "Campus Wars",
    "subtitle": "Campus competition and party gaming platform",
    "category": [
      "web",
      "mobile"
    ],
    "label": "GAMING PLATFORM",
    "status": "Early development",
    "year": "2026",
    "description": "A social competitive gaming platform combining campus-versus-campus competition, solo challenges, party games and campus leagues. The first milestone focuses on a browser-based lobby and API foundation.",
    "highlights": [
      "Solo and party game modes",
      "Campus league concept",
      "Web lobby and API foundation",
      "Future mobile client planned"
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Django",
      "Django Channels"
    ],
    "repositories": [
      {
        "label": "campuswars",
        "url": "https://github.com/lakonyemma/campuswars"
      }
    ],
    "preview": "<h4>CAMPUS LEAGUE</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "blackout",
    "name": "Project Blackout",
    "subtitle": "Cooperative survival-horror game prototype",
    "category": [
      "web",
      "mobile"
    ],
    "label": "3D GAME PROTOTYPE",
    "status": "Early development",
    "year": "2026",
    "description": "A web-first survival-horror prototype set in a derelict research facility. The initial gameplay milestone centres on exploration, restoring emergency power, avoiding a threat and reaching extraction.",
    "highlights": [
      "First-person exploration",
      "Objective-based escape loop",
      "Three-dimensional browser experience",
      "Cooperative multiplayer on roadmap"
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber"
    ],
    "repositories": [
      {
        "label": "projectblackout",
        "url": "https://github.com/lakonyemma/projectblackout"
      }
    ],
    "preview": "<h4>PROJECT BLACKOUT</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "student-system",
    "name": "Offline Student Management System",
    "subtitle": "Offline academic records and student services",
    "category": [
      "systems"
    ],
    "label": "UWP DESKTOP APPLICATION",
    "status": "Coursework project",
    "year": "2026",
    "description": "A single integrated Windows application for offline student academic information and service requests, with login, student hub, academic, fees and student service areas.",
    "highlights": [
      "Offline student login",
      "Academic and fees sections",
      "Student service request flow",
      "Local sample data"
    ],
    "stack": [
      "C#",
      "XAML",
      "UWP",
      "Visual Studio"
    ],
    "repositories": [
      {
        "label": "OfflineStudentManagementSystem-",
        "url": "https://github.com/lakonyemma/OfflineStudentManagementSystem-"
      },
      {
        "label": "OfflineStudentSystem",
        "private": true
      }
    ],
    "preview": "<h4>STUDENT HUB</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "sacco",
    "name": "SACCO Staff Management Portal",
    "subtitle": "Staff authentication and service dashboard",
    "category": [
      "systems"
    ],
    "label": "UWP COURSEWORK SYSTEM",
    "status": "Coursework project",
    "year": "2026",
    "description": "A Windows desktop coursework project with staff login, role-based dashboard sections, service navigation, reports and local SQL Server integration.",
    "highlights": [
      "Staff login and validation",
      "Role-aware home dashboard",
      "Member, loan and report sections",
      "SQL Server data layer"
    ],
    "stack": [
      "C#",
      "XAML",
      "UWP",
      "SQL Server"
    ],
    "repositories": [
      {
        "label": "Assignment-7-",
        "url": "https://github.com/lakonyemma/Assignment-7-"
      }
    ],
    "preview": "<h4>SACCO OPERATIONS</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  },
  {
    "id": "whatsapp",
    "name": "WhatsApp Clone Assignment",
    "subtitle": "Local chat interface simulation",
    "category": [
      "systems"
    ],
    "label": "UWP COURSEWORK",
    "status": "Coursework project",
    "year": "2026",
    "description": "A local UWP chat simulation implementing account creation, login, contact management, simulated replies, media selection and theme settings. It does not connect to WhatsApp or send email.",
    "highlights": [
      "Local sign-up and login flow",
      "Contact and chat interface",
      "Image picker integration",
      "Light and dark themes"
    ],
    "stack": [
      "C#",
      "XAML",
      "UWP"
    ],
    "repositories": [
      {
        "label": "WhatsApp",
        "url": "https://github.com/lakonyemma/WhatsApp"
      }
    ],
    "preview": "<h4>MESSAGES</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "uwp-labs",
    "name": "UWP Learning Projects",
    "subtitle": "Small desktop application and authentication exercises",
    "category": [
      "systems"
    ],
    "label": "LEARNING REPOSITORIES",
    "status": "Learning projects",
    "year": "2024–2026",
    "description": "A collection of smaller Windows application exercises covering authentication, registration, file picking, resources and quiz workflows. Some repositories contain no README or public project summary.",
    "highlights": [
      "Login and registration exercises",
      "File picker and resource handling",
      "Quiz application experiments",
      "C# and XAML practice"
    ],
    "stack": [
      "C#",
      "XAML",
      "UWP",
      "Visual Studio"
    ],
    "repositories": [
      {
        "label": "Login-Usingdatabase",
        "url": "https://github.com/lakonyemma/Login-Usingdatabase"
      },
      {
        "label": "loginasuseruwp",
        "private": true
      },
      {
        "label": "resourcesuwp",
        "private": true
      },
      {
        "label": "FilePicking",
        "private": true
      },
      {
        "label": "Registeruser",
        "url": "https://github.com/lakonyemma/Registeruser"
      },
      {
        "label": "QuizApplication26",
        "private": true
      },
      {
        "label": "SMS",
        "url": "https://github.com/lakonyemma/SMS"
      }
    ],
    "preview": "<h4>WINDOWS APP LABS</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "book26",
    "name": "Book 26",
    "subtitle": "Private repository",
    "category": [
      "systems"
    ],
    "label": "PRIVATE REPOSITORY",
    "status": "Details not documented",
    "year": "2026",
    "description": "A private GitHub repository. Its project purpose and implementation details are not documented in the repository README.",
    "highlights": [
      "Private repository",
      "Project details pending review"
    ],
    "stack": [
      "Not specified"
    ],
    "repositories": [
      {
        "label": "Book_26",
        "private": true
      }
    ],
    "preview": "<h4>PRIVATE WORKSPACE</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "smarttask-baker",
    "name": "SmartTask Baker",
    "subtitle": "Empty repository reserved for future work",
    "category": [
      "systems"
    ],
    "label": "EMPTY REPOSITORY",
    "status": "Not started",
    "year": "2026",
    "description": "A public repository with no source files or project documentation yet.",
    "highlights": [
      "Repository created",
      "Implementation not yet present"
    ],
    "stack": [
      "Not specified"
    ],
    "repositories": [
      {
        "label": "SmartTask-Baker",
        "url": "https://github.com/lakonyemma/SmartTask-Baker"
      }
    ],
    "preview": "<h4>PROJECT SLOT</h4><div class=\"tiny-row\"><div class=\"tiny-card\"><b></b><i></i></div><div class=\"tiny-card\"><b></b><i></i></div></div>"
  },
  {
    "id": "portfolio",
    "name": "Personal Portfolio",
    "subtitle": "Professional engineering and software portfolio",
    "category": [
      "web"
    ],
    "label": "PERSONAL WEBSITE",
    "status": "Current redesign",
    "year": "2026",
    "description": "A responsive personal portfolio presenting software engineering work, engineering interests, technical skills and professional contact information.",
    "highlights": [
      "Adaptive light and dark themes",
      "Interactive project directory",
      "Project detail panels",
      "Accessible navigation and contact section"
    ],
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "repositories": [
      {
        "label": "portfolio",
        "url": "https://github.com/lakonyemma/portfolio"
      }
    ],
    "preview": "<h4>ENGINEERING PORTFOLIO</h4><div class=\"graph-bars\"><i></i><i></i><i></i><i></i><i></i><i></i></div>"
  }
];

const PAGE_ORDER = ['home', 'work', 'about', 'contact'];
const PAGE_NAMES = {home: 'HOME', work: 'ALL PROJECTS', about: 'ABOUT', contact: 'CONTACT'};
const COMMANDS = [
  {id: 'home', label: 'Home', hint: 'Introduction', type: 'route'},
  {id: 'work', label: 'All projects', hint: 'GitHub project directory', type: 'route'},
  {id: 'about', label: 'About me', hint: 'Background & skills', type: 'route'},
  {id: 'contact', label: 'Contact', hint: 'Say hello', type: 'route'},
  {id: 'theme', label: 'Switch color theme', hint: 'Light / dark', type: 'action'}
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let currentPage = 'home';
let currentFilter = 'all';
let currentSearch = '';
let lastFocusedElement = null;
let toastTimeout;
let commandSelected = 0;
let commandMatches = [];

function initTheme() {
  try {
    const saved = localStorage.getItem('le-theme');
    if (saved === 'dark' || saved === 'light') document.body.dataset.theme = saved;
  } catch (_) { /* Private browsing may restrict storage. */ }
  updateThemeButton();
}
function updateThemeButton() {
  const theme = document.body.dataset.theme;
  $('#theme-toggle').setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  $('#theme-toggle').setAttribute('title', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  $('#theme-toggle').innerHTML = theme === 'dark'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 15.8A8.5 8.5 0 0 1 8.2 4a8.5 8.5 0 1 0 11.8 11.8Z"/></svg>';
}
function toggleTheme() {
  document.body.dataset.theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('le-theme', document.body.dataset.theme); } catch (_) {}
  updateThemeButton();
  toast(`${document.body.dataset.theme === 'dark' ? 'Dark' : 'Light'} mode enabled`);
}

function setActivePage(page) {
  if (!PAGE_ORDER.includes(page)) return;
  currentPage = page;
  $$('.nav-item').forEach(link => {
    const active = link.dataset.route === page;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $('#topbar-descriptor').textContent = PAGE_NAMES[page];
  document.title = `${PAGE_NAMES[page]} · Lakony Emmanuel`;
}

function navigate(page, saveHistory = true) {
  if (!PAGE_ORDER.includes(page)) page = 'home';
  closeCommand();
  closeModal();
  setActivePage(page);
  const target = document.getElementById(page);
  if (target) target.scrollIntoView({behavior: saveHistory ? 'smooth' : 'auto', block: 'start'});
  if (saveHistory && window.location.hash !== `#${page}`) {
    try {
      history.pushState({page}, '', `#${page}`);
    } catch (_) {
      window.location.hash = page;
    }
  }
}

function updateScrollProgress() {
  const bar = $('#scroll-progress');
  const fill = $('#scroll-progress-fill');
  if (!bar || !fill) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
  fill.style.width = progress + '%';
  bar.setAttribute('aria-valuenow', String(Math.round(progress)));
}

function observeSections() {
  const sections = $$('.screen');
  let scrollFrame = 0;

  const updateCurrentSection = () => {
    scrollFrame = 0;
    if (!sections.length) return;

    // Use a consistent line in the viewport to decide which section is active.
    // This avoids stale highlights caused by IntersectionObserver entry batches.
    const activationLine = Math.min(window.innerHeight * 0.38, 320);
    let current = sections[0];

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= activationLine) current = section;
      else break;
    }

    // Keep the final section active when the page reaches its bottom.
    const atPageBottom = window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;
    if (atPageBottom) current = sections[sections.length - 1];

    if (current && current.id !== currentPage) setActivePage(current.id);
  };

  const handleScroll = () => {
    updateScrollProgress();
    if (!scrollFrame) {
      scrollFrame = window.requestAnimationFrame(updateCurrentSection);
    }
  };

  window.addEventListener('scroll', handleScroll, {passive: true});
  window.addEventListener('resize', handleScroll);
  updateScrollProgress();
  updateCurrentSection();

  const backHome = $('.back-home');
  const updateBackHome = () => backHome?.classList.toggle('is-visible', window.scrollY > 360);
  window.addEventListener('scroll', updateBackHome, {passive: true});
  updateBackHome();
}

function sceneMarkup(project) {
  const inner = {
    taskly: '<h4>Today’s overview</h4><div class="tiny-row"><div class="tiny-card"><b></b><i></i></div><div class="tiny-card"><b></b><i></i></div><div class="tiny-card"><b></b><i></i></div></div>',
    workwise: '<h4>Team workload</h4><div class="graph-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    shevault: '<h4>Group overview</h4><div class="vault-balance">TOTAL CONTRIBUTIONS <b>···</b></div><div class="vault-pills"><i></i><i></i><i></i></div>',
    campushub: '<h4>Your study space</h4><div class="campus-timetable"><i></i><i></i><i></i></div>',
    mpkminingsarl: '<h4>MPK MINING SARL</h4><div class="mine-dashboard"><span>GOLD · MINING · TRADE</span><b>Built on value.</b><i></i><i></i><i></i></div>'
  };
  const preview = project.preview || inner[project.id] || '<h4>PROJECT PREVIEW</h4><div class="tiny-row"><div class="tiny-card"><b></b><i></i></div><div class="tiny-card"><b></b><i></i></div></div>';
  return `<div class="project-scene ${project.id}" aria-hidden="true"><div class="scene-window ${project.id}"><div class="scene-top"><i></i><i></i><i></i><strong>${project.name.toUpperCase()}</strong></div><div class="scene-ui">${preview}</div></div><span class="scene-sticker">${project.label}</span></div>`;
}

function renderProjects() {
  const shown = PROJECTS.filter(project => (currentFilter === 'all' || project.category.includes(currentFilter)) && `${project.name} ${project.subtitle} ${project.description} ${project.stack.join(' ')} ${project.status}`.toLowerCase().includes(currentSearch));
  const count = $('#project-count');
  if (count) count.textContent = `${shown.length} PROJECTS · ${PROJECTS.reduce((sum, project) => sum + project.repositories.length, 0)} REPOSITORIES`; 
  $('#projects-grid').innerHTML = shown.length ? shown.map(project => `
    <a class="project-card" href="#work" data-project="${project.id}" aria-label="Explore ${project.name} project details">
      ${sceneMarkup(project)}
      <div class="project-info"><div><h3>${project.name}</h3><p>${project.subtitle}</p><span class="project-status">${project.status}</span></div><span class="project-arrow" aria-hidden="true">↗</span></div>
    </a>`).join('') : '<p class="project-empty">No projects match your search. Try another term.</p>';
  $('.filter-pill').forEach(pill => {
    const active = pill.dataset.filter === currentFilter;
    pill.classList.toggle('is-selected', active);
    pill.setAttribute('aria-pressed', String(active));
  });
}

function openModal(id) {
  const project = PROJECTS.find(item => item.id === id);
  if (!project) return;
  lastFocusedElement = document.activeElement;
  const repositories = project.repositories || (project.repo ? [{label:'Source repository',url:project.repo}] : []);
  const repositoryMarkup = repositories.length
    ? `<h3>PROJECT REPOSITORIES</h3><div class="modal-repositories">${repositories.map(repository => repository.private
      ? `<span class="modal-repository-private">${repository.label} · Private source</span>`
      : `<a class="modal-repository-link" href="${repository.url}" target="_blank" rel="noopener noreferrer">${repository.label} <span aria-hidden="true">↗</span></a>`).join('')}</div>`
    : '<p class="modal-private-note">Source repository is not publicly available.</p>';
  $('#modal-content').innerHTML = `
    <div class="modal-scene">${sceneMarkup(project)}</div>
    <div class="modal-main"><div class="modal-meta"><span>PROJECT DETAILS · ${project.status}</span><span>${project.year} · ${project.label}</span></div>
      <h2 id="modal-title">${project.name}<span style="color:var(--accent)">.</span></h2><p>${project.description}</p>
      <h3>WHAT IT COVERS</h3><div class="modal-points">${project.highlights.map(item => `<span>${item}</span>`).join('')}</div>
      <h3>TOOLS & TECHNOLOGIES</h3><div class="modal-tags">${project.stack.map(item => `<span>${item}</span>`).join('')}</div>
      ${repositoryMarkup}
    </div>`;
  $('#project-modal').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modal-close').focus();
}
function closeModal() {
  const layer = $('#project-modal');
  if (layer.hidden) return;
  layer.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
}

function renderCommands(filter = '') {
  const needle = filter.trim().toLowerCase();
  commandMatches = COMMANDS.filter(item => `${item.label} ${item.hint}`.toLowerCase().includes(needle));
  commandSelected = 0;
  const root = $('#command-results');
  if (!commandMatches.length) {
    root.innerHTML = '<div class="command-result-empty">No matches. Try “projects”, “contact”, or “theme”.</div>';
    return;
  }
  root.innerHTML = commandMatches.map((item, index) => `<button type="button" class="command-result ${index === commandSelected ? 'is-highlighted' : ''}" data-command="${item.id}" data-command-index="${index}" role="option" aria-selected="${index === commandSelected}"><span class="command-result-mark" aria-hidden="true">↗</span><span class="command-result-text">${item.label}</span><span class="command-result-help">${item.hint}</span></button>`).join('');
}
function updateCommandSelection() {
  $$('.command-result').forEach((button, index) => {
    const active = index === commandSelected;
    button.classList.toggle('is-highlighted', active);
    button.setAttribute('aria-selected', String(active));
    if (active) button.scrollIntoView({block: 'nearest'});
  });
}
function openCommand() {
  closeModal();
  lastFocusedElement = document.activeElement;
  $('#command-layer').hidden = false;
  $('#command-input').value = '';
  renderCommands();
  $('#command-input').focus();
}
function closeCommand() {
  const layer = $('#command-layer');
  if (layer.hidden) return;
  layer.hidden = true;
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
}
function runCommand(id) {
  closeCommand();
  if (id === 'theme') toggleTheme();
  else navigate(id);
}
function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('is-shown');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => element.classList.remove('is-shown'), 3100);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const helper = document.createElement('textarea');
  helper.value = text;
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.focus();
  helper.select();
  const copied = document.execCommand('copy');
  helper.remove();
  if (!copied) throw new Error('Clipboard unavailable');
}
async function handleContactForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = $('#sender-name').value.trim();
  const email = $('#sender-email').value.trim();
  const message = $('#sender-message').value.trim();
  if (!name || !email || !message) {
    toast('Please complete all fields first.');
    return;
  }
  const subject = `Portfolio inquiry from ${name}`;
  const body = `Hello Emmanuel,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
  if (CONTACT_EMAIL.trim()) {
    window.location.href = `mailto:${CONTACT_EMAIL.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#form-feedback').textContent = 'An email draft has been opened. Send it from your email app to finish.';
    toast('Email draft ready to send');
  } else {
    try {
      await copyText(`To: Lakony Emmanuel\nSubject: ${subject}\n\n${body}`);
      $('#form-feedback').textContent = 'Inquiry copied! You can paste it into a message. No data was sent.';
      toast('Your inquiry has been copied');
    } catch (_) {
      $('#form-feedback').textContent = 'Copying was blocked by your browser. Select and copy your message manually.';
      toast('Your browser blocked clipboard access');
    }
  }
}

function updateClock() {
  try {
    $('#local-time').textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Kampala', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()) + ' EAT';
  } catch (_) {
    $('#local-time').textContent = 'EAT';
  }
}
function setupEventHandlers() {
  document.addEventListener('click', event => {
    const route = event.target.closest('[data-route]');
    if (route) {
      event.preventDefault();
      navigate(route.dataset.route);
      return;
    }
    const project = event.target.closest('[data-project]');
    if (project) { event.preventDefault(); openModal(project.dataset.project); return; }
    const filter = event.target.closest('[data-filter]');
    if (filter) { currentFilter = filter.dataset.filter; renderProjects(); return; }
    if (event.target.closest('[data-close-modal]') || event.target.closest('#modal-close')) closeModal();
    if (event.target.closest('[data-close-command]')) closeCommand();
    const command = event.target.closest('[data-command]');
    if (command) runCommand(command.dataset.command);
  });
  $('#theme-toggle').addEventListener('click', toggleTheme);
  $('#command-trigger').addEventListener('click', openCommand);
  $('#command-input').addEventListener('input', event => renderCommands(event.target.value));
  $('#contact-form').addEventListener('submit', handleContactForm);
  $('#project-search')?.addEventListener('input', event => { currentSearch = event.target.value.trim().toLowerCase(); renderProjects(); });
  window.addEventListener('popstate', () => navigate(window.location.hash.slice(1), false));
  window.addEventListener('hashchange', () => navigate(window.location.hash.slice(1), false));
  document.addEventListener('keydown', event => {
    const commandOpen = !$('#command-layer').hidden;
    const modalOpen = !$('#project-modal').hidden;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      commandOpen ? closeCommand() : openCommand();
      return;
    }
    if (event.key === 'Escape') { if (commandOpen) closeCommand(); else if (modalOpen) closeModal(); return; }
    if (commandOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (commandMatches.length) commandSelected = (commandSelected + (event.key === 'ArrowDown' ? 1 : -1) + commandMatches.length) % commandMatches.length;
        updateCommandSelection();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (commandMatches[commandSelected]) runCommand(commandMatches[commandSelected].id);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        $('#command-input').focus();
      }
      return;
    }
    if (modalOpen) {
      if (event.key === 'Tab') {
        const focusables = $$('button:not([disabled]),a[href]', $('#project-modal'));
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      return;
    }
    if (!event.altKey && !event.ctrlKey && !event.metaKey && ['ArrowRight','ArrowLeft'].includes(event.key) && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      navigate(PAGE_ORDER[(PAGE_ORDER.indexOf(currentPage) + step + PAGE_ORDER.length) % PAGE_ORDER.length]);
      return;
    }
    // Alt + arrow keys switch sections, without hijacking normal text input behavior.
    if (event.altKey && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      navigate(PAGE_ORDER[(PAGE_ORDER.indexOf(currentPage) + step + PAGE_ORDER.length) % PAGE_ORDER.length]);
    }
  });
}

function init() {
  initTheme();
  renderProjects();
  setupEventHandlers();
  observeSections();
  navigate(window.location.hash.slice(1) || 'home', false);
  updateClock();
  setInterval(updateClock, 60 * 1000);
  $('#copyright-year').textContent = new Date().getFullYear();
  document.documentElement.classList.add('is-ready');
  if (CONTACT_EMAIL.trim()) {
    $('#send-label').textContent = 'Open email draft';
    $('#form-feedback').textContent = 'Your message opens in your email app; review it before sending.';
  }
}

// External deferred scripts and embedded single-file copies can run at different times.
// Initialize only after the DOM is fully available, including when opened with file://.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
