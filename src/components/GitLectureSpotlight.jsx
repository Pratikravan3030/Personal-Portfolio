import React from 'react';
import { GitBranch, GitCommitHorizontal, GitMerge, Presentation } from 'lucide-react';

export default function GitLectureSpotlight() {
  return (
    <section id="lecture" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal bg-dot-pattern">
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-brand-accent/6 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 04. SPOTLIGHT.git
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Expert Lecture: <span className="text-brand-accent">Git &amp; GitHub</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        {/* Featured Spotlight Card */}
        <div className="p-6 sm:p-10 rounded-xl card-surface border-brand-accent/30 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-left">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-accent/35 bg-brand-accent/10 text-brand-accent font-mono text-xs font-semibold">
              <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Invited Student Session · DYPCET</span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white font-mono tracking-tight leading-snug">
              Sharing Version Control Fundamentals with SY Engineering Students
            </h3>

            <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
              I delivered an expert lecture on <span className="text-white font-semibold">Git &amp; GitHub</span> to second-year (SY) engineering students at <span className="text-white font-semibold">D.Y. Patil College of Engineering and Technology (DYPCET)</span>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-brand-border bg-brand-bg text-gray-200">
                <GitBranch className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                <span>Audience: Second-Year (SY) Engineering</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-brand-border bg-brand-bg text-gray-200">
                <GitMerge className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                <span>Institution: DYPCET</span>
              </span>
            </div>
          </div>

          {/* Right: Stylized Git Commit Graph Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-brand-border bg-brand-bg/95 p-5 shadow-inner">
              <div className="flex items-center justify-between gap-2 border-b border-brand-border/80 pb-3 mb-4 font-mono text-[11px] sm:text-xs text-gray-300">
                <span className="flex items-center gap-1.5 min-w-0 truncate">
                  <GitCommitHorizontal className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                  <span className="truncate">git log --graph --oneline</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-[11px] whitespace-nowrap shrink-0">
                  HEAD -&gt; main
                </span>
              </div>

              <svg
                viewBox="0 0 380 210"
                className="w-full h-auto font-mono"
                role="img"
                aria-label="Stylized Git commit graph showing main branch and a merged session branch for the DYPCET Git and GitHub expert lecture"
              >
                {/* Main branch vertical line */}
                <line x1="48" y1="24" x2="48" y2="186" stroke="#1a263f" strokeWidth="3" />
                <line x1="48" y1="24" x2="48" y2="186" stroke="#00f3ff" strokeWidth="2" strokeOpacity="0.65" />

                {/* Feature branch curve */}
                <path
                  d="M 48 148 C 48 124, 112 128, 112 104 L 112 82 C 112 60, 48 64, 48 42"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeOpacity="0.8"
                />

                {/* Commit Nodes */}
                {/* Node 4 (top / HEAD) */}
                <circle cx="48" cy="36" r="14" fill="none" stroke="#00f3ff" strokeWidth="1.5" className="commit-node-ring" />
                <circle cx="48" cy="36" r="7" fill="#05070c" stroke="#00f3ff" strokeWidth="2.5" />

                {/* Node 3 (branch) */}
                <circle cx="112" cy="94" r="6.5" fill="#05070c" stroke="#38bdf8" strokeWidth="2.5" />

                {/* Node 2 */}
                <circle cx="48" cy="148" r="6.5" fill="#05070c" stroke="#00f3ff" strokeWidth="2" />

                {/* Node 1 (init) */}
                <circle cx="48" cy="184" r="5.5" fill="#05070c" stroke="#475569" strokeWidth="2" />

                {/* Commit Labels */}
                <g>
                  <rect x="74" y="21" width="290" height="30" rx="5" fill="#0c111e" stroke="#00f3ff" strokeOpacity="0.45" />
                  <text x="86" y="40" fill="#00f3ff" fontSize="11" fontWeight="700">
                    merge:
                  </text>
                  <text x="136" y="40" fill="#f8fafc" fontSize="11">
                    expert-lecture/git-github
                  </text>
                </g>

                <g>
                  <rect x="134" y="79" width="230" height="30" rx="5" fill="#0c111e" stroke="#1a263f" />
                  <text x="146" y="98" fill="#cbd5e1" fontSize="11">
                    DYPCET · SY Engineering
                  </text>
                </g>

                <g>
                  <rect x="74" y="133" width="246" height="30" rx="5" fill="#0c111e" stroke="#1a263f" />
                  <text x="86" y="152" fill="#cbd5e1" fontSize="11">
                    session: Git &amp; GitHub
                  </text>
                </g>

                <text x="74" y="188" fill="#94a3b8" fontSize="10.5">
                  init: version control foundations
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
