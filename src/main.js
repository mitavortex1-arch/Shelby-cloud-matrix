import "./style.css";

const STORE = "shelby-matrix-cloud-v1";

const initialState = {
  page: "overview",
  projects: [
    {
      id: "SH-001",
      name: "VENOM Command Center",
      type: "Enterprise Platform",
      status: "Development",
      provider: "Cloudflare",
      updated: "Today"
    },
    {
      id: "SH-002",
      name: "Shelby Chain Explorer",
      type: "Blockchain Application",
      status: "Planning",
      provider: "Matrix Cloud",
      updated: "Today"
    },
    {
      id: "SH-003",
      name: "VENOM FIELD",
      type: "Field Operations",
      status: "Development",
      provider: "Cloudflare",
      updated: "Today"
    }
  ],
  services: [
    { id: "workers", name: "Cloudflare Workers", category: "Compute", status: "Ready", description: "Serverless application execution" },
    { id: "r2", name: "Cloudflare R2", category: "Storage", status: "Ready", description: "Object and artifact storage" },
    { id: "d1", name: "Cloudflare D1", category: "Database", status: "Ready", description: "SQL database service" },
    { id: "durable", name: "Durable Objects", category: "Coordination", status: "Ready", description: "Stateful coordination" },
    { id: "queues", name: "Cloudflare Queues", category: "Messaging", status: "Ready", description: "Background event processing" },
    { id: "stackblitz", name: "StackBlitz Studio", category: "Development", status: "Planned", description: "Browser-based development environment" },
    { id: "github", name: "GitHub", category: "Source Control", status: "Planned", description: "Repository and version control integration" },
    { id: "gitlab", name: "GitLab", category: "Source Control", status: "Planned", description: "Alternative repository integration" }
  ],
  approvals: [
    {
      id: "APR-001",
      title: "Production deployment authorization",
      detail: "VENOM Command Center release",
      status: "Pending",
      date: "Today"
    }
  ],
  activity: [
    { title: "Matrix Cloud initialized", detail: "Master environment created", time: "Just now" },
    { title: "Project registry loaded", detail: "Three demonstration projects available", time: "Today" },
    { title: "Cloudflare service catalog loaded", detail: "Infrastructure adapters awaiting credentials", time: "Today" }
  ],
  pipeline: [
    { id: "1", name: "StackBlitz Development", detail: "Create and edit source code", status: "Ready" },
    { id: "2", name: "Matrix Project Registry", detail: "Register project and version", status: "Ready" },
    { id: "3", name: "VENOM Software Factory", detail: "Build and package application", status: "Ready" },
    { id: "4", name: "VENOM Refinery", detail: "Test and validate release", status: "Ready" },
    { id: "5", name: "VCON Authorization", detail: "Human approval and policy checks", status: "Waiting" },
    { id: "6", name: "VTE Deployment", detail: "Execute approved deployment", status: "Waiting" },
    { id: "7", name: "VOM / VTI Monitoring", detail: "Observe and analyze operations", status: "Ready" },
    { id: "8", name: "VAE Evolution", detail: "Return verified improvements", status: "Ready" }
  ]
};

let state;

try {
  state = {
    ...initialState,
    ...(JSON.parse(localStorage.getItem(STORE)) || {})
  };
} catch {
  state = structuredClone(initialState);
}

const app = document.querySelector("#app");

const icons = {
  overview: "◈",
  development: "⌘",
  projects: "▦",
  factory: "⚙",
  refinery: "◆",
  infrastructure: "☁",
  services: "▤",
  governance: "⬡",
  analytics: "▥",
  recovery: "⟳",
  settings: "⚑"
};

function save() {
  localStorage.setItem(STORE, JSON.stringify(state));
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function addActivity(title, detail) {
  state.activity.unshift({
    title,
    detail,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })
  });
  state.activity = state.activity.slice(0, 12);
  save();
}

function navigate(page) {
  state.page = page;
  save();
  render();
}

function statusClass(status) {
  const value = status.toLowerCase();
  if (["ready", "approved", "complete", "connected"].includes(value)) return "good";
  if (["pending", "waiting", "planned", "development"].includes(value)) return "warning";
  if (["failed", "blocked", "error"].includes(value)) return "danger";
  return "neutral";
}

function badge(status) {
  return `<span class="badge ${statusClass(status)}">${escapeHTML(status)}</span>`;
}

function header(title, subtitle) {
  return `
    <div class="page-heading">
      <div>
        <div class="eyebrow">SHELBY PREDATOR ENTERPRISE / MATRIX CLOUD</div>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
      <div class="heading-actions">
        <span class="system-indicator"><i></i> LOCAL ENVIRONMENT</span>
        <button class="button secondary" data-action="refresh">↻ Refresh</button>
      </div>
    </div>
  `;
}

function statCard(label, value, description, icon) {
  return `
    <div class="stat-card">
      <div class="stat-top">
        <span>${label}</span>
        <span class="stat-icon">${icon}</span>
      </div>
      <div class="stat-value">${value}</div>
      <div class="stat-description">${description}</div>
    </div>
  `;
}

function panel(title, content, action = "") {
  return `
    <section class="panel">
      <div class="panel-heading">
        <h3>${title}</h3>
        ${action}
      </div>
      ${content}
    </section>
  `;
}

function overviewPage() {
  const ready = state.services.filter(s => s.status === "Ready").length;
  const pending = state.approvals.filter(a => a.status === "Pending").length;

  return `
    ${header("Matrix Command Center", "Unified development, infrastructure and enterprise operations.")}

    <div class="hero">
      <div class="hero-content">
        <div class="eyebrow">THE COBRA WAY / 427 PROTOCOL</div>
        <h2>One ecosystem.<br><span>One operating architecture.</span></h2>
        <p>
          Build in StackBlitz. Orchestrate through Matrix Cloud.
          Validate through VENOM. Deploy through authorized infrastructure.
        </p>
        <div class="hero-actions">
          <button class="button primary" data-page="development">Open Development Studio ↗</button>
          <button class="button secondary" data-page="infrastructure">Manage Infrastructure</button>
        </div>
      </div>
      <div class="hero-orbit">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <div class="orbit-core">
          <span>SMC</span>
          <small>MATRIX CLOUD</small>
        </div>
      </div>
    </div>

    <div class="stats-grid">
      ${statCard("REGISTERED PROJECTS", state.projects.length, "Projects in Matrix registry", "▦")}
      ${statCard("INFRASTRUCTURE SERVICES", state.services.length, `${ready} catalog services marked ready`, "☁")}
      ${statCard("PENDING APPROVALS", pending, "Require human authorization", "⬡")}
      ${statCard("PIPELINE STAGES", state.pipeline.length, "Connected production workflow", "⚙")}
    </div>

    <div class="content-grid">
      ${panel("Enterprise architecture", `
        <div class="architecture-stack">
          <div class="architecture-layer stackblitz">
            <b>STACKBLITZ</b><span>Development Studio</span>
          </div>
          <div class="architecture-arrow">↓</div>
          <div class="architecture-layer matrix">
            <b>MATRIX CLOUD</b><span>Control Plane & Orchestration</span>
          </div>
          <div class="architecture-arrow">↓</div>
          <div class="architecture-layer venom">
            <b>VENOM FACTORY + REFINERY</b><span>Build · Test · Validate</span>
          </div>
          <div class="architecture-arrow">↓</div>
          <div class="architecture-layer vcon">
            <b>VCON</b><span>Governance & Human Authorization</span>
          </div>
          <div class="architecture-arrow">↓</div>
          <div class="architecture-layer cloudflare">
            <b>CLOUDFLARE</b><span>Initial Infrastructure Foundation</span>
          </div>
        </div>
      `)}
      ${panel("Recent activity", `
        <div class="activity-list">
          ${state.activity.slice(0, 6).map(item => `
            <div class="activity-item">
              <span class="activity-dot"></span>
              <div><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.detail)}</p></div>
              <small>${escapeHTML(item.time)}</small>
            </div>
          `).join("")}
        </div>
      `)}
    </div>

    ${panel("Production pipeline", pipelineMarkup())}
  `;
}

function pipelineMarkup() {
  return `
    <div class="pipeline">
      ${state.pipeline.map((step, index) => `
        <div class="pipeline-step">
          <div class="pipeline-number">${index + 1}</div>
          <div class="pipeline-copy">
            <b>${escapeHTML(step.name)}</b>
            <small>${escapeHTML(step.detail)}</small>
            ${badge(step.status)}
          </div>
        </div>
      `).join("")}
    </div>
    <div class="panel-footer">
      <span class="muted">Demonstration pipeline. External deployment is not connected.</span>
      <button class="button primary" data-action="run-pipeline">Run demonstration pipeline</button>
    </div>
  `;
}

function developmentPage() {
  return `
    ${header("Development Studio", "StackBlitz-inspired workspace and project creation environment.")}

    <div class="studio-banner">
      <div>
        <div class="eyebrow">MATRIX DEVELOPMENT BRIDGE</div>
        <h2>Your software starts here.</h2>
        <p>Register projects, organize source code and prepare deployments.</p>
      </div>
      <div class="studio-logo">⌘</div>
    </div>

    <div class="content-grid">
      ${panel("Create a project", `
        <form id="project-form" class="form-stack">
          <label>Project name<input name="name" required placeholder="My new application"></label>
          <label>Project type
            <select name="type">
              <option>Web Application</option>
              <option>Enterprise Platform</option>
              <option>API Service</option>
              <option>AI Application</option>
              <option>Blockchain Application</option>
              <option>Internal Tool</option>
            </select>
          </label>
          <label>Target provider
            <select name="provider">
              <option>Cloudflare</option>
              <option>Matrix Cloud</option>
              <option>Multi-provider</option>
              <option>Local Development</option>
            </select>
          </label>
          <button class="button primary" type="submit">＋ Register project</button>
        </form>
      `)}
      ${panel("Development integrations", `
        <div class="integration-card">
          <div class="integration-symbol">S</div>
          <div><b>StackBlitz</b><p>Browser IDE and WebContainers</p>${badge("Planned")}</div>
          <span class="integration-note">SDK integration point</span>
        </div>
        <div class="integration-card">
          <div class="integration-symbol">GH</div>
          <div><b>GitHub</b><p>Repositories and version control</p>${badge("Planned")}</div>
          <span class="integration-note">OAuth required</span>
        </div>
        <div class="integration-card">
          <div class="integration-symbol">GL</div>
          <div><b>GitLab</b><p>Repository and CI/CD workflows</p>${badge("Planned")}</div>
          <span class="integration-note">OAuth required</span>
        </div>
      `)}
    </div>

    ${panel("Development workspace", `
      <div class="editor">
        <div class="editor-bar">
          <span>◉ MATRIX CODE STUDIO</span>
          <span>LOCAL PREVIEW / DEMONSTRATION</span>
        </div>
        <div class="editor-body">
          <aside class="editor-files">
            <b>EXPLORER</b>
            <div>▾ src</div><div class="file-active">　main.js</div>
            <div>　style.css</div><div>▸ public</div><div>　index.html</div>
          </aside>
          <div class="editor-code">
            <div class="code-line"><span>01</span> <em>const</em> matrix = {</div>
            <div class="code-line"><span>02</span>　 name: <strong>"SHELBY MATRIX CLOUD"</strong>,</div>
            <div class="code-line"><span>03</span>　 development: <strong>"STACKBLITZ"</strong>,</div>
            <div class="code-line"><span>04</span>　 infrastructure: <strong>"CLOUDFLARE"</strong>,</div>
            <div class="code-line"><span>05</span>　 governance: <strong>"VCON"</strong>,</div>
            <div class="code-line"><span>06</span>　 production: <strong>"VENOM FACTORY"</strong></div>
            <div class="code-line"><span>07</span> };</div>
            <div class="code-line"><span>08</span> </div>
            <div class="code-line"><span>09</span> <em>export default</em> matrix;</div>
          </div>
        </div>
        <div class="editor-footer"><span>● Prototype preview</span><span>JavaScript · UTF-8</span></div>
      </div>
      <p class="muted small">This is a local interface prototype, not an embedded StackBlitz IDE. The real IDE can be embedded after SDK integration and configuration.</p>
    `)}
  `;
}

function projectsPage() {
  return `
    ${header("Project Registry", "Central record for applications, ownership, environments and deployment targets.")}
    <div class="toolbar">
      <div class="search-box">⌕ <input id="project-search" placeholder="Search projects..." /></div>
      <button class="button primary" data-page="development">＋ New project</button>
    </div>
    <div class="project-grid" id="project-grid">
      ${state.projects.map(projectCard).join("")}
    </div>
  `;
}

function projectCard(project) {
  return `
    <article class="project-card" data-search="${escapeHTML((project.name + " " + project.type).toLowerCase())}">
      <div class="project-card-top"><span class="project-icon">▦</span>${badge(project.status)}</div>
      <h3>${escapeHTML(project.name)}</h3>
      <p>${escapeHTML(project.type)}</p>
      <div class="project-meta"><span>Provider</span><b>${escapeHTML(project.provider)}</b></div>
      <div class="project-meta"><span>Project ID</span><b>${escapeHTML(project.id)}</b></div>
      <div class="project-meta"><span>Updated</span><b>${escapeHTML(project.updated)}</b></div>
      <button class="button secondary full" data-action="project-details" data-id="${escapeHTML(project.id)}">Open project record</button>
    </article>
  `;
}

function infrastructurePage() {
  return `
    ${header("Infrastructure Control", "Manage the service catalog and prepare infrastructure connections.")}

    <div class="notice">
      <b>Connection status:</b> This prototype uses a local service catalog. No Cloudflare account has been authenticated and no resources have been provisioned.
    </div>

    <div class="stats-grid">
      ${statCard("SERVICE CATALOG", state.services.length, "Defined infrastructure components", "☁")}
      ${statCard("READY SERVICES", state.services.filter(s => s.status === "Ready").length, "Ready in the prototype catalog", "✓")}
      ${statCard("PLANNED CONNECTIONS", state.services.filter(s => s.status === "Planned").length, "Awaiting integration", "↗")}
      ${statCard("PROVIDERS", 2, "Cloudflare and future providers", "⌘")}
    </div>

    <div class="service-grid">
      ${state.services.map(service => `
        <article class="service-card">
          <div class="service-card-top">
            <span class="service-symbol">${service.category === "Compute" ? "◈" : service.category === "Storage" ? "▤" : "⬡"}</span>
            ${badge(service.status)}
          </div>
          <h3>${escapeHTML(service.name)}</h3>
          <p>${escapeHTML(service.description)}</p>
          <div class="service-category">${escapeHTML(service.category)}</div>
          <button class="button secondary full" data-action="service-details" data-id="${escapeHTML(service.id)}">View integration details</button>
        </article>
      `).join("")}
    </div>

    ${panel("Provider independence", `
      <div class="provider-row">
        <div><b>Cloudflare</b><p>Initial infrastructure provider</p></div>
        ${badge("Initial foundation")}
      </div>
      <div class="provider-row">
        <div><b>Independent compute</b><p>Future dedicated or rented compute capacity</p></div>
        ${badge("Planned")}
      </div>
      <div class="provider-row">
        <div><b>Shelby-owned infrastructure</b><p>Future sovereign infrastructure capability</p></div>
        ${badge("Long-term")}
      </div>
    `)}
  `;
}

function factoryPage() {
  return `
    ${header("VENOM Software Factory", "The production engine for Shelby applications and systems.")}

    <div class="stats-grid">
      ${statCard("PRODUCTION STAGES", 6, "Software production workflow", "⚙")}
      ${statCard("REGISTERED PROJECTS", state.projects.length, "Connected project records", "▦")}
      ${statCard("RELEASE AUTHORITY", "VCON", "Independent governance", "⬡")}
      ${statCard("EXECUTION ENGINE", "VTE", "Authorized deployment execution", "↗")}
    </div>

    <div class="module-grid">
      ${[
        ["Architecture Studio","Design application structure","⌘"],
        ["Code Studio","Edit and generate software","{ }"],
        ["Component Factory","Reusable software components","▦"],
        ["API Studio","Create and test API interfaces","⇄"],
        ["Database Studio","Model schemas and data","▤"],
        ["Testing Lab","Run quality checks","✓"],
        ["Build Engine","Package software releases","⚙"],
        ["Deployment Preparation","Prepare approved releases","↗"]
      ].map(([name,detail,icon]) => `
        <article class="module-card">
          <span class="module-icon">${icon}</span>
          <h3>${name}</h3><p>${detail}</p>
          ${badge("Ready")}
        </article>
      `).join("")}
    </div>
    ${panel("Factory execution", `
      <p class="muted">Select a demonstration action to record a build event in the local activity log.</p>
      <button class="button primary" data-action="factory-build">Run sample build</button>
    `)}
  `;
}

function refineryPage() {
  const checks = [
    ["Requirements validation","Requirements and scope recorded"],
    ["Architecture review","Components and dependencies inspected"],
    ["Code quality","Static quality checks"],
    ["Security review","Dependency and configuration checks"],
    ["Functional testing","Application behavior tests"],
    ["Release readiness","Release record and evidence"]
  ];

  return `
    ${header("VENOM Refinery", "Inspect, validate and certify software before release authorization.")}
    <div class="notice"><b>Release policy:</b> A successful prototype validation does not authorize production deployment. VCON approval is a separate step.</div>
    <div class="check-grid">
      ${checks.map(([title,detail],i) => `
        <div class="check-card">
          <span class="check-number">0${i+1}</span>
          <div><b>${title}</b><p>${detail}</p></div>
          ${badge("Ready")}
        </div>
      `).join("")}
    </div>
    <div class="action-bar">
      <div><b>Refinery validation run</b><p>Demonstration checks only; no source code is actually tested yet.</p></div>
      <button class="button primary" data-action="refinery-run">Run sample validation</button>
    </div>
  `;
}

function governancePage() {
  return `
    ${header("VCON Governance", "Independent authority, approval, policy and controlled execution.")}

    <div class="notice"><b>Authority boundary:</b> Agents and automated workflows cannot authorize themselves or bypass human approval for controlled production actions.</div>

    ${panel("Approval queue", `
      <div class="approval-list">
        ${state.approvals.map(item => `
          <div class="approval-item">
            <div><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.detail)} · ${escapeHTML(item.id)}</p></div>
            ${badge(item.status)}
            ${item.status === "Pending" ? `
              <div class="approval-actions">
                <button class="button primary" data-action="approve" data-id="${escapeHTML(item.id)}">Approve</button>
                <button class="button secondary" data-action="reject" data-id="${escapeHTML(item.id)}">Reject</button>
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>
      ${state.approvals.length === 0 ? '<p class="muted">No approval requests.</p>' : ""}
    `)}
    ${panel("VCON authority layers", `
      <div class="authority-grid">
        ${[
          ["Identity","Who or what is requesting an action"],
          ["Intelligence","Context and evidence"],
          ["Orchestration","Controlled workflow planning"],
          ["Execution","Permission-limited execution"],
          ["Security","Policy and access enforcement"],
          ["Human Decision","Approval and override"],
          ["Feedback","Audit and verified learning"]
        ].map(([title,detail]) => `<div class="authority-item"><b>${title}</b><p>${detail}</p></div>`).join("")}
      </div>
    `)}
  `;
}

function analyticsPage() {
  return `
    ${header("Matrix Analytics", "Operational visibility across projects, infrastructure and production workflows.")}
    <div class="stats-grid">
      ${statCard("PROJECTS", state.projects.length, "Registered applications", "▦")}
      ${statCard("SERVICE DEFINITIONS", state.services.length, "Infrastructure catalog", "☁")}
      ${statCard("APPROVALS", state.approvals.filter(a => a.status === "Pending").length, "Awaiting human review", "⬡")}
      ${statCard("ACTIVITY EVENTS", state.activity.length, "Local event history", "▥")}
    </div>
    ${panel("Project distribution", `
      <div class="bar-chart">
        ${["Development","Planning","Production"].map(status => {
          const count = state.projects.filter(p => p.status === status).length;
          const percent = state.projects.length ? count / state.projects.length * 100 : 0;
          return `<div class="bar-row"><span>${status}</span><div class="bar-track"><div class="bar-fill" style="width:${percent}%"></div></div><b>${count}</b></div>`;
        }).join("")}
      </div>
    `)}
    ${panel("Activity stream", `
      ${state.activity.map(item => `<div class="activity-item"><span class="activity-dot"></span><div><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.detail)}</p></div><small>${escapeHTML(item.time)}</small></div>`).join("")}
    `)}
  `;
}

function recoveryPage() {
  return `
    ${header("Matrix Recovery", "Backup planning, recovery readiness and infrastructure continuity.")}
    <div class="notice"><b>Prototype mode:</b> These are recovery controls and plans, not verified backups. Connect storage and recovery services before relying on them.</div>
    <div class="module-grid">
      ${[
        ["Project backups","Versioned source and project records","▤"],
        ["Database recovery","Database snapshots and restoration","◈"],
        ["Deployment rollback","Return to a previous approved release","⟳"],
        ["Provider migration","Move workloads between supported providers","⇄"],
        ["Disaster recovery","Regional and infrastructure continuity","⬡"],
        ["Recovery testing","Scheduled restoration verification","✓"]
      ].map(([title,detail,icon]) => `<article class="module-card"><span class="module-icon">${icon}</span><h3>${title}</h3><p>${detail}</p>${badge("Planned")}</article>`).join("")}
    </div>
    <div class="action-bar">
      <div><b>Recovery readiness</b><p>No external backup provider is connected.</p></div>
      <button class="button secondary" data-action="recovery-check">Run readiness check</button>
    </div>
  `;
}

function settingsPage() {
  return `
    ${header("System Settings", "Matrix Cloud configuration and local prototype controls.")}
    ${panel("Environment", `
      <div class="settings-row"><div><b>Application mode</b><p>Local browser prototype</p></div>${badge("Active")}</div>
      <div class="settings-row"><div><b>Persistence</b><p>Browser localStorage</p></div>${badge("Active")}</div>
      <div class="settings-row"><div><b>Cloudflare authentication</b><p>Not configured</p></div>${badge("Planned")}</div>
      <div class="settings-row"><div><b>StackBlitz SDK</b><p>Not embedded yet</p></div>${badge("Planned")}</div>
      <div class="settings-row"><div><b>Production API</b><p>No backend configured</p></div>${badge("Planned")}</div>
    `)}
    ${panel("Prototype data", `
      <p class="muted">Reset the browser-stored demonstration data to the original sample state.</p>
      <button class="button danger-button" data-action="reset">Reset prototype data</button>
    `)}
  `;
}

const pages = {
  overview: overviewPage,
  development: developmentPage,
  projects: projectsPage,
  factory: factoryPage,
  refinery: refineryPage,
  infrastructure: infrastructurePage,
  services: infrastructurePage,
  governance: governancePage,
  analytics: analyticsPage,
  recovery: recoveryPage,
  settings: settingsPage
};

const navGroups = [
  {
    label: "COMMAND",
    items: [["overview","Overview"],["projects","Project Registry"],["analytics","Analytics"]]
  },
  {
    label: "DEVELOPMENT",
    items: [["development","Development Studio"],["factory","Software Factory"],["refinery","VENOM Refinery"]]
  },
  {
    label: "INFRASTRUCTURE",
    items: [["infrastructure","Infrastructure Control"],["recovery","Recovery Center"]]
  },
  {
    label: "GOVERNANCE",
    items: [["governance","VCON Governance"],["settings","System Settings"]]
  }
];

function render() {
  const page = pages[state.page] || overviewPage;

  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">S</div>
          <div><b>SHELBY</b><span>MATRIX CLOUD</span></div>
        </div>
        <div class="sidebar-status"><i></i> SYSTEM ONLINE <span>LOCAL</span></div>
        <nav>
          ${navGroups.map(group => `
            <div class="nav-group">
              <div class="nav-label">${group.label}</div>
              ${group.items.map(([id,label]) => `
                <button class="nav-item ${state.page === id ? "active" : ""}" data-page="${id}">
                  <span>${icons[id] || "◈"}</span>${label}
                </button>
              `).join("")}
            </div>
          `).join("")}
        </nav>
        <div class="sidebar-bottom">
          <div class="cobra-mark">427</div>
          <b>THE COBRA WAY</b>
          <span>ENTERPRISE CONTROL SYSTEM</span>
        </div>
      </aside>

      <main class="main-area">
        <div class="topbar">
          <div class="breadcrumb">SHELBY PREDATOR <span>/</span> MATRIX CLOUD <span>/</span> ${state.page.toUpperCase()}</div>
          <div class="topbar-right"><span class="top-status"><i></i> Prototype environment</span><span class="avatar">SM</span></div>
        </div>
        <div class="page-content">${page()}</div>
        <footer>THE SHELBY PREDATOR ENTERPRISE <span>·</span> MATRIX CLOUD v1.0 <span>·</span> THE COBRA WAY</footer>
      </main>
    </div>
  `;
}

function runPipeline() {
  const stages = state.pipeline;
  let next = stages.findIndex(s => s.status === "Waiting");

  if (next === -1) {
    stages.forEach(s => s.status = "Ready");
    addActivity("Pipeline demonstration reset", "All stages returned to ready");
    render();
    return;
  }

  if (next === 4) {
    state.approvals.unshift({
      id: `APR-${String(Date.now()).slice(-5)}`,
      title: "Pipeline release authorization",
      detail: "Demonstration application release",
      status: "Pending",
      date: "Today"
    });
    addActivity("VCON approval requested", "Pipeline paused for human authorization");
    navigate("governance");
    return;
  }

  stages[next].status = "Complete";
  addActivity("Pipeline stage completed", stages[next].name);
  save();
  render();
}

app.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    navigate(pageButton.dataset.page);
    return;
  }

  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;

  if (action === "refresh") {
    render();
  }

  if (action === "run-pipeline") {
    runPipeline();
  }

  if (action === "factory-build") {
    addActivity("Factory build completed", "Sample build recorded; no source code compiled");
    render();
  }

  if (action === "refinery-run") {
    addActivity("Refinery validation completed", "Demonstration checks passed; no source code tested");
    alert("Demonstration validation recorded. This does not certify a real software release.");
    render();
  }

  if (action === "approve" || action === "reject") {
    const approval = state.approvals.find(item => item.id === id);
    if (approval) {
      approval.status = action === "approve" ? "Approved" : "Rejected";
      addActivity(`Approval ${approval.status.toLowerCase()}`, approval.title);
      save();
      render();
    }
  }

  if (action === "project-details") {
    const project = state.projects.find(p => p.id === id);
    if (project) {
      alert(
        `PROJECT RECORD\n\nName: ${project.name}\nID: ${project.id}\nType: ${project.type}\nStatus: ${project.status}\nProvider: ${project.provider}`
      );
    }
  }

  if (action === "service-details") {
    const service = state.services.find(s => s.id === id);
    if (service) {
      alert(
        `SERVICE INTEGRATION\n\n${service.name}\nCategory: ${service.category}\nStatus: ${service.status}\n\n${service.description}\n\nReal provider credentials and API integration are not configured.`
      );
    }
  }

  if (action === "recovery-check") {
    addActivity("Recovery readiness checked", "External backup and restoration integrations not configured");
    alert("Recovery check complete. External backup connections are still required.");
    render();
  }

  if (action === "reset") {
    if (confirm("Reset all Matrix Cloud prototype data?")) {
      state = structuredClone(initialState);
      save();
      render();
    }
  }
});

app.addEventListener("submit", event => {
  if (event.target.id !== "project-form") return;

  event.preventDefault();
  const data = new FormData(event.target);
  const name = String(data.get("name") || "").trim();
  if (!name) return;

  const project = {
    id: `SH-${String(Date.now()).slice(-5)}`,
    name,
    type: data.get("type"),
    provider: data.get("provider"),
    status: "Development",
    updated: "Today"
  };

  state.projects.unshift(project);
  addActivity("Project registered", name);
  navigate("projects");
});

app.addEventListener("input", event => {
  if (event.target.id !== "project-search") return;
  const query = event.target.value.toLowerCase();
  document.querySelectorAll(".project-card").forEach(card => {
    card.hidden = !card.dataset.search.includes(query);
  });
});

render();
