import React from 'react';
import { Mail, Github, Linkedin, Terminal, FileCode } from 'lucide-react';

export default function Contact() {
  return (
    <section 
      id="contact" 
      className="py-24 border-t border-brand-border/40 relative reveal bg-dot-pattern bg-blend-normal"
    >
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 inline-flex items-center gap-1.5 justify-center">
            <span className="text-brand-accent">&gt;</span> 05. CONTACT.conf
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight text-center">
            Get In <span className="text-brand-accent">Touch</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3 mx-auto"></div>
          <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto font-sans leading-relaxed">
            I'm currently seeking Full Stack Developer internships. If you have an opportunity, want to talk systems, or just say hi, feel free to reach out!
          </p>
        </div>

        {/* Code Editor Styled Contact Card */}
        <div className="w-full bg-brand-card border border-brand-border rounded-lg overflow-hidden shadow-2xl glow-border">
          
          {/* Editor Header */}
          <div className="bg-brand-bg/90 border-b border-brand-border/80 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileCode className="w-4 h-4 text-brand-accent" />
              <span className="font-mono text-xs text-gray-400">developer_config.json</span>
            </div>
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-border"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-brand-border"></span>
            </div>
          </div>

          {/* Editor Body */}
          <div className="p-6 font-mono text-xs sm:text-sm text-left overflow-x-auto select-text leading-relaxed">
            <div className="text-gray-500">// Configure connectivity variables</div>
            <div>
              <span className="text-pink-400">{"{"}</span>
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">"name"</span>: <span className="text-yellow-200">"Pratik Ravan"</span>,
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">"role"</span>: <span className="text-yellow-200">"Full Stack Developer"</span>,
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">"internshipAvailability"</span>: <span className="text-yellow-200">"Summer / Fall 2026"</span>,
            </div>
            <div className="pl-4">
              <span className="text-brand-accent">"endpoints"</span>: <span className="text-pink-400">{"{"}</span>
            </div>
            <div className="pl-8">
              <span className="text-brand-accent">"email"</span>: <span className="text-[#00ffd5]">"pratikravan0430@gmail.com"</span>,
            </div>
            <div className="pl-8">
              <span className="text-brand-accent">"github"</span>: <span className="text-[#00ffd5]">"github.com/Pratikravan3030"</span>,
            </div>
            <div className="pl-8">
              <span className="text-brand-accent">"linkedin"</span>: <span className="text-[#00ffd5]">"linkedin.com/in/pratik-ravan-ba5a34348"</span>
            </div>
            <div className="pl-4">
              <span className="text-pink-400">{"}"}</span>
            </div>
            <div>
              <span className="text-pink-400">{"}"}</span>
            </div>
          </div>

          {/* Interaction Bar */}
          <div className="p-4 bg-brand-bg/60 border-t border-brand-border/80 flex flex-wrap justify-center gap-4">
            
            <a 
              href="mailto:pratikravan0430@gmail.com"
              className="px-4 py-2.5 rounded border border-brand-border bg-brand-card hover:border-brand-accent hover:text-brand-accent flex items-center gap-2 font-mono text-xs transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)]"
            >
              <Mail className="w-4 h-4 text-brand-accent" />
              <span>Send Email</span>
            </a>

            <a 
              href="https://github.com/Pratikravan3030"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded border border-brand-border bg-brand-card hover:border-brand-accent hover:text-brand-accent flex items-center gap-2 font-mono text-xs transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)]"
            >
              <Github className="w-4 h-4 text-brand-accent" />
              <span>GitHub</span>
            </a>

            <a 
              href="https://www.linkedin.com/in/pratik-ravan-ba5a34348"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded border border-brand-border bg-brand-card hover:border-brand-accent hover:text-brand-accent flex items-center gap-2 font-mono text-xs transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)]"
            >
              <Linkedin className="w-4 h-4 text-brand-accent" />
              <span>LinkedIn</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
