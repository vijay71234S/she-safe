import { CourseItem } from "@/types/empowerment";
import { GraduationCap, Clock, ExternalLink } from "lucide-react";

interface CourseCardProps {
  course: CourseItem;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-950/50 text-indigo-300 border border-indigo-700/40">
            {course.level}
          </span>
          {course.duration && (
            <span className="text-[11px] font-medium text-purple-300/80 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {course.duration}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-white mb-1">{course.title}</h3>
        <p className="text-xs font-semibold text-fuchsia-400 mb-2">By {course.provider}</p>
        <p className="text-xs text-purple-200/80 leading-relaxed line-clamp-3">
          {course.description}
        </p>
      </div>

      <a
        href={course.course_url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-700 to-fuchsia-700 py-2.5 text-xs font-bold text-white hover:opacity-90 transition-opacity shadow-md"
      >
        <span>Enroll Free</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
