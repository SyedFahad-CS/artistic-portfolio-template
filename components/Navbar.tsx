import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onViewChange: (view: 'home' | 'archive') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onViewChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href.startsWith('#')) {
      onViewChange('home');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const navLinks = [
    { name: 'Work', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-cream/90 backdrop-blur-md border-b border-charcoal/5 py-5 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative">
        {/* Logo - Always Static */}
        <button 
          onClick={() => onViewChange('home')} 
          className="text-3xl font-serif font-bold tracking-tighter z-50 relative hover:opacity-80 transition-opacity"
        >
          Omar Bazaz.
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium uppercase tracking-widest hover:text-lavender transition-colors duration-300 relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-charcoal transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          
          <a 
             href="#contact" 
             onClick={(e) => handleNavClick(e, '#contact')}
             className="bg-charcoal text-cream px-7 py-2.5 rounded-full text-xs uppercase font-bold tracking-wider hover:bg-lavender hover:text-charcoal transition-all duration-300 hover:shadow-lg transform hover:-translate-y-[1px]"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden z-50 relative w-12 h-12 flex items-center justify-center rounded-full hover:bg-charcoal/5 transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Fullscreen Menu */}
        <div 
          className={`fixed inset-0 bg-cream z-40 flex flex-col justify-center items-center space-y-10 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-8'
          }`}
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-5xl font-serif italic hover:text-lavender transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
             href="#contact" 
             onClick={(e) => handleNavClick(e, '#contact')}
             className="mt-8 bg-charcoal text-cream px-8 py-4 rounded-full text-sm uppercase font-bold tracking-widest"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </nav>
  );
};