import { Briefcase } from "lucide-react";
import { profile } from "@/data/profile";
import { StaggerList, StaggerItem } from "@/components/StaggerList";

export default function Experience() {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/10 p-6">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-6">
        Experience
      </h2>
      <StaggerList className="relative space-y-6">
        {profile.experience.map((exp, i) => (
          <StaggerItem key={exp.role}>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 ring-1 ring-indigo-200 dark:ring-indigo-800 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden />
                </div>
                {i < profile.experience.length - 1 && (
                  <div className="w-px flex-1 bg-slate-100 dark:bg-slate-800 mt-2" />
                )}
              </div>
              <div className="pb-6 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">{exp.role}</h3>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">{exp.period}</span>
                </div>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">{exp.company}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
