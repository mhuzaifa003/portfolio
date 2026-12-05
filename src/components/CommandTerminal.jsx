import React, { useState, useEffect, useRef } from "react";
import { Terminal, X, ChevronRight } from "lucide-react";
import { OPERATOR_PROFILE, PROJECTS, SKILL_DOMAINS } from "../data/portfolioData";

export default function CommandTerminal({ isOpen, onClose, onSelectDomain }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: "HUZAIFA_OS v2.6.0 [INDUSTRIAL_HUD_KERNEL] INITIALIZED.",
    },
    {
      type: "system",
      text: 'Type "help" to view available commands, or press ESC to exit.',
    },
  ]);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  if (!isOpen) return null;

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    const newEntries = [{ type: "user", text: trimmed }];

    if (cmd === "help") {
      newEntries.push({
        type: "output",
        text: [
          "AVAILABLE COMMANDS:",
          "  whoami           - Display operator identity & status",
          "  projects         - List active deployed modules",
          "  skills           - List core technical domains",
          "  contact          - Show communication channels",
          "  cv               - Trigger CV / Resume PDF download",
          "  open studenthub  - Launch CS Dept Student Hub (Vercel)",
          "  open chrome      - Launch Tasjeel Watch on Chrome Store",
          "  open firefox     - Launch Tasjeel Watch on Firefox Add-ons",
          "  open github      - Open GitHub profile (@mhuzaifa003)",
          "  open linkedin    - Open LinkedIn profile",
          "  filter <domain>  - Filter projects (web | extensions | systems | backend | all)",
          "  clear            - Clear terminal buffer",
        ].join("\n"),
      });
    } else if (cmd === "whoami") {
      newEntries.push({
        type: "output",
        text: `${OPERATOR_PROFILE.name} (@${OPERATOR_PROFILE.handle})\nROLE: ${OPERATOR_PROFILE.role}\nSTATUS: ${OPERATOR_PROFILE.status}`,
      });
    } else if (cmd === "projects") {
      const list = PROJECTS.map(
        (p) => `[${p.id}] ${p.title} — (${p.status})`
      ).join("\n");
      newEntries.push({ type: "output", text: list });
    } else if (cmd === "skills") {
      const list = SKILL_DOMAINS.map(
        (d) => `[${d.code}] ${d.label}: ${d.skills.join(", ")}`
      ).join("\n");
      newEntries.push({ type: "output", text: list });
    } else if (cmd === "contact") {
      newEntries.push({
        type: "output",
        text: `EMAIL:    ${OPERATOR_PROFILE.contact.email}\nGITHUB:   ${OPERATOR_PROFILE.contact.github}\nLINKEDIN: ${OPERATOR_PROFILE.contact.linkedin}`,
      });
    } else if (cmd === "cv" || cmd === "resume") {
      newEntries.push({
        type: "success",
        text: `Initiating download: ${OPERATOR_PROFILE.resumeUrl}...`,
      });
      const link = document.createElement("a");
      link.href = OPERATOR_PROFILE.resumeUrl;
      link.download = "Muhammad_Huzaifa_Hameed_Resume.pdf";
      link.click();
    } else if (cmd === "open studenthub") {
      window.open("https://cs-dept-studenthub.vercel.app/", "_blank", "noopener,noreferrer");
      newEntries.push({ type: "success", text: "Routing to cs-dept-studenthub.vercel.app..." });
    } else if (cmd === "open chrome") {
      window.open(
        "https://chromewebstore.google.com/detail/tasjeel-watch/emlefkoknecdifieopknoikpodekmpfh",
        "_blank",
        "noopener,noreferrer"
      );
      newEntries.push({ type: "success", text: "Opening Chrome Web Store listing..." });
    } else if (cmd === "open firefox") {
      window.open(
        "https://addons.mozilla.org/en-US/firefox/addon/tasjeel-watch/",
        "_blank",
        "noopener,noreferrer"
      );
      newEntries.push({ type: "success", text: "Opening Mozilla Firefox Add-ons listing..." });
    } else if (cmd === "open github") {
      window.open(OPERATOR_PROFILE.contact.github, "_blank", "noopener,noreferrer");
      newEntries.push({ type: "success", text: "Opening GitHub..." });
    } else if (cmd === "open linkedin") {
      window.open(OPERATOR_PROFILE.contact.linkedin, "_blank", "noopener,noreferrer");
      newEntries.push({ type: "success", text: "Opening LinkedIn..." });
    } else if (cmd.startsWith("filter ")) {
      const target = cmd.replace("filter ", "").trim();
      const valid = ["all", "web", "extensions", "systems", "backend"];
      if (valid.includes(target)) {
        onSelectDomain(target);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        newEntries.push({
          type: "success",
          text: `Filter set to [${target.toUpperCase()}]. Scrolling to Deployments...`,
        });
      } else {
        newEntries.push({
          type: "error",
          text: `Invalid domain "${target}". Use: all, web, extensions, systems, backend`,
        });
      }
    } else if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    } else {
      newEntries.push({
        type: "error",
        text: `Command not recognized: "${trimmed}". Type "help" for valid commands.`,
      });
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hud-chamfer relative w-full max-w-2xl border border-cyan-400/50 bg-[#080c14] shadow-[0_0_50px_rgba(34,211,238,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-cyan-500/25 bg-cyan-950/30 px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>OPERATOR_SHELL // INTERACTIVE_CLI</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 transition-colors hover:text-cyan-300 cursor-pointer"
            aria-label="Close Terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Output Buffer */}
        <div className="h-72 overflow-y-auto p-5 font-mono text-xs leading-relaxed">
          {history.map((entry, i) => (
            <div key={i} className="mb-2.5 whitespace-pre-wrap">
              {entry.type === "user" && (
                <div className="flex items-center gap-1.5 text-cyan-300">
                  <span className="text-indigo-400">mhuzaifa003@hud:~$</span>
                  <span>{entry.text}</span>
                </div>
              )}
              {entry.type === "system" && (
                <div className="text-slate-400">{entry.text}</div>
              )}
              {entry.type === "output" && (
                <div className="pl-2 text-slate-200 border-l border-cyan-500/30">
                  {entry.text}
                </div>
              )}
              {entry.type === "success" && (
                <div className="text-emerald-400">&gt; {entry.text}</div>
              )}
              {entry.type === "error" && (
                <div className="text-rose-400">&gt; {entry.text}</div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap gap-1.5 border-t border-slate-800/80 bg-slate-950/60 px-5 py-2">
          {["help", "projects", "open studenthub", "open firefox", "cv", "clear"].map(
            (quickCmd) => (
              <button
                key={quickCmd}
                type="button"
                onClick={() => executeCommand(quickCmd)}
                className="border border-cyan-500/25 bg-cyan-500/5 px-2 py-0.5 font-mono text-[10px] text-cyan-300 transition-colors hover:border-cyan-400 hover:bg-cyan-400/15 cursor-pointer"
              >
                {quickCmd}
              </button>
            )
          )}
        </div>

        {/* Input Line */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-cyan-500/30 bg-[#060910] px-5 py-3 font-mono text-xs"
        >
          <ChevronRight className="h-4 w-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter command (e.g., help, projects, open studenthub)..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}