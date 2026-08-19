"use client";

import { useState } from "react";
import { AlertTriangle, Radio, ShieldAlert } from "lucide-react";
import { useEmergency } from "@/hooks/useEmergency";
import { useLocation } from "@/hooks/useLocation";

interface SOSButtonProps {
  onTriggered?: () => void;
}

export function SOSButton({ onTriggered }: SOSButtonProps) {
  const { activeEvent, isTriggering, triggerSOS, cancelSOS } = useEmergency();
  const { location } = useLocation();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleActivateClick = () => {
    setShowConfirmModal(true);
  };

  const confirmSOS = async () => {
    setShowConfirmModal(false);
    await triggerSOS(location.latitude, location.longitude);
    if (onTriggered) onTriggered();
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      {activeEvent ? (
        <div className="w-full max-w-md rounded-2xl border-2 border-red-500/60 bg-red-950/40 p-6 backdrop-blur-md shadow-2xl animate-pulse">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-600/30 border border-red-500 text-red-400">
            <Radio className="h-8 w-8 animate-spin" />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-wider text-red-400 mb-2">
            EMERGENCY SOS ACTIVE
          </h2>
          <p className="text-sm text-red-200/90 mb-4">
            Live GPS beacon broadcasting to emergency contacts & designated local emergency services.
          </p>
          <div className="rounded-lg bg-black/40 p-3 text-xs text-purple-200 mb-6 font-mono">
            Lat: {activeEvent.latitude.toFixed(4)}, Lng: {activeEvent.longitude.toFixed(4)}
          </div>
          <button
            onClick={cancelSOS}
            className="w-full rounded-xl bg-slate-900 border border-slate-700 py-3 text-sm font-bold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            I am Safe - Cancel Emergency
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <button
            onClick={handleActivateClick}
            disabled={isTriggering}
            className="group relative flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center rounded-full bg-gradient-to-tr from-red-700 via-red-600 to-rose-500 shadow-[0_0_50px_rgba(239,68,68,0.5)] border-4 border-rose-400/40 transition-transform active:scale-95 sos-button-glow hover:scale-105"
            aria-label="Trigger Emergency SOS"
          >
            <div className="flex flex-col items-center justify-center text-white">
              <AlertTriangle className="h-16 w-16 sm:h-20 sm:w-20 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-3xl sm:text-4xl font-black tracking-widest uppercase">SOS</span>
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-rose-200/90 mt-1">
                Tap for Emergency
              </span>
            </div>
          </button>

          <p className="mt-4 text-xs font-medium text-purple-300/70 max-w-xs text-center">
            Tap button to trigger confirmation prompt and immediately share live GPS coordinates with contacts.
          </p>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl border border-red-500/40 bg-slate-900 p-6 shadow-2xl">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20 text-red-400">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white text-center mb-2">
              Confirm Emergency SOS?
            </h3>
            <p className="text-xs text-purple-300/80 text-center mb-6">
              This will create an active emergency beacon with your live browser location.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 rounded-lg border border-purple-900/50 bg-purple-950/40 py-2.5 text-xs font-semibold text-purple-300 hover:bg-purple-900/40"
              >
                Cancel
              </button>
              <button
                onClick={confirmSOS}
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-xs font-bold text-white hover:bg-red-500 shadow-lg shadow-red-900/50"
              >
                CONFIRM SOS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
