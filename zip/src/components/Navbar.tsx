import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Globe, Menu, X, User, Linkedin, Phone, Mail, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [region, setRegion] = useState<'India' | 'Global'>('India');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/about' },
    { name: 'India Services', href: '/services/india' },
    { name: 'Global Services', href: '/services/global' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500">
      {/* Top Bar (Consultax Style) */}
      <div className="hidden md:flex bg-primary-dark text-white text-xs py-2 px-6 md:px-12 justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Phone className="w-3.5 h-3.5 text-accent-gold" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="w-3.5 h-3.5 text-accent-gold" />
            <span>contact@kamalbatra.com</span>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-accent-gold" />
            <span>Mon - Fri: 9:00 - 18:00</span>
          </div>
          <a href="https://linkedin.com/company/kba-associates" target="_blank" rel="noopener noreferrer" className="hover:text-accent-gold transition-colors">
            <Linkedin className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        className={cn(
          'w-full transition-all duration-500 px-6 md:px-12 bg-white',
          isScrolled ? 'py-4 shadow-lg' : 'py-6 border-b border-gray-100'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-primary-dark">
              Kamal Batra
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent-gold mt-1">
              & Associates
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-bold text-primary-dark hover:text-accent-gold transition-colors duration-300 uppercase"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="h-6 w-[1px] bg-gray-200" />

            {/* Region Selector */}
            <button
              onClick={() => setRegion(region === 'India' ? 'Global' : 'India')}
              className="flex items-center space-x-2 text-xs font-bold uppercase text-primary-dark hover:text-accent-gold transition-colors"
            >
              <Globe className="w-4 h-4 text-accent-gold" />
              <span>{region}</span>
            </button>

            {/* Client Portal Button */}
            <Link
              to="/vault"
              className="flex items-center space-x-2 bg-accent-gold text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-primary-dark transition-all duration-300 rounded-sm"
            >
              <User className="w-4 h-4" />
              <span>The Vault</span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-primary-dark p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isMobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          className="lg:hidden overflow-hidden bg-white border-t border-gray-100 mt-4"
        >
          <div className="flex flex-col space-y-4 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-bold text-primary-dark uppercase px-4"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 flex flex-col space-y-4 px-4">
              <button
                onClick={() => setRegion(region === 'India' ? 'Global' : 'India')}
                className="flex items-center space-x-2 text-sm font-bold uppercase text-primary-dark"
              >
                <Globe className="w-4 h-4 text-accent-gold" />
                <span>Region: {region}</span>
              </button>
              <Link
                to="/vault"
                className="bg-accent-gold text-white px-6 py-3 text-center font-bold uppercase tracking-widest rounded-sm"
              >
                Client Vault
              </Link>
            </div>
          </div>
        </motion.div>
      </nav>
    </header>
  );
};
