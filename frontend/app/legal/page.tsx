"use client";

import { useState, useEffect } from "react";
import { LegalResource } from "@/types/empowerment";
import { getLegalResources } from "@/services/empowermentService";
import { ResourceCard } from "@/components/support/ResourceCard";
import { BookOpen, Search, AlertTriangle, ShieldCheck } from "lucide-react";

export default function LegalAwarenessPage() {
  const [resources, setResources] = useState<LegalResource[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    getLegalResources().then(setResources);
  }, []);

  const categories = [
    "All",
    "Workplace Safety",
    "Cyber Safety",
    "Domestic Abuse",
    "Stalking",
    "Harassment",
    "Online Safety",
    "Reporting Procedures",
  ];

  const filtered = selectedCategory === "All"
    ? resources
    : resources.filter((r) => r.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-blue-400" />
          <span>Legal Rights & Statutory Awareness</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Know your rights regarding workplace harassment, digital privacy violations, restraining orders, and legal reporting.
        </p>
      </div>

      {/* Mandatory Legal Disclaimer Banner */}
      <div className="rounded-2xl bg-amber-950/40 p-4 border border-amber-500/40 text-xs text-amber-200/90 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <p>
          <strong className="text-amber-300">Official Disclaimer:</strong> Information provided here is for general awareness and does not replace advice from a qualified legal professional.
        </p>
      </div>

      {/* Category Tabs Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-blue-600 text-white shadow-md"
                : "bg-slate-900/80 text-purple-300 border border-purple-800/40 hover:bg-purple-900/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((res) => (
          <ResourceCard key={res.id} resource={res} />
        ))}
      </div>
    </div>
  );
}
