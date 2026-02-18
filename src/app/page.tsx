import ProfileHeader from "@/components/ProfileHeader";
import Skills from "@/components/Skills";
import Courses from "@/components/Courses";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Activities from "@/components/Activities";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <FadeIn delay={0}>
          <ProfileHeader />
        </FadeIn>
        <FadeIn delay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skills />
          <Courses />
        </FadeIn>
        <FadeIn delay={0.2}>
          <Experience />
        </FadeIn>
        <FadeIn delay={0.3}>
          <Projects />
        </FadeIn>
        <FadeIn delay={0.4}>
          <Activities />
        </FadeIn>
        <FadeIn delay={0.45}>
          <footer className="text-center text-xs text-slate-400 dark:text-slate-500 pb-4">
            Built with Next.js 15 &amp; Tailwind CSS
          </footer>
        </FadeIn>
      </div>
    </main>
  );
}
