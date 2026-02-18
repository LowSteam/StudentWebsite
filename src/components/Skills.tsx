import { profile } from "@/data/profile";
import { StaggerList, StaggerItem } from "@/components/StaggerList";

export default function Skills() {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/10 p-6">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
        Skills
      </h2>
      <StaggerList className="flex flex-wrap gap-2">
        {profile.skills.map((skill) => (
          <StaggerItem key={skill}>
            <span className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium ring-1 ring-slate-200 dark:ring-slate-700 hover:ring-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all cursor-default inline-block">
              {skill}
            </span>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
