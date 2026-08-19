"use client";

import Link from "next/link";
import { Award, Briefcase, GraduationCap, Users, DollarSign, ArrowRight } from "lucide-react";

export default function EmpowermentOverviewPage() {
  const sections = [
    { title: "Jobs & Careers", count: "120+ Listings", desc: "Full-time, remote, and apprenticeship opportunities in tech and leadership.", href: "/empowerment/jobs", icon: Briefcase },
    { title: "Skill Building Courses", count: "45+ Courses", desc: "Digital safety, financial independence, leadership, and technical skills.", href: "/empowerment/courses", icon: GraduationCap },
    { title: "Scholarships & Grants", count: "$250K+ Awarded", desc: "Higher education funding, STEM grants, and second-chance education funds.", href: "/empowerment/scholarships", icon: DollarSign },
    { title: "1-on-1 Mentorship", count: "80+ Mentors", desc: "Connect with verified female tech leads, attorneys, and founders.", href: "/empowerment/mentorship", icon: Users },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Award className="h-6 w-6 text-fuchsia-400" />
          <span>Women Empowerment Hub</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Database-driven directory for female career growth, scholarships, education, and verified mentorship networks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((sec, i) => {
          const Icon = sec.icon;
          return (
            <Link
              key={i}
              href={sec.href}
              className="glass-panel glass-panel-hover rounded-2xl p-6 border border-purple-800/30 space-y-4 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-900/40 border border-purple-700/30 text-fuchsia-400">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-fuchsia-950/60 text-fuchsia-300 border border-fuchsia-700/40">
                  {sec.count}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                  {sec.title}
                </h3>
                <p className="text-xs text-purple-200/80 mt-1 leading-relaxed">
                  {sec.desc}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-fuchsia-400 pt-2">
                <span>Browse Category</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
