"use client";

import { useState, useEffect } from "react";
import { ScholarshipItem } from "@/types/empowerment";
import { getScholarships } from "@/services/empowermentService";
import { ScholarshipCard } from "@/components/empowerment/ScholarshipCard";
import { Award, Search } from "lucide-react";

export default function ScholarshipsPage() {
  const [scholarships, setScholarships] = useState<ScholarshipItem[]>([]);

  useEffect(() => {
    getScholarships().then(setScholarships);
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Award className="h-6 w-6 text-rose-400" />
          <span>Women Educational Grants & Scholarships</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Higher education grants, STEM research funds, and financial assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scholarships.map((s) => (
          <ScholarshipCard key={s.id} scholarship={s} />
        ))}
      </div>
    </div>
  );
}
