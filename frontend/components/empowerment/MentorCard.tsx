import { MentorProfile } from "@/types/empowerment";
import { CheckCircle2, User, MessageSquare } from "lucide-react";

interface MentorCardProps {
  mentor: MentorProfile;
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-4">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-700 to-fuchsia-600 text-white font-bold text-lg flex-shrink-0">
          <User className="h-6 w-6" />
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <h3 className="text-sm font-bold text-white">{mentor.name}</h3>
            {mentor.verified && (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            )}
          </div>
          <p className="text-xs font-semibold text-fuchsia-400">{mentor.expertise}</p>
        </div>
      </div>

      <p className="text-xs text-purple-200/80 leading-relaxed">
        {mentor.bio}
      </p>

      <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-purple-900/40 py-2.5 text-xs font-bold text-purple-200 border border-purple-700/40 hover:bg-purple-800 hover:text-white transition-colors">
        <MessageSquare className="h-3.5 w-3.5 text-fuchsia-400" />
        <span>Request 1-on-1 Mentorship</span>
      </button>
    </div>
  );
}
