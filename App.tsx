import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Hero } from './components/sections/Hero';
import { ProblemSolution } from './components/sections/ProblemSolution';
import { BenefitsProcess } from './components/sections/BenefitsProcess';
import { SocialFAQ } from './components/sections/SocialFAQ';
import { FooterCTA } from './components/sections/FooterCTA';
import { Button } from './components/ui/Button';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Problema', href: '#problem' },
    { label: 'Solução', href: '#solution' },
    { label: 'Como Funciona', href: '#how-it-works' },
    { label: 'Depoimentos', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-brand-500 selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold">A</div>
             <span className="text-xl font-bold text-white tracking-tight">AutoFlow<span className="text-brand-500">.ai</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button size="sm" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
              Fale com a gente
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-4 flex flex-col gap-4 shadow-2xl animate-fade-in-down">
            {navLinks.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-base font-medium text-slate-300 hover:text-white py-2 block"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
             <Button fullWidth onClick={() => {
               setMobileMenuOpen(false);
               document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'});
             }}>
              Fale com a gente
            </Button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <ProblemSolution />
        <BenefitsProcess />
        <SocialFAQ />
        <FooterCTA />
      </main>

    </div>
  );
};

export default App;