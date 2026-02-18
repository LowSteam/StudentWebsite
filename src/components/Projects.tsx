"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { StaggerList, StaggerItem } from "@/components/StaggerList";

export default function Projects() {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/10 p-6">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
        Projects
      </h2>
      <StaggerList className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.projects.map((project) => (
          <StaggerItem key={project.name}>
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col p-5 rounded-2xl ring-1 ring-slate-100 dark:ring-slate-800 hover:ring-indigo-300 dark:hover:ring-indigo-700 hover:shadow-lg hover:shadow-indigo-100/50 dark:hover:shadow-indigo-900/30 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200 h-full"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">
                  {project.name}
                </h3>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 transition-colors flex-shrink-0 mt-0.5"
                  aria-hidden
                />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex-1 leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-md ring-1 ring-slate-200 dark:ring-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
