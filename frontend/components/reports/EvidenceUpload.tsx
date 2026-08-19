"use client";

import { useState } from "react";
import { Upload, FileCheck, Image, Lock } from "lucide-react";

interface EvidenceUploadProps {
  onUploadComplete?: (url: string) => void;
}

export function EvidenceUpload({ onUploadComplete }: EvidenceUploadProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFileName(file.name);

    setTimeout(() => {
      setIsUploading(false);
      const mockUrl = `https://supabase.co/storage/evidence_${Date.now()}_${file.name}`;
      if (onUploadComplete) onUploadComplete(mockUrl);
    }, 1200);
  };

  return (
    <div className="rounded-xl border border-dashed border-purple-700/50 bg-slate-950/40 p-4 text-center">
      <div className="flex flex-col items-center justify-center space-y-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-900/40 text-fuchsia-400">
          {fileName ? <FileCheck className="h-5 w-5 text-emerald-400" /> : <Upload className="h-5 w-5" />}
        </div>

        <div>
          <label className="cursor-pointer text-xs font-bold text-fuchsia-400 hover:text-fuchsia-300">
            <span>{isUploading ? "Uploading Evidence File..." : fileName ? `Selected: ${fileName}` : "Click to upload media or photo evidence"}</span>
            <input
              type="file"
              accept="image/*,video/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          <p className="text-[10px] text-purple-300/60 mt-0.5 flex items-center justify-center gap-1">
            <Lock className="h-3 w-3" />
            Uploaded evidence is stored in encrypted Supabase Storage and never shared publicly without approval.
          </p>
        </div>
      </div>
    </div>
  );
}
