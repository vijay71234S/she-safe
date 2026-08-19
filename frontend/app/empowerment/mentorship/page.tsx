"use client";

import { useState, useEffect } from "react";
import { MentorProfile } from "@/types/empowerment";
import { getMentors } from "@/services/empowermentService";
import { MentorCard } from "@/components/empowerment/MentorCard";
import { Users } from "lucide-react";

export default function MentorshipPage() {
  const [mentors, setMentors] = useState<MentorProfile[]>([]);

  useEffect(() => {
    getMentors().then(setMentors);
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Users className="h-6 w-6 text-fuchsia-400" />
          <span>Verified Women Mentorship Network</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Connect 1-on-1 with verified female industry leaders, attorneys, and founders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mentors.map((m) => (
          <MentorCard key={m.id} mentor={m} />
        ))}
      </div>
    </div>
  );
}
