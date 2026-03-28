import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white pt-20 pb-10 px-6 md:px-12 border-t-4 border-accent-gold">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex flex-col">
            <span className="text-2xl font-serif font-bold tracking-tighter text-white">
              KAMAL BATRA <span className="text-accent-gold">&</span> ASSOCIATES
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans text-white/60">
              Chartered Accountants
            </span>
          </div>
          <p className="text-sm leading-relaxed text-white/70 font-light max-w-xs">
            Architecting financial legacy through precision auditing, strategic taxation, and global advisory.
          </p>
          <div className="flex space-x-4">
            <a href="https://linkedin.com/company/kba-associates" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center hover:bg-accent-gold hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center hover:bg-accent-gold hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Services */}
        <div className="space-y-6">
          <h4 className="text-sm uppercase tracking-widest font-bold text-white relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-accent-gold">Expertise</h4>
          <ul className="space-y-3 text-sm text-white/70 font-light">
            <li><Link to="/services" className="hover:text-accent-gold transition-colors flex items-center"><span className="text-accent-gold mr-2">▸</span> Audit & Assurance</Link></li>
            <li><Link to="/services" className="hover:text-accent-gold transition-colors flex items-center"><span className="text-accent-gold mr-2">▸</span> Taxation (GST & Income Tax)</Link></li>
            <li><Link to="/services" className="hover:text-accent-gold transition-colors flex items-center"><span className="text-accent-gold mr-2">▸</span> International Tax & FDI</Link></li>
            <li><Link to="/services" className="hover:text-accent-gold transition-colors flex items-center"><span className="text-accent-gold mr-2">▸</span> Corporate Advisory</Link></li>
            <li><Link to="/services" className="hover:text-accent-gold transition-colors flex items-center"><span className="text-accent-gold mr-2">▸</span> M&A Advisory</Link></li>
          </ul>
        </div>

        {/* Global Hubs / Locations */}
        <div className="space-y-6">
          <h4 className="text-sm uppercase tracking-widest font-bold text-white relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-accent-gold">Our Offices</h4>
          <ul className="space-y-3 text-sm text-white/70 font-light">
            <li className="flex items-center"><span className="text-accent-gold mr-2">▸</span> Mohali (Head Office)</li>
            <li className="flex items-center"><span className="text-accent-gold mr-2">▸</span> Chandigarh Branch</li>
            <li className="flex items-center"><span className="text-accent-gold mr-2">▸</span> Panchkula Branch</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-6">
          <h4 className="text-sm uppercase tracking-widest font-bold text-white relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-accent-gold">Connect</h4>
          <ul className="space-y-4 text-sm text-white/70 font-light">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
              <span>House No. 3355, Top Floor, Sector 37-D, Chandigarh</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-accent-gold shrink-0" />
              <span>+91-99152 16636 <br/> 0172-4626653</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-accent-gold shrink-0" />
              <span>cakamalbatra@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ICAI Disclaimer & Legal */}
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 space-y-8">
        <div className="bg-white/5 p-8 rounded-sm border border-white/10">
          <h5 className="text-xs uppercase tracking-widest font-bold text-accent-gold mb-3">ICAI Non-Solicitation Disclaimer</h5>
          <p className="text-xs leading-relaxed text-white/50 font-light italic">
            The information contained in this website is for general information purposes only. The information is provided by Kamal Batra & Associates and while we endeavour to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Any reliance you place on such information is therefore strictly at your own risk.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs uppercase tracking-widest text-white/40 font-bold">
          <div className="flex space-x-8">
            <Link to="/privacy" className="hover:text-accent-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent-gold transition-colors">Terms of Service</Link>
            <Link to="/admin" className="hover:text-accent-gold transition-colors">Admin Login</Link>
          </div>
          <p>© {currentYear} Kamal Batra & Associates. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
