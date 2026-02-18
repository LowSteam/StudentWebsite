export const profile = {
  name: "Alex Johnson",
  major: "Computer Science",
  minor: "Mathematics",
  university: "State University",
  year: "Junior (Class of 2027)",
  gpa: "3.8 / 4.0",
  avatar: "", // leave empty to use initials fallback
  bio: "Passionate about building software that makes a difference. I love competitive programming, open-source contributions, and exploring machine learning. Currently looking for Summer 2026 internships.",
  email: "alex.johnson@stateuniversity.edu",
  linkedin: "https://linkedin.com/in/alexjohnson",
  github: "https://github.com/alexjohnson",
  location: "San Francisco Bay Area",
  skills: [
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Machine Learning",
    "Git",
    "Docker",
    "AWS",
  ],
  courses: [
    { name: "Data Structures & Algorithms", grade: "A" },
    { name: "Operating Systems", grade: "A-" },
    { name: "Machine Learning", grade: "A" },
    { name: "Database Systems", grade: "B+" },
    { name: "Computer Networks", grade: "A-" },
  ],
  projects: [
    {
      name: "StudyBuddy",
      description:
        "A peer-to-peer study group platform with real-time chat, whiteboard, and scheduling. Used by 300+ students on campus.",
      tech: ["Next.js", "TypeScript", "Socket.io", "PostgreSQL"],
      link: "https://github.com/alexjohnson/studybuddy",
    },
    {
      name: "CampusEats",
      description:
        "Mobile-friendly web app aggregating campus dining menus with allergy filters and nutritional info.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/alexjohnson/campuseats",
    },
    {
      name: "ML Grade Predictor",
      description:
        "A machine learning model that predicts student performance based on study habits and attendance data.",
      tech: ["Python", "scikit-learn", "Pandas", "Flask"],
      link: "https://github.com/alexjohnson/grade-predictor",
    },
  ],
  experience: [
    {
      role: "Software Engineering Intern",
      company: "TechCorp Inc.",
      period: "May 2025 – Aug 2025",
      description:
        "Built internal tooling that reduced deployment time by 40%. Contributed to React component library.",
    },
    {
      role: "Undergraduate Researcher",
      company: "AI Research Lab, State University",
      period: "Sep 2024 – Present",
      description:
        "Researching NLP techniques for automated essay grading under Prof. Sarah Lee.",
    },
    {
      role: "Teaching Assistant – Intro to CS",
      company: "State University",
      period: "Jan 2025 – Present",
      description:
        "Holding weekly office hours, grading assignments, and mentoring 80+ first-year students.",
    },
  ],
  activities: [
    "ACM Club – Vice President",
    "Hackathon @ HackState 2025 – 1st Place",
    "Volunteer Coding Instructor – Code for Kids",
    "University Orchestra – Violinist",
  ],
};
