import React from 'react';
import { Mail, Github, Linkedin, FileCode } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal bg-dot-pattern">
      <div
        className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 inline-flex items-center gap-1.5 justify-center">
            <span aria-hidden="true">&gt;</span> 08. CONTACT.conf
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Get In <span className="text-brand-accent">Touch</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3 mx-auto" aria-hidden="true" />
          <p className="text-sm sm:text-base text-gray-300 mt-4 max-w-lg mx-auto leading-relaxed">
            Open to software engineering internships and full-stack developer roles. Reach out directly via email, GitHub, or LinkedIn.
          </p>
        </div>

        {/* Code Editor Contact Card */}
        <div className="w-full card-surface rounded-xl overflow-hidden shadow-2xl">
          <div className="bg-brand-bg/95 border-b border-brand-border px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              <span className="font-mono text-xs text-gray-300">developer_config.json</span>
            </div>
            <div className="flex space-x-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-brand-border" />
            </div>
          </div>

          <div className="p-6 font-mono text-xs sm:text-sm text-left overflow-x-auto select-text leading-relaxed">
            <div className="text-gray-400">{'// Direct connectivity endpoints'}</div>
            <div className="text-pink-300">{'{'}</div>
            <div className="pl-4">
              <span className="text-brand-accent">&quot;name&quot;</span>:{' '}
              <span className="text-amber-200">&quot;Pratik Ravan&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">&quot;role&quot;</span>:{' '}
              <span className="text-amber-200">&quot;Full Stack Developer &amp; CS Student&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">&quot;graduationTarget&quot;</span>:{' '}
              <span className="text-amber-200">&quot;2027 (DYPCET)&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">&quot;endpoints&quot;</span>:{' '}
              <span className="text-pink-300">{'{'}</span>
            </div>
            <div className="pl-8">
              <span className="text-brand-accent">&quot;email&quot;</span>:{' '}
              <span className="text-emerald-300">&quot;pratikravan0430@gmail.com&quot;</span>,
            </div>
            <div className="pl-8">
              <span className="text-brand-accent">&quot;github&quot;</span>:{' '}
              <span className="text-emerald-300">&quot;github.com/Pratikravan3030&quot;</span>,
            </div>
            <div className="pl-8">
              <span className="text-brand-accent">&quot;linkedin&quot;</span>:{' '}
              <span className="text-emerald-300">&quot;linkedin.com/in/pratik-ravan-ba5a34348&quot;</span>
            </div>
            <div className="pl-4 text-pink-300">{'}'}</div>
            <div className="text-pink-300">{'}'}</div>
          </div>

          <div className="p-4 sm:p-5 bg-brand-bg/75 border-t border-brand-border flex flex-wrap justify-center gap-3">
            <a
              href="mailto:pratikravan0430@gmail.com"
              className="min-h-[44px] px-5 py-2.5 rounded-md bg-brand-accent hover:bg-brand-accent-dim text-[#05070c] font-mono text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>

            <a
              href="https://github.com/Pratikravan3030"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-md border border-brand-border bg-brand-card hover:border-brand-accent text-gray-200 hover:text-brand-accent font-mono text-xs inline-flex items-center gap-2 transition-colors"
            >
              <Github className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/pratik-ravan-ba5a34348"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-md border border-brand-border bg-brand-card hover:border-brand-accent text-gray-200 hover:text-brand-accent font-mono text-xs inline-flex items-center gap-2 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
