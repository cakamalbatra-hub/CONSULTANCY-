import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DisclaimerModal } from './components/DisclaimerModal';
import { motion } from 'motion/react';
import { User, ArrowRight } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);
  return null;
};

// Placeholder Pages
const LOCATIONS = [
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    title: 'House No. 3355, Top Floor',
    address: 'Sector 37-D,\nChandigarh – 160036\nIndia',
    query: 'House No. 3355, Sector 37-D, Chandigarh',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 'london',
    name: 'London',
    title: 'London Hub',
    address: 'Financial District,\nLondon\nUnited Kingdom',
    query: 'Financial District, London, UK',
    timezone: 'Europe/London',
  },
  {
    id: 'newyork',
    name: 'New York',
    title: 'New York Hub',
    address: 'Wall Street,\nNew York, NY\nUSA',
    query: 'Wall Street, New York, NY',
    timezone: 'America/New_York',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    title: 'Singapore Hub',
    address: 'Marina Bay Financial Centre,\nSingapore',
    query: 'Marina Bay Financial Centre, Singapore',
    timezone: 'Asia/Singapore',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    title: 'Dubai Hub',
    address: 'Dubai International Financial Centre,\nDubai\nUAE',
    query: 'Dubai International Financial Centre, Dubai',
    timezone: 'Asia/Dubai',
  }
];

const Home = () => {
  const [activeLocation, setActiveLocation] = useState(LOCATIONS[0]);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeString = new Intl.DateTimeFormat('en-US', {
          timeZone: activeLocation.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setCurrentTime(timeString);
      } catch (e) {
        setCurrentTime('');
      }
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [activeLocation]);

  return (
    <main className="relative overflow-hidden">
    {/* Hero Section */}
    <div className="relative pt-40 pb-32 px-6 md:px-12 flex items-center min-h-[80vh]">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1920&h=1080" 
          alt="Consulting" 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary-dark/80 mix-blend-multiply" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 max-w-4xl"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-accent-gold/30 rounded-sm bg-accent-gold/20 backdrop-blur-sm mb-2">
            <div className="w-2 h-2 rounded-full bg-accent-gold" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white">Established 2002</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold text-white leading-tight tracking-tight">
            Global Standards. <br />
            <span className="text-accent-gold">Warm Expertise.</span>
          </h1>
          <p className="text-lg md:text-xl font-body text-white/90 max-w-2xl leading-relaxed font-light">
            Kamal Batra & Associates delivers world-class tax, audit, and corporate advisory services with a personal touch and uncompromising integrity.
          </p>
          
          <div className="pt-8 flex flex-wrap gap-4">
            <Link 
              to="/contact" 
              className="inline-flex justify-center items-center bg-accent-gold text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-dark transition-colors rounded-sm"
            >
              Book Consultation <ArrowRight className="ml-3 w-4 h-4" />
            </Link>
            <Link 
              to="/about" 
              className="inline-flex justify-center items-center bg-white text-primary-dark px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors rounded-sm"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
    
    <div className="px-6 md:px-12 max-w-7xl mx-auto">
      {/* Trust Badges */}
        <div className="pt-16 pb-8 flex flex-wrap justify-center md:justify-start items-center gap-12 opacity-60 grayscale">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-dark rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-widest">ICAI Reg. 020038N</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-dark rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-widest">RBI Empanelled</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-dark rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-widest">CAG Empanelled</span>
          </div>
        </div>

      {/* Testimonials Section */}
      <section id="testimonials" className="mt-32 space-y-12">
        <div className="text-center mb-16">
          <p className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">Client Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-primary-dark">
            Institutional Trust & Validation
          </h2>
          <div className="w-24 h-1 bg-accent-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              quote: "KBA's concurrent audit team caught several critical compliance gaps that our internal systems missed. Their precision is unmatched in the banking sector.",
              author: "Rajesh S.",
              role: "Chief Manager, Public Sector Bank"
            },
            {
              quote: "Their internal audit of our catering and hospitality operations was incredibly thorough. They provided actionable insights that immediately improved our bottom line.",
              author: "Vikram M.",
              role: "General Manager, Hospitality Institute"
            },
            {
              quote: "Managing payroll and TDS for our expanding tech firm was a headache until KBA stepped in. Their transfer pricing expertise is a lifesaver for our cross-border operations.",
              author: "Priya K.",
              role: "Finance Director, IT Solutions"
            },
            {
              quote: "Their statutory audit process is highly disciplined. They understand government protocols perfectly and ensure our educational institute remains fully compliant.",
              author: "Anil D.",
              role: "Director, State Educational Institute"
            },
            {
              quote: "Verifying fixed assets across multiple branches is no small feat. KBA executed the verification flawlessly, providing a crystal-clear report.",
              author: "Neha R.",
              role: "Operations Head, Life Insurance Co."
            }
          ].map((testimonial, idx) => (
            <div key={idx} className="testimonial-card p-10 bg-white ledger-border space-y-6 hover:border-b-4 hover:border-b-accent-gold transition-all duration-300">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <svg key={star} className="w-4 h-4 text-accent-gold fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-base text-gray-600 leading-relaxed italic">"{testimonial.quote}"</p>
              <div className="pt-6 border-t border-gray-100">
                <p className="font-bold text-primary-dark text-lg">{testimonial.author}</p>
                <p className="text-xs uppercase tracking-widest text-accent-gold font-bold mt-1">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Matrix */}
      <div className="mt-32 bg-bg-paper py-24 px-6 md:px-12 -mx-6 md:-mx-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">Domestic & International</p>
            <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-primary-dark">
              Comprehensive Expertise
            </h2>
            <div className="w-24 h-1 bg-accent-gold mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Audit & Assurance", 
                desc: "Statutory audits, internal controls, and risk assessment for global enterprises.",
                icon: "01"
              },
              { 
                title: "Taxation (GST/IT)", 
                desc: "Strategic tax planning, compliance management, and litigation support in India.",
                icon: "02"
              },
              { 
                title: "International Tax", 
                desc: "Cross-border M&A, transfer pricing, and expat taxation for global mobility.",
                icon: "03"
              },
              { 
                title: "FDI & Entry Strategy", 
                desc: "Navigating Indian regulatory landscapes for foreign direct investment.",
                icon: "04"
              },
              { 
                title: "Corporate Advisory", 
                desc: "Business restructuring, valuation, and secretarial compliance.",
                icon: "05"
              },
              { 
                title: "Wealth Management", 
                desc: "Private wealth advisory and family office services for HNWIs.",
                icon: "06"
              }
            ].map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 bg-white ledger-border hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-accent-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-gold transition-colors">
                  <span className="text-xl font-bold text-accent-gold group-hover:text-white transition-colors">
                    {service.icon}
                  </span>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-primary-dark">
                  {service.title}
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-8 flex items-center text-accent-gold font-bold text-sm uppercase tracking-widest group-hover:text-primary-dark transition-colors">
                  Read More <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Global Presence Section */}
      <div className="mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="group relative rounded-sm overflow-hidden shadow-2xl"
        >
          <div className="aspect-[21/9] overflow-hidden bg-primary-dark">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920&h=800" 
              alt="Professional Office" 
              className="w-full h-full object-cover opacity-50 group-hover:opacity-60 scale-105 group-hover:scale-100 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
            <span className="text-accent-gold font-bold tracking-widest uppercase text-sm mb-4">
              Worldwide Reach
            </span>
            <h3 className="text-4xl md:text-6xl font-serif font-extrabold text-white mb-6">Global Standards, Local Expertise</h3>
            <p className="text-lg text-white/90 max-w-2xl leading-relaxed">
              Delivering uncompromising quality and precision across borders. Our network ensures your financial interests are protected wherever you operate.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Find Us Section */}
      <div className="mt-32 mb-20">
        <div className="text-center mb-12">
          <p className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">Locations & Directions</p>
          <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-primary-dark">
            Global Presence
          </h2>
          <div className="w-24 h-1 bg-accent-gold mx-auto mt-6" />
        </div>
        
        {/* Location Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setActiveLocation(loc)}
              className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all rounded-sm ${
                activeLocation.id === loc.id 
                  ? 'bg-accent-gold text-white shadow-lg' 
                  : 'bg-white text-primary-dark ledger-border hover:border-accent-gold hover:text-accent-gold'
              }`}
            >
              {loc.name}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 aspect-video bg-gray-100 rounded-sm relative overflow-hidden shadow-lg">
            <iframe 
              key={activeLocation.id}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeLocation.query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
          
          <div className="bg-primary-dark text-white rounded-sm p-10 flex flex-col justify-center space-y-8 shadow-lg">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-serif font-bold">{activeLocation.title}</h3>
                {currentTime && (
                  <div className="text-right bg-white/10 px-3 py-2 rounded-sm">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-accent-gold mb-1">Local Time</span>
                    <span className="text-sm font-mono">{currentTime}</span>
                  </div>
                )}
              </div>
              <p className="text-base text-white/80 leading-relaxed whitespace-pre-line">
                {activeLocation.address}
              </p>
            </div>
            
            <div className="pt-8 border-t border-white/20">
              <p className="text-xs uppercase tracking-widest font-bold text-accent-gold mb-4">Scan for Directions</p>
              <div className="flex items-center space-x-6">
                <div className="bg-white p-2 rounded-sm">
                  <img 
                    key={activeLocation.id}
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://maps.google.com/maps?q=${encodeURIComponent(activeLocation.query)}`}
                    alt={`Scan for Directions to ${activeLocation.name}`}
                    className="w-20 h-20"
                  />
                </div>
                <p className="text-sm text-white/70">
                  Use your smartphone camera to scan this barcode and navigate directly to our {activeLocation.name} office.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  );
};

const Services = () => <div className="pt-40 pb-20 px-12 text-center h-screen">Expertise Matrix Coming Soon</div>;

import { PuckAssistant } from './components/PuckAssistant';
import { WhatsAppWidget } from './components/WhatsAppWidget';

import { AboutPage } from './pages/About';
import { ContactPage } from './pages/Contact';
import { ServicesIndia } from './pages/ServicesIndia';
import { ServicesGlobal } from './pages/ServicesGlobal';
import { AdminDashboard } from './pages/AdminDashboard';
import { VaultDashboard } from './pages/VaultDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col selection:bg-accent-gold selection:text-bg-cream">
        <DisclaimerModal />
        <Navbar />
        <PuckAssistant />
        <WhatsAppWidget />
        <div className="flex-grow">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/services/india" element={<ServicesIndia />} />
              <Route path="/services/global" element={<ServicesGlobal />} />
              <Route path="/services" element={<ServicesIndia />} />
              <Route path="/vault" element={<VaultDashboard />} />
              <Route path="/global" element={<ServicesGlobal />} />
              <Route path="/insights" element={<Home />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </ErrorBoundary>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
