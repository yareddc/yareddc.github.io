// ─────────────────────────────────────────────────────────────
// Your portfolio content. Edit this file to add, remove or change
// projects. The page builds itself from it; no HTML editing needed.
//
// Each project:
//   title     – project name
//   tagline   – one line: what it is
//   summary   – 1–3 sentences: the problem and what you built
//   tags      – tech used (shown as chips and used by the filter)
//   category  – one of the filter buttons, e.g. "AI agents", "Apps", "Automation"
//   links     – any of { repo, demo, writeup, store } (leave out the ones you don't have)
//   featured  – true to show it in the top "Featured" section
//   year      – optional
// ─────────────────────────────────────────────────────────────

window.PORTFOLIO = {
  name: "Merih Tesfamariam",
  role: "Network Systems Engineer · AI Solutions",
  intro:
    "I'm a network systems engineer who builds AI-powered tools that run in production: " +
    "autonomous agents, network and workflow automation, and full-stack apps with LLMs inside them.",
  contact: {
    email: "helmsat64@gmail.com",
    github: "https://github.com/yareddc",
    linkedin: "",                        // TODO: your LinkedIn URL (optional)
  },

  projects: [
    {
      title: "Autonomous Trading Agent",
      tagline: "LLM-driven trading runtime for stocks, options and crypto",
      summary:
        "A 24/7 agent that reads market data, generates signals and places orders through a " +
        "brokerage MCP server, with hard risk limits, a kill switch, sub-account isolation and " +
        "OAuth PKCE auth. Includes a backtester, a live dashboard, phone alerts, and a nightly " +
        "learning job that reviews its own trades. Deployed on Google Compute Engine with systemd.",
      tags: ["Python", "LLM agents", "MCP", "OAuth PKCE", "GCP", "Backtesting"],
      category: "AI agents",
      links: {},                          // TODO: add repo / write-up link
      featured: true,
      year: 2026,
    },
    {
      title: "ConfigDiff Guard",
      tagline: "Offline preflight review for network config changes",
      summary:
        "Compares current and proposed router/switch configs and flags high-risk changes " +
        "(shutdowns, default routes, AAA, ACLs, routing, VLANs/VRFs, management plane) before the " +
        "maintenance window. Redacts secrets and writes a review-ready Markdown/JSON report. " +
        "Sold on Gumroad, with a free Lite edition.",
      tags: ["Python", "Network change mgmt", "Cisco IOS", "Offline"],
      category: "Networking",
      links: { store: "https://helmsat.gumroad.com/l/configdiff-guard" },
      featured: true,
      year: 2026,
    },
    {
      title: "Network Guardian",
      tagline: "Offline troubleshooting companion for enterprise networks",
      summary:
        "Turns an inventory and telemetry snapshot into a topology map, prioritized findings and " +
        "ranked root-cause candidates down to site, floor and rack. Passive analysis opens no " +
        "sockets; optional proactive checks are bounded to authorized private CIDRs. Windows desktop app.",
      tags: ["Python", "Topology", "Root-cause analysis", "Desktop app"],
      category: "Networking",
      links: { store: "https://helmsat.gumroad.com/l/configdiff-guard" },
      year: 2026,
    },
    {
      title: "Cisco Routing Labs",
      tagline: "BGP, IP SLA and policy-based routing walkthroughs",
      summary:
        "Hands-on Cisco IOS labs: eBGP with MD5 auth, BGP/OSPF/EIGRP redistribution, steering a " +
        "neighbor's best path with BGP origin, tracked and floating static routes, and PBR. " +
        "Plus a Python SFTP transfer script with SHA-256 verification.",
      tags: ["Cisco IOS", "BGP", "OSPF", "EIGRP", "PBR", "Python"],
      category: "Networking",
      links: { repo: "https://github.com/yareddc/cisco-routing-labs" },
    },
    {
      title: "ChromaSnap",
      tagline: "Personal AI stylist: hair, makeup and outfit previews",
      summary:
        "Cross-platform app (iOS, Android, web) that previews styles on your own photo, with a " +
        "stylist that remembers your preferences. React + Capacitor front end and a Node/Express " +
        "backend on Cloud Run.",
      tags: ["React", "Capacitor", "Node.js", "Gemini", "Cloud Run", "Firebase"],
      category: "Apps",
      links: {},                          // repo is private
      featured: true,
    },
    {
      title: "Helmsat Dispatch",
      tagline: "Dispatch platform with an English/Tigrinya AI translator",
      summary:
        "Dispatcher web console, Expo driver app and FastAPI dispatch API, plus a prototype " +
        "translator so dispatchers and drivers can work across languages.",
      tags: ["FastAPI", "Expo", "React", "Translation"],
      category: "Apps",
      links: {},                          // repo is private
      featured: true,
    },
    {
      title: "AppOps Monitor",
      tagline: "Scheduled production monitoring with incident tracking",
      summary:
        "A Cloud Run Job that checks a live app's backend, Firebase registration and Play Store " +
        "vitals, writes a JSON report to Cloud Logging, and tracks incidents so you hear about " +
        "changes, not the same problem every 15 minutes.",
      tags: ["Python", "Cloud Run", "Cloud Logging", "Monitoring"],
      category: "Automation",
      links: {},
    },
    {
      title: "Offline Coder",
      tagline: "Terminal coding assistant that runs with no internet",
      summary:
        "Reads, searches and edits a project (with approval for every change) and runs tests, " +
        "using a local model through Ollama. Pure Python standard library, nothing to install.",
      tags: ["Python", "Ollama", "Local LLM", "CLI"],
      category: "AI agents",
      links: {},
    },
    {
      title: "LimoConnect",
      tagline: "Booking and dispatch app for limo customers and chauffeurs",
      summary:
        "Customers book and pay, drivers pick up jobs, and both chat in-app without sharing phone " +
        "numbers. One Expo codebase for iOS, Android and web, with a realtime Socket.IO API.",
      tags: ["TypeScript", "Expo", "Node.js", "Socket.IO"],
      category: "Apps",
      links: {},
    },
    {
      title: "AI Pet Health Chat",
      tagline: "Chat-style pet symptom checker with triage",
      summary:
        "Saves pet profiles, runs symptom checks and image analyses, and returns an urgency level, " +
        "risk score and care guidance, with history and optional email reports.",
      tags: ["FastAPI", "Next.js", "LLM", "SQLite"],
      category: "Apps",
      links: { repo: "https://github.com/yareddc/AI-Pet-health-chat" },
    },
    {
      title: "AI Trading Assistant",
      tagline: "Stock and options research assistant (paper trading)",
      summary:
        "Stock screening, options chain ranking, Greeks and Black-Scholes pricing, rule-based risk " +
        "checks and LLM narrative analysis, with walk-forward backtesting and a Streamlit dashboard.",
      tags: ["Python", "Streamlit", "Options", "Backtesting"],
      category: "AI agents",
      links: {},
    },
    {
      title: "Network Automation with Python",
      tagline: "MPLS network configuration automation",
      summary: "Scripts that configure and verify MPLS routers over SSH with Paramiko.",
      tags: ["Python", "Paramiko", "Networking"],
      category: "Networking",
      links: {},
    },
  ],
};
