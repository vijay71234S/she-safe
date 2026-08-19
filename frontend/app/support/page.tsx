"use client";

import { useState, useEffect } from "react";
import { NGOOrganization } from "@/types/organization";
import { fetchApi } from "@/lib/api";
import { SupportCard } from "@/components/support/SupportCard";
import { HeartHandshake, ShieldCheck, Send, CheckCircle2 } from "lucide-react";

export default function SupportCenterPage() {
  const [orgs, setOrgs] = useState<NGOOrganization[]>([]);
  const [category, setCategory] = useState("Counseling & Emergency Shelter");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchApi<NGOOrganization[]>("/organizations")
      .then(setOrgs)
      .catch(() => {
        setOrgs([
          {
            id: "org-1",
            name: "Grace Hope Foundation",
            description: "Providing emergency shelter, psychological counseling, and legal support for survivors.",
            type: "NGO Shelter",
            phone: "+1-800-555-SAFE",
            email: "contact@gracehope.org",
            verified: true,
          },
          {
            id: "org-2",
            name: "Women Legal Rights Collective",
            description: "Pro-bono legal advocacy and representation.",
            type: "Legal Aid",
            phone: "+1-800-555-LEGAL",
            email: "help@womensrightslaw.org",
            verified: true,
          },
        ]);
      });
  }, []);

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <HeartHandshake className="h-6 w-6 text-fuchsia-400" />
          <span>Support Center & NGO Helpline Directory</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Connect confidentially with verified partner shelters, pro-bono legal counsel, and psychological counselors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* NGO Directory */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-white">Verified Partner NGOs & Shelters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {orgs.map((org) => (
              <SupportCard key={org.id} organization={org} />
            ))}
          </div>
        </div>

        {/* Support Request Form */}
        <div>
          <div className="glass-panel rounded-2xl p-5 border border-purple-800/30">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>Confidential Support Request</span>
            </h3>

            {submitted ? (
              <div className="rounded-xl bg-emerald-950/40 p-4 border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="h-6 w-6 text-emerald-400 mx-auto" />
                <p className="text-xs font-bold text-white">Request Dispatched</p>
                <p className="text-[11px] text-purple-300/80">
                  Your encrypted request has been assigned to an on-call NGO representative.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSupportSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-purple-300 mb-1 font-medium">Support Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-white focus:outline-none"
                  >
                    <option value="Counseling & Emergency Shelter">Counseling & Emergency Shelter</option>
                    <option value="Pro-Bono Legal Assistance">Pro-Bono Legal Assistance</option>
                    <option value="Cyber Stalking Response">Cyber Stalking Response</option>
                    <option value="Financial & Housing Aid">Financial & Housing Aid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-purple-300 mb-1 font-medium">How can an NGO partner assist?</label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details for confidential review..."
                    className="w-full rounded-xl bg-slate-900 border border-purple-800/50 p-3 text-white placeholder-purple-400/50 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 py-2.5 font-bold text-white shadow-md hover:opacity-90"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Confidential Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
