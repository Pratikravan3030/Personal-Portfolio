import React from 'react';
import { ShieldCheck, Layers, GitBranch, CheckCircle2 } from 'lucide-react';

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Backend Reliability & Integrity',
    desc: 'Hands-on experience enforcing server-side role access, decimal-safe pricing & GST math, state machines, and concurrent atomic numbering.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Web Engineering',
    desc: 'Building responsive frontends in Next.js, React, and TypeScript backed by NestJS, Express.js, PostgreSQL (Prisma), and MongoDB (Mongoose).',
  },
  {
    icon: GitBranch,
    title: 'CI/CD, Cloud & Mentorship',
    desc: 'Automating checks with Jest and GitHub Actions, studying AWS Cloud Solutions Architect, and mentoring SY students on Git & GitHub at DYPCET.',
  },
];

const quickFacts = [
  '8.76 CGPA · B.E. CSE',
  'Team of 4 Final-Year Lead Build',
  'Git & GitHub Guest Speaker',
  'T&P Deputy Chief Coordinator',
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal">
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-accent/5 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 01. ABOUT_ME.md
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            About <span className="text-brand-accent">Me</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5 text-left">
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
              I am a Computer Science &amp; Engineering student at{' '}
              <span className="text-white font-semibold">D.Y. Patil College of Engineering and Technology (DYPCET)</span>{' '}
              focused on building full-stack software where correctness on the server matches clarity in the UI.
            </p>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              From shipping a full-stack AI quotation and GST invoicing platform with a team of four for an event decoration business, to building DYPCET&apos;s placement coordination portal (<span className="text-white font-medium">TrainTrack</span>) and serving as <span className="text-white font-medium">Deputy Chief Student Coordinator</span> in the Training &amp; Placement Cell, I enjoy taking ownership from database schema to deployment.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickFacts.map((fact) => (
                <div
                  key={fact}
                  className="flex items-center gap-2.5 text-gray-200 font-mono text-xs sm:text-sm px-3 py-2 rounded-md border border-brand-border/80 bg-brand-card/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                  <span>{fact}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 rounded-lg card-surface flex gap-4 items-start text-left"
                >
                  <div className="p-3 rounded-md bg-brand-bg border border-brand-border shrink-0">
                    <Icon className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-white font-mono tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
