import React from 'react';
import { Layout, Server, Database, CloudCog } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend & UI',
    icon: Layout,
    skills: [
      'TypeScript',
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Chart.js',
      'Recharts',
    ],
  },
  {
    title: 'Backend & Security',
    icon: Server,
    skills: [
      'Node.js',
      'NestJS',
      'Express.js',
      'REST APIs',
      'JWT & bcrypt',
      'NextAuth.js',
      'PDFKit',
      'Razorpay (Test Mode)',
    ],
  },
  {
    title: 'Databases & ORMs',
    icon: Database,
    skills: ['PostgreSQL (Supabase)', 'Prisma ORM', 'MongoDB', 'Mongoose'],
  },
  {
    title: 'AI, Testing, CI/CD & Cloud',
    icon: CloudCog,
    skills: [
      'Google Gemini API',
      'Git & GitHub',
      'GitHub Actions (CI)',
      'Jest',
      'Vite',
      'Vercel & Render',
      'AWS (Studying Solutions Architect)',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal bg-dot-pattern">
      <div
        className="absolute top-1/3 right-1/4 w-80 h-80 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 02. TECH_STACK.env
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Technical <span className="text-brand-accent">Skills</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="p-6 rounded-lg card-surface flex flex-col text-left"
              >
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-brand-border/70">
                  <div className="p-2 rounded-md bg-brand-bg border border-brand-border">
                    <Icon className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-mono tracking-tight">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono text-xs px-3 py-1.5 rounded-md border border-brand-border bg-brand-bg/90 text-gray-200 hover:border-brand-accent/70 hover:text-brand-accent transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
