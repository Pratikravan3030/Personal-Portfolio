import React from 'react';
import { Calendar, Award, BookOpen } from 'lucide-react';

const coursework = [
  {
    name: 'Software Architecture',
    desc: 'Design patterns, modular backend boundaries, state machines, and resilient system design.',
  },
  {
    name: 'Database Systems',
    desc: 'Relational modeling, indexing strategies, PostgreSQL & MongoDB data modeling, and query optimization.',
  },
  {
    name: 'Prompt Engineering',
    desc: 'Structured LLM prompting frameworks, schema validation, and deterministic fallback patterns.',
  },
  {
    name: 'Mobile App Development',
    desc: 'Cross-platform client architectures, state management, and responsive application design.',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal">
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-brand-accent/5 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 07. EDUCATION.md
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Education <span className="text-brand-accent">&amp;</span> Coursework
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start text-left">
          {/* Degree Timeline Card */}
          <div className="lg:col-span-5 relative border-l-2 border-brand-border pl-6 space-y-6">
            <div className="relative">
              <div
                className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-brand-bg border-2 border-brand-accent shadow-[0_0_8px_rgba(0,243,255,0.6)]"
                aria-hidden="true"
              />

              <div className="space-y-2">
                <div className="font-mono text-xs text-brand-accent flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Graduation Target: 2027</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-mono tracking-tight">
                  Bachelor of Engineering in Computer Science
                </h3>
                <p className="text-sm text-gray-200">
                  D.Y. Patil College Of Engineering and Technology (DYPCET)
                </p>
                <p className="text-xs text-gray-300">
                  Affiliated to Shivaji University, Kolhapur
                </p>

                {/* Preserved CGPA Badge */}
                <div className="inline-flex items-center gap-2 mt-2 px-3.5 py-1.5 rounded-md border border-brand-accent/30 bg-brand-accent/10 font-mono text-xs text-brand-accent font-semibold">
                  <Award className="w-4 h-4 text-brand-accent" aria-hidden="true" />
                  <span>CGPA: 8.76 / 10.0</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-brand-border bg-brand-card/70 text-xs sm:text-sm text-gray-300 leading-relaxed">
              Academic curriculum centered on software engineering principles, algorithms, database systems, and practical full-stack implementations across team and individual projects.
            </div>
          </div>

          {/* Coursework Grid */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-accent" aria-hidden="true" />
              <span>Coursework Highlights</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coursework.map((course) => (
                <div key={course.name} className="p-5 rounded-lg card-surface space-y-2">
                  <h4 className="text-sm font-bold text-brand-accent font-mono tracking-tight flex items-center gap-1.5">
                    <span className="text-gray-400 font-normal" aria-hidden="true">
                      #
                    </span>
                    <span>{course.name}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{course.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
