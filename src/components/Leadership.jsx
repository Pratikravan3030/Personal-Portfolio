import React from 'react';
import { Briefcase, Users, Calendar } from 'lucide-react';

const roles = [
  {
    period: '3rd Year',
    title: 'Deputy Chief Student Coordinator',
    organization: 'Training and Placement Cell, DYPCET',
    icon: Briefcase,
    responsibilities: [
      'Led placement drives for the Training and Placement Cell.',
      'Handled end-to-end training and placement coordination work.',
    ],
  },
  {
    period: '2nd Year',
    title: 'Training Coordinator',
    organization: 'Training and Placement Cell, DYPCET',
    icon: Users,
    responsibilities: [
      'Coordinated training sessions and managed student attendance.',
      'Acted as a communication bridge between students and the T&P Cell.',
      'Collected student feedback to help improve training programs.',
      'Volunteered in coordinating campus placement drives.',
    ],
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal">
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-brand-accent/5 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 05. LEADERSHIP.log
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Leadership <span className="text-brand-accent">&amp;</span> Experience
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-brand-border pl-6 sm:pl-8 space-y-8 text-left">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div key={role.title} className="relative">
                {/* Timeline Marker */}
                <div
                  className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-brand-bg border-2 border-brand-accent shadow-[0_0_8px_rgba(0,243,255,0.5)]"
                  aria-hidden="true"
                />

                <article className="p-6 rounded-xl card-surface space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="font-mono text-xs text-brand-accent flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{role.period}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white font-mono tracking-tight">
                        {role.title}
                      </h3>
                      <p className="text-sm text-gray-300 font-medium">{role.organization}</p>
                    </div>

                    <div className="p-2.5 rounded-md bg-brand-bg border border-brand-border shrink-0">
                      <Icon className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm text-gray-300">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true">
                          &rsaquo;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
