"use client";

import React from "react";

interface SessionItem {
  id: string;
  device: string;
  location: string;
  ip: string;
  status: string;
  current?: boolean;
}

interface SecurityLog {
  id: string;
  event: string;
  ip: string;
  date: string;
  status: string;
}

const activeSessions: SessionItem[] = [
  {
    id: "1",
    device: "macOS Desktop • Chrome",
    location: "San Francisco, USA",
    ip: "192.168.1.100",
    status: "Active Now",
    current: true,
  },
  {
    id: "2",
    device: "iPhone 15 Pro • Safari",
    location: "San Francisco, USA",
    ip: "192.168.1.101",
    status: "Active 2h ago",
  },
  {
    id: "3",
    device: "Windows Desktop • Edge",
    location: "New York, USA",
    ip: "192.168.1.102",
    status: "Active 1d ago",
  }
];

const securityLogs: SecurityLog[] = [
  {
    id: "1",
    event: "Successful Login",
    ip: "192.168.1.100",
    date: "2026-06-16 16:34:22",
    status: "Success",
  },
  {
    id: "2",
    event: "Password Change Attempt",
    ip: "192.168.1.100",
    date: "2026-06-16 16:12:05",
    status: "Success",
  },
  {
    id: "3",
    event: "New Device Registered",
    ip: "192.168.1.101",
    date: "2026-06-16 15:45:10",
    status: "Success",
  }
];

interface DashboardProps {
  user: {
    email: string;
    userId: string;
  };
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex flex-col w-full relative">
      {/* Ambient Glows */}
      <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-[600px] w-[600px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                AETHER
              </span>
            </div>

            {/* Profile Info and Logout */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end text-xs">
                <span className="font-semibold text-zinc-200">
                  {user.email}
                </span>
                <span className="text-zinc-500">ID: {user.userId}</span>
              </div>

              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-sm border border-violet-400/30">
                {user.email.charAt(0).toUpperCase()}
              </div>

              <button
                onClick={onLogout}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-all active:scale-98 cursor-pointer"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="relative z-10 flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8 p-6 rounded-2xl border border-violet-500/10 bg-gradient-to-r from-violet-950/20 to-indigo-950/10 backdrop-blur-md">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Access Granted
          </h1>
          <p className="mt-1 text-sm text-zinc-400 max-w-2xl">
            Welcome, <strong className="text-zinc-200">{user.email}</strong>.
            You are currently authenticated client-side.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Sessions Panel (takes 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Sessions */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/50 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-zinc-200">
                  Active Authorized Sessions
                </h2>
                <span className="text-xs text-zinc-500">
                  {activeSessions.length} total
                </span>
              </div>

              <div className="divide-y divide-zinc-900">
                {activeSessions.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-start gap-3">
                      {/* Device Icon */}
                      <div className="mt-0.5 rounded-lg bg-zinc-900 p-2 text-zinc-400">
                        {item.device.includes("iPhone") ? (
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2-2V5a2 2 0 002 2z"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-zinc-200">
                            {item.device}
                          </span>
                          {item.current && (
                            <span className="rounded-full bg-violet-500/10 border border-violet-500/30 px-2 py-0.5 text-[10px] font-semibold text-violet-400">
                              Current Device
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-500">
                          {item.location} • {item.ip}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs ${item.current ? "text-emerald-400 font-medium" : "text-zinc-500"}`}
                      >
                        {item.status}
                      </span>
                      {!item.current && (
                        <button className="rounded-lg border border-zinc-800 bg-zinc-900/20 hover:bg-red-950/20 hover:text-red-400 hover:border-red-900/50 px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer">
                          Revoke
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Audit Log */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/50 p-6 backdrop-blur-md">
              <h2 className="text-lg font-bold text-zinc-200 mb-4">
                Security Audit Log
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-400">
                  <thead className="border-b border-zinc-900 text-xs uppercase text-zinc-500">
                    <tr>
                      <th className="pb-3 font-semibold">Event</th>
                      <th className="pb-3 font-semibold">IP Address</th>
                      <th className="pb-3 font-semibold">Date / Time</th>
                      <th className="pb-3 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                    {securityLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="hover:bg-zinc-900/20 transition-colors"
                      >
                        <td className="py-3.5 font-medium text-zinc-200">
                          {log.event}
                        </td>
                        <td className="py-3.5">{log.ip}</td>
                        <td className="py-3.5 text-zinc-500">{log.date}</td>
                        <td className="py-3.5 text-right">
                          <span className="inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400">
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick Stats Panel (takes 1 col) */}
          <div className="space-y-6">
            {/* System Status Indicators */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/50 p-6 backdrop-blur-md">
              <h2 className="text-lg font-bold text-zinc-200 mb-4">
                Auth Performance
              </h2>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                    <span>Authorized Token Lifespan</span>
                    <span className="font-semibold text-zinc-200">
                      24 Hours Left
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                    <span>Daily API Limit Used</span>
                    <span className="font-semibold text-zinc-200">
                      4,289 / 50,000
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                    <div className="h-full w-[8.5%] rounded-full bg-violet-600" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                    <span>Active Session Density</span>
                    <span className="font-semibold text-zinc-200">
                      Moderate
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                    <div className="h-full w-1/3 rounded-full bg-indigo-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/50 p-6 backdrop-blur-md">
              <h2 className="text-lg font-bold text-zinc-200 mb-3">
                Security Actions
              </h2>
              <p className="text-xs text-zinc-500 mb-4">
                Review key settings or force logout for all device endpoints.
              </p>

              <div className="space-y-2">
                <button className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800/80 px-4 py-3 text-sm font-semibold text-zinc-200 hover:text-white transition-all active:scale-98 cursor-pointer">
                  <span>Change Password</span>
                  <svg
                    className="h-4 w-4 text-zinc-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                <button className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800/80 px-4 py-3 text-sm font-semibold text-zinc-200 hover:text-white transition-all active:scale-98 cursor-pointer">
                  <span>Manage 2FA Settings</span>
                  <span className="rounded-full bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                    Not Configured
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-900 bg-zinc-950 py-6 relative z-10 text-center text-xs text-zinc-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p>
            © 2026 Aether Technologies Inc. All rights reserved. Command Center
            authorized staff only.
          </p>
        </div>
      </footer>
    </div>
  );
}
