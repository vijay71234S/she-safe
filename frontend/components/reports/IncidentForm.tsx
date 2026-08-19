"use client";

import { useState } from "react";
import { ShieldAlert, Upload, Sparkles, CheckCircle2 } from "lucide-react";
import { submitIncidentReport } from "@/services/incidentService";
import { fetchApi } from "@/lib/api";
import { EvidenceUpload } from "./EvidenceUpload";

export function IncidentForm() {
  const [category, setCategory] = useState("harassment");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [isPublic, setIsPublic] = useState(true);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [evidenceUrl, setEvidenceUrl] = useState<string | undefined>(undefined);
  const [aiClassifying, setAiClassifying] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any | null>(null);

  const handleDescriptionChange = async (val: string) => {
    setDescription(val);
    if (val.length > 25 && !aiClassifying) {
      setAiClassifying(true);
      try {
        const res = await fetchApi<{ category: string; severity: string; confidence: number }>("/ai/classify-incident", {
          method: "POST",
          body: JSON.stringify({ description: val }),
        });
        if (res.category && res.category !== "other") {
          setCategory(res.category);
        }
        if (res.severity) {
          setSeverity(res.severity);
        }
        setAiAnalysis(res);
      } catch {
        // Fallback
      } finally {
        setAiClassifying(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return;
    await submitIncidentReport({
      category: category as any,
      description,
      severity: severity as any,
      latitude: 40.7128,
      longitude: -74.0060,
      is_public: isPublic,
      is_anonymous: isAnonymous,
      evidence_url: evidenceUrl,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-2xl p-8 border border-purple-800/40 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-white">Incident Report Submitted</h3>
        <p className="text-xs text-purple-300/80 max-w-md mx-auto">
          Thank you for helping keep the community informed. Your report has been routed to our verification queue and encrypted.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setDescription("");
            setAiAnalysis(null);
          }}
          className="rounded-lg bg-purple-700/50 px-4 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-700"
        >
          Submit Another Report
        </button>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 border border-purple-800/30">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-rose-400" />
            <span>Submit Community Incident Report</span>
          </h3>
          <p className="text-xs text-purple-300/70">
            Reports contribute to community safety score indexing. You can choose to post anonymously.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-purple-300 mb-1">
            Incident Description (AI auto-classifies category as you type)
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => handleDescriptionChange(e.target.value)}
            placeholder="Describe what occurred, location details, or specific safety hazards..."
            className="w-full rounded-xl bg-slate-900 border border-purple-800/50 p-3 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
          />

          {aiAnalysis && (
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-fuchsia-950/40 p-2.5 border border-fuchsia-700/40 text-xs text-fuchsia-300">
              <Sparkles className="h-4 w-4 text-fuchsia-400 flex-shrink-0" />
              <span>
                <strong>AI Classification:</strong> Auto-detected <em>{aiAnalysis.category}</em> category with {Math.round(aiAnalysis.confidence * 100)}% confidence.
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Incident Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            >
              <option value="harassment">Harassment</option>
              <option value="stalking">Stalking / Following</option>
              <option value="unsafe_area">Unsafe Area / Poor Lighting</option>
              <option value="domestic_violence">Domestic Violence</option>
              <option value="cybercrime">Cybercrime / Online Threat</option>
              <option value="workplace">Workplace Incident</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Assessed Severity</label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            >
              <option value="low">Low Severity</option>
              <option value="medium">Medium Severity</option>
              <option value="high">High Severity</option>
              <option value="critical">Critical Emergency</option>
            </select>
          </div>
        </div>

        {/* Evidence Uploader Component */}
        <EvidenceUpload onUploadComplete={(url) => setEvidenceUrl(url)} />

        {/* Privacy Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <label className="flex items-center gap-2 rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/40 text-xs text-purple-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="rounded accent-fuchsia-600"
            />
            <span>Publish on Community Safety Heatmap</span>
          </label>

          <label className="flex items-center gap-2 rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/40 text-xs text-purple-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="rounded accent-fuchsia-600"
            />
            <span>Submit Anonymously (Hide Profile Info)</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-rose-600 via-fuchsia-600 to-purple-600 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/40 hover:opacity-95 transition-opacity"
        >
          Submit Secure Incident Report
        </button>
      </form>
    </div>
  );
}
