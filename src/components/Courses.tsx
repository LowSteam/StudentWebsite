import { profile } from "@/data/profile";
import { StaggerList, StaggerItem } from "@/components/StaggerList";

const gradeStyle: Record<string, string> = {
  "A+": "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800",
  A: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800",
  "A-": "bg-teal-50 text-teal-700 ring-teal-200 dark:bg-teal-900/20 dark:text-teal-400 dark:ring-teal-800",
  "B+": "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:ring-sky-800",
  B: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:ring-sky-800",
};

export default function Courses() {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/10 p-6">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
        Recent Courses
      </h2>
      <StaggerList className="space-y-1">
        {profile.courses.map((course) => (
          <StaggerItem key={course.name}>
            <div className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
              <span className="text-sm text-slate-700 dark:text-slate-300">{course.name}</span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-md ring-1 ${
                  gradeStyle[course.grade] ??
                  "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700"
                }`}
              >
                {course.grade}
              </span>
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
