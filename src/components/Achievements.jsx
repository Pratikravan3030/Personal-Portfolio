import React from 'react';
import { Trophy, Award, Cloud, Workflow } from 'lucide-react';

const hackathons = [
  {
    name: 'Nirman 2026',
    status: 'Shortlisted',
    detail: 'National 48-hour hackathon, Amity University Mumbai.',
    highlighted: true,
  },
  {
    name: 'Hackotsav 2026',
    status: 'Shortlisted',
    detail: 'National 24-hour hackathon, D.Y. Patil School of Engineering and Management, Kolhapur.',
    highlighted: true,
  },
  {
    name: 'Smart India Hackathon (SIH) 2025',
    status: 'Participant',
    detail: 'Participated in Smart India Hackathon (SIH) 2025.',
    highlighted: false,
  },
  {
    name: 'Technotsav, DYPCET',
    status: 'Participant',
    detail: 'Participated in multiple hackathons and idea pitching competitions at Technotsav, DYPCET.',
    highlighted: false,
  },
];

const learningTracks = [
  {
    icon: Cloud,
    title: 'AWS Cloud Solutions Architect',
    badge: 'Currently Studying',
    desc: 'Currently studying the AWS Cloud Solutions Architect course to deepen cloud architecture and infrastructure knowledge.',
  },
  {
    icon: Workflow,
    title: 'CI/CD with GitHub Actions',
    badge: 'Applied in Projects',
    desc: 'Building automated test and verification pipelines with GitHub Actions and Jest.',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal bg-dot-pattern">
      <div
        className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-10">
        {/* Section Heading */}
        <div className="text-left">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 06. ACHIEVEMENTS.md
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Hackathons <span className="text-brand-accent">&amp;</span> Cloud Learning
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        {/* Hackathons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {hackathons.map((item) => (
            <article key={item.name} className="p-6 rounded-xl card-surface space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {item.highlighted ? (
                    <Trophy className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
                  ) : (
                    <Award className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
                  )}
                  <h3 className="text-base sm:text-lg font-bold text-white font-mono tracking-tight">
                    {item.name}
                  </h3>
                </div>
                <span
                  className={`font-mono text-[11px] px-2.5 py-1 rounded-full shrink-0 border ${
                    item.highlighted
                      ? 'bg-brand-accent/15 border-brand-accent/40 text-brand-accent font-semibold'
                      : 'bg-brand-bg border-brand-border text-gray-200'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{item.detail}</p>
            </article>
          ))}
        </div>

        {/* Continuous Learning Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {learningTracks.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.title}
                className="p-5 sm:p-6 rounded-xl border border-brand-border bg-brand-card/70 flex items-start gap-4"
              >
                <div className="p-2.5 rounded-md bg-brand-bg border border-brand-border shrink-0">
                  <Icon className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-white font-mono">
                      {track.title}
                    </h3>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand-accent/10 border border-brand-accent/30 text-brand-accent">
                      {track.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{track.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
