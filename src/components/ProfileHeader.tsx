import { MapPin, Mail, Github, Linkedin, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

export default function ProfileHeader() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/10 p-8 flex flex-col sm:flex-row items-center sm:items-start gap-8">
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        {profile.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-28 h-28 rounded-2xl object-cover ring-4 ring-indigo-100 dark:ring-indigo-900"
          />
        ) : (
          <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50">
            {initials}
          </div>
        )}
        {/* Online indicator */}
        <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-slate-900 animate-pulse" aria-label="Available for opportunities" />
      </div>

      {/* Info */}
      <div className="flex-1 text-center sm:text-left min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {profile.name}
          </h1>
          <span className="inline-flex items-center gap-1 self-center sm:self-auto text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            Open to internships
          </span>
        </div>

        <p className="mt-1 text-base font-medium text-indigo-600 dark:text-indigo-400 flex items-center justify-center sm:justify-start gap-1.5">
          <GraduationCap className="w-4 h-4" aria-hidden />
          {profile.major}
          {profile.minor && (
            <span className="text-slate-400 dark:text-slate-500 font-normal">
              · Minor in {profile.minor}
            </span>
          )}
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          {profile.university} &mdash; {profile.year}
        </p>

        {/* Contact row */}
        <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5" aria-hidden />
            {profile.location}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden />
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            aria-label="GitHub profile"
          >
            <Github className="w-3.5 h-3.5" aria-hidden />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden />
            LinkedIn
          </a>
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
          {profile.bio}
        </p>
      </div>

      {/* GPA badge */}
      <div className="flex-shrink-0 text-center bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-2xl px-6 py-4 ring-1 ring-indigo-100 dark:ring-indigo-800/50">
        <p className="text-[10px] font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">GPA</p>
        <p className="text-3xl font-bold text-indigo-700 dark:text-indigo-300 mt-0.5">
          {profile.gpa.split(" ")[0]}
        </p>
        <p className="text-[10px] text-indigo-400 dark:text-indigo-500">{profile.gpa.split(" ").slice(1).join(" ")}</p>
      </div>
    </section>
  );
}
