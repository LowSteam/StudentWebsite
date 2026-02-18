import { Star } from "lucide-react";
import { profile } from "@/data/profile";
import { StaggerList, StaggerItem } from "@/components/StaggerList";

export default function Activities() {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/10 p-6">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
        Activities &amp; Achievements
      </h2>
      <StaggerList className="grid sm:grid-cols-2 gap-2">
        {profile.activities.map((activity) => (
          <StaggerItem key={activity}>
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 ring-1 ring-slate-100 dark:ring-slate-700/50 text-sm text-slate-700 dark:text-slate-300">
              <Star className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" aria-hidden />
              {activity}
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
