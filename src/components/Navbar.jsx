import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Lecture', id: 'lecture' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observedIds = ['home', ...navItems.map((item) => item.id), 'achievements'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id === 'achievements' ? 'leadership' : entry.target.id;
            setActiveSection(id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0,
      }
    );

    observedIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        isScrolled
          ? 'bg-brand-bg/90 backdrop-blur-md border-b border-brand-border/90 shadow-lg shadow-black/40'
          : 'bg-brand-bg/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo / Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="font-mono text-sm lg:text-base xl:text-lg font-bold text-brand-accent flex items-center gap-2 tracking-tight shrink-0 py-2"
            aria-label="Pratik Ravan — Back to top"
          >
            <Terminal className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
            <span>
              pratikravan<span className="hidden xl:inline text-gray-400">@portfolio</span>
              <span className="text-gray-400">:~</span>$
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative font-mono px-2 lg:px-3 py-2 rounded-md text-xs lg:text-sm transition-colors duration-200 flex items-center gap-1 whitespace-nowrap ${
                    isActive
                      ? 'text-brand-accent bg-brand-accent/10 border border-brand-accent/30'
                      : 'text-gray-300 hover:text-white hover:bg-brand-border/30 border border-transparent'
                  }`}
                >
                  <span
                    className={`hidden lg:inline transition-opacity duration-200 text-brand-accent font-semibold ${
                      isActive ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                    }`}
                    aria-hidden="true"
                  >
                    &gt;
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0.5 left-2 right-2 lg:left-2.5 lg:right-2.5 h-0.5 bg-brand-accent rounded-full transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button (44px+ tap target) */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-gray-300 hover:text-brand-accent hover:bg-brand-border/30 transition-colors"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed top-20 left-0 w-full bg-brand-bg/98 border-b border-brand-border backdrop-blur-lg py-4"
        >
        <div className="px-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`font-mono min-h-[44px] px-4 py-2.5 rounded-md text-base transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'text-brand-accent bg-brand-accent/10 border border-brand-accent/30 font-semibold'
                    : 'text-gray-300 hover:text-white hover:bg-brand-border/30'
                }`}
              >
                <span aria-hidden="true">{isActive ? '>' : '$'}</span>
                <span>{item.label}</span>
              </a>
            );
          })}

          <div className="pt-4 mt-3 border-t border-brand-border/60 flex justify-center gap-4">
            <a
              href="https://github.com/Pratikravan3030"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-brand-border text-gray-300 hover:text-brand-accent hover:border-brand-accent transition-colors"
            >
              <Github className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/pratik-ravan-ba5a34348"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-brand-border text-gray-300 hover:text-brand-accent hover:border-brand-accent transition-colors"
            >
              <Linkedin className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="mailto:pratikravan0430@gmail.com"
              aria-label="Send email to Pratik Ravan"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-brand-border text-gray-300 hover:text-brand-accent hover:border-brand-accent transition-colors"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
        </div>
      )}
    </header>
  );
}
