import React, { useState, useEffect } from "react";
import {
  Download,
  Mail,
  Copy,
  Check,
  ExternalLink,
  Cpu,
  Layers,
  Activity,
  ChevronRight,
  Globe,
  Terminal,
  Sparkles,
  X,
} from "lucide-react";
import {
  OPERATOR_PROFILE,
  SKILL_DOMAINS,
  PROJECTS,
} from "./data/portfolioData";
import HudNavbar from "./components/HudNavbar";
import CommandTerminal from "./components/CommandTerminal";
import LanguageTelemetry from "./components/LanguageTelemetry";

function GithubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedDomain, setSelectedDomain] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Keyboard shortcuts: Ctrl+K / Cmd+K to toggle terminal, Esc to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(OPERATOR_PROFILE.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesDomain =
      selectedDomain === "all" || project.domain === selectedDomain;
    const matchesLanguage =
      !selectedLanguage ||
      (project.languages &&
        Object.prototype.hasOwnProperty.call(project.languages, selectedLanguage));
    return matchesDomain && matchesLanguage;
  });

  return (
    <div
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#06080d] bg-cyber-grid text-slate-100"
    >
      {/* Interactive Cursor-Tracking Neon Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(34, 211, 238, 0.08), transparent 70%)`,
        }}
      />

      {/* Ambient Top Neon Glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -z-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />

      {/* Top Sticky Telemetry Navbar */}
      <HudNavbar
        onOpenTerminal={() => setTerminalOpen(true)}
        handle={OPERATOR_PROFILE.handle}
      />

      {/* Main HUD Container */}
      <main className="relative z-10 mx-auto max-w-6xl space-y-24 px-4 py-12 sm:px-6 lg:py-16">
        {/* ================= HERO COMMAND CENTER ================= */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Identity Module */}
          <div className="hud-chamfer relative border border-cyan-500/30 bg-[#0b0f19]/90 p-7 shadow-[0_0_40px_rgba(6,182,212,0.08)] backdrop-blur-md sm:p-10 lg:col-span-8">
            <span className="absolute top-3 left-3 h-2 w-2 border-t-2 border-l-2 border-cyan-400" />
            <span className="absolute top-3 right-3 h-2 w-2 border-t-2 border-r-2 border-cyan-400" />
            <span className="absolute bottom-3 left-3 h-2 w-2 border-b-2 border-l-2 border-cyan-400" />
            <span className="absolute bottom-3 right-3 h-2 w-2 border-b-2 border-r-2 border-cyan-400" />

            <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-1 text-cyan-300">
                ID // {OPERATOR_PROFILE.handle.toUpperCase()}
              </span>
              <span className="flex items-center gap-1.5 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                {OPERATOR_PROFILE.status}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              {OPERATOR_PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-cyan-400 sm:text-base">
              &gt; {OPERATOR_PROFILE.role}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {OPERATOR_PROFILE.bio}
            </p>

            {/* Primary Action Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={OPERATOR_PROFILE.resumeUrl}
                download="Muhammad_Huzaifa_Hameed_Resume.pdf"
                className="hud-chamfer-sm group flex items-center gap-2.5 bg-cyan-400 px-5 py-3 font-mono text-xs font-bold tracking-wider text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_35px_rgba(34,211,238,0.65)]"
              >
                <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                <span>DOWNLOAD_CV.PDF</span>
              </a>

              <a
                href="#projects"
                className="hud-chamfer-sm flex items-center gap-2 border border-cyan-400/50 bg-cyan-500/10 px-5 py-3 font-mono text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white"
              >
                <Layers className="h-4 w-4 text-cyan-400" />
                <span>INSPECT_DEPLOYMENTS</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="hud-chamfer-sm flex items-center gap-2 border border-slate-700 bg-slate-900/80 px-4 py-3 font-mono text-xs text-slate-300 transition-all hover:border-indigo-400 hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">EMAIL_COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-indigo-400" />
                    <span>COPY_EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Telemetry Side-Panel */}
          <div className="hud-chamfer flex flex-col justify-between border border-indigo-500/30 bg-[#0b0f19]/90 p-6 backdrop-blur-md lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-xs">
                <span className="flex items-center gap-2 text-indigo-400">
                  <Activity className="h-4 w-4" />
                  SYSTEM_TELEMETRY
                </span>
                <span className="text-slate-500">v2.6</span>
              </div>

              <div className="mt-5 space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-2.5">
                  <span className="text-slate-400">ACTIVE_MODULES</span>
                  <span className="font-bold text-cyan-300">
                    0{PROJECTS.length} DEPLOYED
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-2.5">
                  <span className="text-slate-400">STORE_EXTENSIONS</span>
                  <span className="font-bold text-emerald-400">
                    CHROME + FIREFOX
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-2.5">
                  <span className="text-slate-400">PRIMARY_STACK</span>
                  <span className="text-slate-200">REACT / C++ / SQL</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">COORDINATES</span>
                  <span className="text-indigo-300">
                    {OPERATOR_PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Uplinks */}
            <div className="mt-6 border-t border-slate-800 pt-4">
              <div className="mb-2.5 font-mono text-[10px] tracking-widest text-slate-500">
                DIRECT_UPLINKS
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                <a
                  href={OPERATOR_PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 border border-slate-800 bg-slate-900/70 py-2 text-slate-300 transition-all hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GIT</span>
                </a>
                <a
                  href={OPERATOR_PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 border border-slate-800 bg-slate-900/70 py-2 text-slate-300 transition-all hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>IN</span>
                </a>
                <a
                  href={`mailto:${OPERATOR_PROFILE.contact.email}`}
                  className="flex items-center justify-center gap-1.5 border border-slate-800 bg-slate-900/70 py-2 text-slate-300 transition-all hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>MAIL</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 01 // INTERACTIVE SKILL & LANGUAGE MATRIX ================= */}
        <section id="skills" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 border-b border-cyan-500/20 pb-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs text-cyan-400">
                01 // CAPABILITY_MATRIX
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Technical Domains & Language Telemetry
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400">
              [CLICK A DOMAIN OR LANGUAGE BAR TO FILTER DEPLOYMENTS]
            </p>
          </div>

          {/* Weighted Language Proficiency Progress Bars */}
          <LanguageTelemetry
            projects={PROJECTS}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={setSelectedLanguage}
          />

          {/* Domain Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_DOMAINS.map((domain) => {
              const isSelected = selectedDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() =>
                    setSelectedDomain(isSelected ? "all" : domain.id)
                  }
                  className={`hud-chamfer-sm group text-left transition-all cursor-pointer border p-5 ${
                    isSelected
                      ? "border-cyan-400 bg-cyan-500/15 shadow-[0_0_25px_rgba(34,211,238,0.2)]"
                      : "border-slate-800 bg-[#0b0f19]/80 hover:border-cyan-500/50 hover:bg-[#0e1422]"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span
                      className={
                        isSelected ? "text-cyan-300" : "text-indigo-400"
                      }
                    >
                      {domain.code}
                    </span>
                    <Cpu
                      className={`h-4 w-4 transition-colors ${
                        isSelected
                          ? "text-cyan-300"
                          : "text-slate-600 group-hover:text-cyan-400"
                      }`}
                    />
                  </div>

                  <h3 className="mt-3 text-base font-bold text-white">
                    {domain.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {domain.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-0.5 font-mono text-[10px] border ${
                          isSelected
                            ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                            : "border-slate-800 bg-slate-900/90 text-slate-300"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================= 02 // ACTIVE DEPLOYMENTS ================= */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 border-b border-cyan-500/20 pb-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs text-cyan-400">
                02 // ACTIVE_DEPLOYMENTS
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Systems & Builds
              </h2>
            </div>

            {/* Domain & Language Filter Controls */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {selectedLanguage && (
                <button
                  type="button"
                  onClick={() => setSelectedLanguage(null)}
                  className="flex items-center gap-1.5 border border-indigo-400/60 bg-indigo-500/20 px-3 py-1.5 text-indigo-200 transition-all hover:bg-indigo-500/30 cursor-pointer"
                >
                  <span>LANG: {selectedLanguage.toUpperCase()}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {[
                { id: "all", label: "ALL" },
                { id: "web", label: "WEB" },
                { id: "extensions", label: "EXTENSIONS" },
                { id: "systems", label: "SYSTEMS" },
                { id: "backend", label: "BACKEND" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedDomain(tab.id)}
                  className={`px-3 py-1.5 border transition-all cursor-pointer ${
                    selectedDomain === tab.id
                      ? "border-cyan-400 bg-cyan-400/20 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                      : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="hud-chamfer border border-slate-800 bg-[#0b0f19]/80 p-10 text-center font-mono text-xs text-slate-400">
              <p>NO DEPLOYMENTS MATCH THE CURRENT DOMAIN + LANGUAGE FILTER.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDomain("all");
                  setSelectedLanguage(null);
                }}
                className="mt-4 border border-cyan-400/50 bg-cyan-500/10 px-4 py-2 text-cyan-300 hover:bg-cyan-400/20 cursor-pointer"
              >
                RESET_ALL_FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="hud-chamfer group relative flex flex-col justify-between border border-cyan-500/25 bg-[#0b0f19]/90 p-6 transition-all duration-300 hover:border-cyan-400/70 hover:shadow-[0_0_35px_rgba(34,211,238,0.14)] sm:p-7"
                >
                  <div>
                    {/* Top Metadata Header */}
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="border border-indigo-400/40 bg-indigo-500/10 px-2.5 py-0.5 text-indigo-300">
                        {project.id}
                      </span>
                      <span className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                        <Sparkles className="h-3 w-3" />
                        {project.status}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-cyan-300 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-cyan-400/90">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Key Telemetry Bullets */}
                    <ul className="mt-4 space-y-1.5 border-l-2 border-cyan-500/30 pl-3 font-mono text-xs text-slate-400">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Per-Project Language Weight Bar */}
                    {project.languages && (
                      <div className="mt-5 border-t border-slate-800/70 pt-3.5 font-mono text-[10px]">
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-slate-400">
                          <span>MODULE_LANG_RATIO</span>
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(project.languages).map(
                              ([lang, pct]) => (
                                <span key={lang} className="text-slate-300">
                                  {lang}{" "}
                                  <span className="text-cyan-400">{pct}%</span>
                                </span>
                              )
                            )}
                          </div>
                        </div>
                        <div className="flex h-1.5 w-full overflow-hidden bg-slate-950 gap-0.5">
                          {Object.entries(project.languages).map(
                            ([lang, pct], idx) => (
                              <div
                                key={lang}
                                style={{ width: `${pct}%` }}
                                className={
                                  idx === 0
                                    ? "bg-cyan-400"
                                    : idx === 1
                                    ? "bg-indigo-400"
                                    : "bg-emerald-400"
                                }
                              />
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Stack & Action Links */}
                  <div className="mt-6 pt-5 border-t border-slate-800/80">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-cyan-200/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`hud-chamfer-sm inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-semibold transition-all ${
                            link.type === "github"
                              ? "border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400 hover:text-white"
                              : "border border-cyan-400/60 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-400 hover:text-slate-950"
                          }`}
                        >
                          {link.type === "github" ? (
                            <GithubIcon className="h-3.5 w-3.5" />
                          ) : (
                            <Globe className="h-3.5 w-3.5" />
                          )}
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3 opacity-80" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ================= 03 // COMMS ARRAY (CONTACT) ================= */}
        <section id="contact">
          <div className="hud-chamfer relative overflow-hidden border border-cyan-500/35 bg-gradient-to-br from-[#0b101b] via-[#0d1424] to-[#11152c] p-8 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs text-cyan-400">
                  03 // OPEN_COMMS_CHANNEL
                </div>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Ready to Build or Collaborate?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                  Whether you have a software engineering opportunity, a web or
                  browser extension project, or want to discuss systems
                  architecture, transmit a direct message or connect via GitHub
                  and LinkedIn.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs">
                  <a
                    href={`mailto:${OPERATOR_PROFILE.contact.email}`}
                    className="hud-chamfer-sm flex items-center gap-2 bg-cyan-400 px-5 py-3 font-bold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all hover:bg-cyan-300"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{OPERATOR_PROFILE.contact.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="hud-chamfer-sm flex items-center gap-2 border border-cyan-400/40 bg-slate-900/90 px-4 py-3 text-cyan-200 transition-all hover:border-cyan-300 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs lg:col-span-5">
                <a
                  href={OPERATOR_PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-slate-800 bg-slate-950/70 p-4 transition-all hover:border-cyan-400/60 hover:bg-cyan-950/20"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="h-5 w-5 text-cyan-400" />
                    <div>
                      <div className="font-bold text-white">GITHUB</div>
                      <div className="text-slate-400">github.com/mhuzaifa003</div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>

                <a
                  href={OPERATOR_PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-slate-800 bg-slate-950/70 p-4 transition-all hover:border-cyan-400/60 hover:bg-cyan-950/20"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="h-5 w-5 text-indigo-400" />
                    <div>
                      <div className="font-bold text-white">LINKEDIN</div>
                      <div className="text-slate-400">
                        linkedin.com/in/mhuzaifa003
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Telemetry Strip */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#05070b] py-6 font-mono text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <div>
            © {new Date().getFullYear()} {OPERATOR_PROFILE.name.toUpperCase()} // ALL RIGHTS RESERVED
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="flex items-center gap-1.5 text-cyan-400/80 transition-colors hover:text-cyan-300 cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>PRESS [CTRL + K] FOR COMMAND SHELL</span>
          </button>
        </div>
      </footer>

      {/* Interactive Command Terminal Overlay */}
      <CommandTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSelectDomain={setSelectedDomain}
      />
    </div>
  );
}