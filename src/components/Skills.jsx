import React from 'react';
import { Cpu, Layout, Server, Database, Settings } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="w-5 h-5 text-brand-accent" />,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Backend Engineering",
    icon: <Server className="w-5 h-5 text-brand-accent" />,
    skills: ["Node.js", "REST APIs", "Express.js", "System Design Basics"]
  },
  {
    title: "Databases & Caching",
    icon: <Database className="w-5 h-5 text-brand-accent" />,
    skills: ["MongoDB", "PostgreSQL", "Redis Basics", "SQL Tuning"]
  },
  {
    title: "Tools & DevOps",
    icon: <Settings className="w-5 h-5 text-brand-accent" />,
    skills: ["Git", "Docker", "CI/CD Basics", "Vite", "Linux Shell"]
  }
];

export default function Skills() {
  return (
    <section 
      id="skills" 
      className="py-24 border-t border-brand-border/40 relative reveal bg-dot-pattern bg-blend-normal"
    >
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span className="text-brand-accent">&gt;</span> 02. TECH_STACK.env
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Technical <span className="text-brand-accent">Skills</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <div 
              key={catIdx}
              className="p-6 rounded border border-brand-border bg-brand-card hover:border-brand-accent/30 hover:shadow-[0_0_20px_rgba(0,243,255,0.03)] transition-all duration-300 flex flex-col text-left"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-brand-border/60">
                <div className="p-2 rounded bg-brand-bg border border-brand-border">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white font-mono tracking-tight">{category.title}</h3>
              </div>

              {/* Tag/Pill Grid */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, skillIdx) => (
                  <span 
                    key={skillIdx}
                    className="font-mono text-xs px-3.5 py-2 rounded border border-brand-border bg-brand-bg/80 text-gray-300 cursor-default hover:border-brand-accent hover:text-brand-accent hover:shadow-[0_0_12px_rgba(0,243,255,0.15)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
