import React from 'react';
import { Cpu, Database, Award, CheckCircle } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Cpu className="w-6 h-6 text-brand-accent" />,
      title: "System Design",
      desc: "Fascinated by microservices, event-driven architectures, and building resilient distributed systems."
    },
    {
      icon: <Database className="w-6 h-6 text-brand-accent" />,
      title: "Database Systems",
      desc: "Coursework and hands-on learning in structured data modeling, indexing, and optimization (MongoDB & PostgreSQL)."
    },
    {
      icon: <Award className="w-6 h-6 text-brand-accent" />,
      title: "Prompt Engineering",
      desc: "Exploring the boundary of AI tools, building workflow automations, and applying formal prompting frameworks like CLEAR."
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 border-t border-brand-border/40 relative reveal bg-blend-normal"
    >
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span className="text-brand-accent">&gt;</span> 01. ABOUT_ME.md
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Who is <span className="text-brand-accent">Pratik Ravan</span>?
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3"></div>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Bio Text */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <p className="text-lg text-gray-300 leading-relaxed font-sans">
              I am a Computer Science & IT student passionate about bridge-building between academic coursework and robust production systems. Currently pursuing internships, I specialize in full-stack development with a strong emphasis on backend system design.
            </p>
            <p className="text-gray-400 leading-relaxed font-sans">
              My structured coursework covers <span className="text-white font-semibold">Software Architecture</span>, <span className="text-white font-semibold">Database Systems</span>, and <span className="text-white font-semibold">Prompt Engineering</span>. Whether designing microservice events using Kafka or tuning indexes in PostgreSQL, I focus on building systems that don't just work, but scale gracefully.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-gray-300 font-mono text-sm">
                <CheckCircle className="w-4 h-4 text-brand-accent" />
                <span>8.76 CGPA Student</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 font-mono text-sm">
                <CheckCircle className="w-4 h-4 text-brand-accent" />
                <span>Full-Stack Focused</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 font-mono text-sm">
                <CheckCircle className="w-4 h-4 text-brand-accent" />
                <span>Event-Driven Dev</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 font-mono text-sm">
                <CheckCircle className="w-4 h-4 text-brand-accent" />
                <span>Prompt Architect</span>
              </div>
            </div>
          </div>

          {/* Cards Highlights */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {highlights.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 rounded border border-brand-border bg-brand-card flex gap-4 items-start text-left hover:border-brand-accent/50 hover:shadow-[0_0_15px_rgba(0,243,255,0.05)] transition-all duration-300"
              >
                <div className="p-3 rounded bg-brand-bg border border-brand-border">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white font-mono tracking-tight">{item.title}</h3>
                  <p className="text-sm text-gray-400 font-sans leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
