import React from 'react';
import { motion } from 'motion/react';
import { ContactForm } from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock, Star, ShieldCheck } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <main className="pt-40 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-extrabold text-primary-dark leading-tight">
              Let's Start a <br />
              <span className="text-accent-gold">Conversation.</span>
            </h1>
            <p className="text-lg font-body text-gray-600 leading-relaxed max-w-md">
              Reach out for a free initial consultation. Our partners are ready to provide the financial clarity your enterprise needs.
            </p>
            
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-4 bg-white ledger-border px-4 py-3 mt-4 rounded-sm shadow-sm">
              <div className="flex space-x-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-accent-gold fill-current" />)}
              </div>
              <div className="h-4 w-[1px] bg-gray-200" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-dark">Rated 5.0/5 on JustDial</span>
              <div className="h-4 w-[1px] bg-gray-200" />
              <ShieldCheck className="w-4 h-4 text-primary-dark" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-dark">ICAI Reg. 020038N</span>
            </div>
          </div>

          <section id="contact" className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-gray-200">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-accent-gold">
                <MapPin className="w-5 h-5" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary-dark">Mohali (Head Office)</h3>
              </div>
              <address className="text-sm text-gray-600 leading-relaxed not-italic">
                House No. 813, Sector-91,<br />
                JLPL, Mohali<br />
                Punjab, India
              </address>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-accent-gold">
                <MapPin className="w-5 h-5" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary-dark">Chandigarh Branch</h3>
              </div>
              <address className="text-sm text-gray-600 leading-relaxed not-italic">
                House No. 3355, Top Floor,<br />
                Sector 37-D,<br />
                Chandigarh – 160036
              </address>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-accent-gold">
                <MapPin className="w-5 h-5" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary-dark">Panchkula Branch</h3>
              </div>
              <address className="text-sm text-gray-600 leading-relaxed not-italic">
                House No. 45,<br />
                Sector-11,<br />
                Panchkula, Haryana
              </address>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-accent-gold">
                <Phone className="w-5 h-5" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary-dark">Contact</h3>
              </div>
              <div className="text-sm text-gray-600 leading-relaxed">
                <p>WhatsApp/Mobile: +91-99152 16636</p>
                <p>Landline: 0172-4626653</p>
                <p className="pt-2">cakamalbatra@gmail.com</p>
                <p>ca.kba2004@gmail.com</p>
              </div>
            </div>
            
            <div className="space-y-4 sm:col-span-2">
              <div className="flex items-center space-x-3 text-accent-gold">
                <Clock className="w-5 h-5" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary-dark">Working Hours</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Monday – Saturday: 9:30 AM – 6:30 PM
              </p>
            </div>
          </section>

          {/* Interactive Map */}
          <div className="aspect-video bg-gray-100 rounded-sm shadow-lg relative overflow-hidden group">
            <iframe 
              src="https://maps.google.com/maps?q=House%20No.%203355,%20Sector%2037-D,%20Chandigarh&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </main>
  );
};
