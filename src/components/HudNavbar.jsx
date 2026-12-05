import React, { useState, useEffect } from "react";
import { Terminal, Radio, Command } from "lucide-react";

export default function HudNavbar({ onOpenTerminal, handle }) {
  const [time, setTime] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
      setScrollProgress(Math.round(progress));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-[#06080d]/85 backdrop-blur-md">
      {/* Top Scroll Telemetry Bar */}
      <div className="h-[2px] w-full bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left Identity Badge */}
        <a
          href="#top"
          className="group flex items-center gap-3 font-mono text-xs tracking-wider"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-cyan-400/50 bg-cyan-500/10 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all group-hover:border-cyan-300 group-hover:bg-cyan-400/20">
            <Terminal className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2 font-bold text-slate-100">
              <span>{handle.toUpperCase()}</span>
              <span className="hidden text-cyan-400 sm:inline">// HUD_OS</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
              <Radio className="h-2.5 w-2.5 animate-pulse" />
              <span>SYS.ONLINE</span>
            </div>
          </div>
        </a>

        {/* Center Navigation Nodes */}
        <nav className="hidden items-center gap-6 font-mono text-xs text-slate-400 md:flex">
          <a
            href="#skills"
            className="transition-colors hover:text-cyan-400"
          >
            <span className="text-cyan-500/70">01.</span>MATRIX
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-cyan-400"
          >
            <span className="text-cyan-500/70">02.</span>DEPLOYMENTS
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-cyan-400"
          >
            <span className="text-cyan-500/70">03.</span>COMMS
          </a>
        </nav>

        {/* Right Telemetry & Command Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-400 lg:flex lg:items-center lg:gap-2">
            <span className="text-cyan-400">CLK</span>
            <span>{time || "00:00:00"}</span>
            <span className="text-slate-600">|</span>
            <span className="text-indigo-400">{scrollProgress}%</span>
          </div>

          <button
            onClick={onOpenTerminal}
            className="hud-chamfer-sm flex items-center gap-2 border border-cyan-400/50 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white cursor-pointer"
            title="Open Interactive Command Terminal (Ctrl + K)"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span>CMD_SHELL</span>
            <kbd className="hidden rounded bg-slate-900/90 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline">
              Ctrl+K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}