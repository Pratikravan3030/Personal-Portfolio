import React from 'react';
import { Calendar, Award, BookOpen, GraduationCap } from 'lucide-react';

const coursework = [
  { name: "Software Architecture", desc: "Design patterns, microservice topologies, event sourcing architectures." },
  { name: "Database Systems", desc: "Relational modeling, indexing strategies, document/NoSQL stores, SQL query tuning." },
  { name: "Prompt Engineering", desc: "LLM contextual designs, structured prompt frameworks, model validation rules." },
  { name: "Mobile App Development", desc: "Client-side cross-platform architectures, state management, offline-first sync." }
];

export default function Education() {
  return (
    <section 
      id="education" 
      className="py-24 border-t border-brand-border/40 relative reveal bg-blend-normal"
    >
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span className="text-brand-accent">&gt;</span> 04. EDUCATION.md
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Education <span className="text-brand-accent">&amp;</span> Coursework
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3"></div>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Degree Timeline Card */}
          <div className="lg:col-span-5 relative border-l-2 border-brand-border pl-6 space-y-6">
            
            {/* Timeline Item */}
            <div className="relative">
              {/* Glowing Timeline Bullet */}
              <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-brand-bg border-2 border-brand-accent flex items-center justify-center shadow-[0_0_8px_rgba(0,243,255,0.6)]">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs text-brand-accent flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Graduation Target: 2027</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-mono tracking-tight">
                  Bachelor of Engineering in Computer Science
                </h3>
                <p className="text-sm text-gray-400 font-sans">
                  D.Y. Patil College Of Engineering and Technology (DYPCET)
                </p>
                <p className="text-xs text-gray-500 font-sans mt-0.5">
                  Affiliated to Shivaji University, Kolhapur
                </p>
                
                {/* GPA Badge */}
                <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded border border-brand-accent/20 bg-brand-accent/5 font-mono text-xs text-brand-accent">
                  <Award className="w-3.5 h-3.5 text-brand-accent" />
                  <span>CGPA: 8.76 / 10.0</span>
                </div>
              </div>
            </div>

            {/* Highlighting school context */}
            <div className="p-4 rounded border border-brand-border bg-brand-card/60 text-xs font-sans text-gray-400 leading-relaxed">
              Academic curriculum centered on software engineering principles, system analysis, algorithms, and practical implementations. Applying classroom theory directly into open-source full-stack side projects.
            </div>

          </div>

          {/* Coursework details grid */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-brand-accent" />
              <span>Coursework Highlights</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coursework.map((course, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded border border-brand-border bg-brand-card hover:border-brand-accent/30 hover:shadow-[0_0_15px_rgba(0,243,255,0.03)] transition-all duration-300 space-y-2"
                >
                  <h4 className="text-sm font-bold text-brand-accent font-mono tracking-tight flex items-center gap-1">
                    <span className="text-gray-600 font-normal">#</span> {course.name}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {course.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
