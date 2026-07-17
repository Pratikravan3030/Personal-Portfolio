import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Code, Github, Linkedin, Mail } from 'lucide-react';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Scroll event to add border/bg opacity on scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    // Intersection Observer to highlight active section
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // triggers when section takes up the middle of the viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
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
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-brand-bg/85 backdrop-blur-md border-b border-brand-border/80 shadow-lg shadow-brand-bg/20' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 flex items-center">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="font-mono text-lg font-bold text-brand-accent flex items-center gap-2 group tracking-tight"
            >
              <Terminal className="w-5 h-5 text-brand-accent animate-pulse" />
              <span>pratikravan<span className="text-gray-400">@</span>portfolio:<span className="text-gray-400">~</span>$</span>
              <span className="w-2.5 h-4 bg-brand-accent animate-pulse-slow"></span>
            </a>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`font-mono px-3 py-2 rounded-md text-sm transition-all duration-200 flex items-center gap-1.5 ${
                  activeSection === item.id
                    ? 'text-brand-accent glow-text bg-brand-accent/5 border border-brand-accent/20'
                    : 'text-gray-400 hover:text-white hover:bg-brand-border/20 border border-transparent'
                }`}
              >
                {activeSection === item.id && <span className="text-brand-accent font-semibold">&gt;</span>}
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-brand-accent hover:bg-brand-border/30 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div className={`md:hidden fixed top-20 left-0 w-full bg-brand-bg/95 border-b border-brand-border/80 backdrop-blur-lg transition-all duration-300 ease-in-out ${
        isMobileMenuOpen ? 'max-h-screen opacity-100 py-6' : 'max-h-0 opacity-0 overflow-hidden py-0'
      }`}>
        <div className="px-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`font-mono block px-4 py-3 rounded-md text-base transition-colors flex items-center gap-2 ${
                activeSection === item.id
                  ? 'text-brand-accent bg-brand-accent/5 border border-brand-accent/20 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-brand-border/20'
              }`}
            >
              <span>{activeSection === item.id ? '&gt;' : '$'}</span>
              {item.label}
            </a>
          ))}
          
          <div className="pt-6 border-t border-brand-border/40 flex justify-center space-x-6">
            <a 
              href="https://github.com/Pratikravan3030" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-brand-accent transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/pratik-ravan-ba5a34348" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-brand-accent transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:pratikravan0430@gmail.com" 
              className="text-gray-400 hover:text-brand-accent transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
