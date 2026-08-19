"use client";

import { useState } from "react";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { SafetyAssistant } from "@/components/ai/SafetyAssistant";
import { Bot, X } from "lucide-react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  return (
    <html lang="en" className="dark">
      <head>
        <title>SHE-SAFE — AI-Powered Women Safety & Empowerment Platform</title>
        <meta name="description" content="An intelligent platform designed to help women stay safe, informed, connected and empowered." />
      </head>
      <body className="min-h-screen bg-[#0d0614] text-purple-100 flex flex-col antialiased">
        <Navbar onOpenMobileNav={() => setMobileNavOpen(true)} />
        <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

        <div className="flex flex-1 mx-auto w-full max-w-7xl">
          <Sidebar />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
            {children}
          </main>
        </div>

        <Footer />

        {/* Floating AI Safety Assistant Trigger */}
        <div className="fixed bottom-6 right-6 z-40">
          {showAiModal ? (
            <div className="w-[360px] sm:w-[420px] shadow-2xl">
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => setShowAiModal(false)}
                  className="rounded-full bg-slate-900 p-2 text-purple-300 hover:text-white border border-purple-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <SafetyAssistant />
            </div>
          ) : (
            <button
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-rose-500 px-4 py-3 text-xs font-extrabold text-white shadow-[0_0_25px_rgba(217,70,239,0.4)] hover:scale-105 transition-transform"
            >
              <Bot className="h-5 w-5" />
              <span className="hidden sm:inline">AI Safety Assistant</span>
            </button>
          )}
        </div>
      </body>
    </html>
  );
}
