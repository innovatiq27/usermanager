"use client";

import { useState } from "react";
import LoginForm from "@/app/ui/login-form";
import Dashboard from "@/app/ui/dashboard";

interface UserState {
  email: string;
  userId: string;
}

export default function Home() {
  const [user, setUser] = useState<UserState | null>(null);

  const handleLogout = () => {
    setUser(null);
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="flex min-h-screen w-full bg-zinc-50 dark:bg-black font-sans">
      {/* Left Panel: Visual Tech Admin Showcase (Hidden on mobile) */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-zinc-950 p-12 text-white lg:flex border-r border-zinc-900">
        {/* Ambient Glow Effects */}
        <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-600/15 blur-[100px] pointer-events-none" />
        
        {/* Custom Dot Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

        {/* Branding Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 shadow-[0_0_20px_rgba(124,58,237,0.3)]">
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            AETHER Portal
          </span>
        </div>

        {/* Mockup Dashboard Panel (Glassmorphic) */}
        <div className="relative z-10 my-auto max-w-lg rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md shadow-2xl">
          {/* Card header */}
          <div className="mb-6 flex items-center justify-between border-b border-white/5 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">System Analytics</p>
              <h3 className="text-lg font-bold text-zinc-100">Performance Monitor</h3>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Feed
            </span>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/5 p-4 border border-white/5 hover:bg-white/8 transition-colors">
              <p className="text-xs text-zinc-400">Total API Accesses</p>
              <p className="mt-1 text-2xl font-bold">142,892</p>
              <span className="text-xs text-emerald-400 font-medium">↑ +14.2% today</span>
            </div>
            <div className="rounded-xl bg-white/5 p-4 border border-white/5 hover:bg-white/8 transition-colors">
              <p className="text-xs text-zinc-400">Global Auth Latency</p>
              <p className="mt-1 text-2xl font-bold">48 ms</p>
              <span className="text-xs text-violet-400 font-medium">Stable</span>
            </div>
          </div>

          {/* Inline SVG Chart */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>Security Threat Levels</span>
              <span className="font-semibold text-zinc-200">Optimal (0.01%)</span>
            </div>
            <div className="h-16 w-full overflow-hidden rounded-lg bg-zinc-950/40 p-2 border border-white/5">
              <svg className="h-full w-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Area under line */}
                <path
                  d="M0 30 L0 15 Q25 20 50 10 T100 12 L100 30 Z"
                  fill="url(#chartGlow)"
                />
                {/* Line */}
                <path
                  d="M0 15 Q25 20 50 10 T100 12"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 flex justify-between text-xs text-zinc-500">
          <p>© 2026 Aether Technologies Inc.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-zinc-300 transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-zinc-300 transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form (Full width on smaller screens) */}
      <div className="flex w-full items-center justify-center bg-white py-12 dark:bg-black lg:w-1/2">
        <LoginForm onLoginSuccess={setUser} />
      </div>
    </div>
  );
}
