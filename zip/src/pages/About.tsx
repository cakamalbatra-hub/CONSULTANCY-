import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, History, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <main className="pt-40 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-32">
        {/* Hero */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 border border-accent-gold/20 rounded-sm bg-accent-gold/10 backdrop-blur-sm">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent-gold">Established August 2004</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-extrabold text-primary-dark leading-tight">
              A Legacy of <br />
              <span className="text-accent-gold">Trust & Precision.</span>
            </h1>
            <div className="space-y-4 text-lg font-body text-gray-600 leading-relaxed">
              <p>
                Founded in 2004, <strong>Kamal Batra & Associates (KBA)</strong> has established itself as a premier Chartered Accountancy firm in the Chandigarh Tricity region. With our Head Office in Mohali and strategic branches in Chandigarh and Panchkula, we deliver uncompromising financial clarity to a diverse clientele.
              </p>
              <p>
                Our mission is rooted in integrity, diligence, and professional ethics. We serve a broad spectrum of sectors including Banking (PNB, Canara Bank), Government & PSUs (Haryana Tourism, MARKFED), Education (PEC, SLIET), IT (C-DAC), and Corporate entities (Sony India, Dainik Bhaskar).
              </p>
            </div>
            
            {/* Credibility Badges */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-3">
                <Award className="w-6 h-6 text-accent-gold" />
                <div>
                  <div className="text-sm font-bold text-primary-dark">ICAI Registered</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">No. 020038N</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-accent-gold" />
                <div>
                  <div className="text-sm font-bold text-primary-dark">RBI Empanelled</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Code: 004023</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Target className="w-6 h-6 text-accent-gold" />
                <div>
                  <div className="text-sm font-bold text-primary-dark">CAG Empanelled</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Code: NR-1752</div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[4/5] bg-primary-dark/5 rounded-sm shadow-xl overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-primary-dark/10 mix-blend-multiply z-10" />
            <img 
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Professional Office" 
              className="w-full h-full object-cover grayscale opacity-90"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </section>

        {/* Leadership */}
        <section className="space-y-16">
          <div className="text-center space-y-4">
            <p className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">70+ Years Combined Experience</p>
            <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-primary-dark">Leadership Expertise</h2>
            <div className="w-24 h-1 bg-accent-gold mx-auto mt-6" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              { 
                name: "CA Kamal Batra", 
                role: "Founding Partner", 
                creds: "B.Com(Hons), FCA, DISA, Grad.CWA, CCA",
                bio: "Qualified in 2002 (1st attempt). Over 20 years of post-qualification experience in Statutory Audit and Corporate Advisory." 
              },
              { 
                name: "CA Nitin Kumar", 
                role: "Partner", 
                creds: "B.Com, FCA, CCA",
                bio: "Qualified in 2007. Brings over 15 years of extensive experience in taxation and financial review." 
              },
              { 
                name: "CA Mohit Gaba", 
                role: "Partner", 
                creds: "B.Com, ACA",
                bio: "Qualified in 2010. Specializes in concurrent audits, revenue audits, and compliance management." 
              },
              { 
                name: "CA Rajwinder Kaur", 
                role: "Partner", 
                creds: "M.Com, ACA",
                bio: "Qualified in 2018. Expert in GST consultancy, income tax returns, and corporate secretarial matters." 
              }
            ].map((leader) => (
              <div key={leader.name} className="text-center space-y-4 group p-8 bg-white ledger-border hover:border-b-4 hover:border-b-accent-gold transition-all duration-300">
                <div className="w-20 h-20 mx-auto bg-accent-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-gold transition-colors">
                  <span className="text-2xl font-serif font-bold text-accent-gold group-hover:text-white transition-colors">{leader.name.charAt(3)}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-primary-dark">{leader.name}</h3>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest font-bold text-accent-gold">{leader.role}</p>
                  <p className="text-[10px] font-mono text-gray-500">{leader.creds}</p>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed pt-4 border-t border-gray-100">{leader.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-primary-dark text-white p-16 text-center space-y-8 rounded-sm shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-accent-gold/20 to-transparent opacity-50" />
          <h2 className="text-4xl md:text-5xl font-serif font-extrabold relative z-10">Ready to secure your financial future?</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto relative z-10">
            Partner with a firm that brings decades of institutional trust to your enterprise.
          </p>
          <div className="relative z-10 pt-8">
            <a href="/contact" className="inline-block bg-accent-gold text-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-primary-dark transition-colors rounded-sm shadow-lg">
              Schedule a Consultation
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};
