import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const DisclaimerModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasAgreed = localStorage.getItem('kba_disclaimer_agreed');
    if (!hasAgreed) {
      setIsOpen(true);
    }
  }, []);

  const handleAgree = () => {
    localStorage.setItem('kba_disclaimer_agreed', 'true');
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/80 backdrop-blur-xl p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="max-w-2xl w-full bg-bg-cream ledger-border p-8 md:p-12 relative overflow-hidden"
          >
            {/* Architectural Accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-accent-gold" />
            
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-primary-dark tracking-tight">
                ICAI Compliance & Disclaimer
              </h2>
              
              <div className="prose prose-sm text-gray-600 font-body leading-relaxed max-h-[40vh] overflow-y-auto pr-4 custom-scrollbar">
                <p>
                  As per the rules of the Institute of Chartered Accountants of India (ICAI), we are not permitted to solicit work and advertise. By clicking on the "I AGREE" button below, the user acknowledges the following:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort whatsoever from us or any of our members to solicit any work through this website.</li>
                  <li>The user wishes to gain more information about us for his/her own information and use.</li>
                  <li>The information about us is provided to the user only on his/her specific request and any information obtained or materials downloaded from this website is completely at the user's volition and any transmission, receipt or use of this site would not create any lawyer-client relationship.</li>
                  <li>The information provided under this website is solely available at your request for informational purposes only, should not be interpreted as soliciting or advertisement.</li>
                </ul>
                <p className="italic mt-4">
                  We are not liable for any consequence of any action taken by the user relying on material/information provided under this website.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleAgree}
                  className="flex-1 bg-accent-gold text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-primary-dark transition-colors duration-300 rounded-sm"
                >
                  I AGREE & ENTER
                </button>
                <button
                  onClick={() => window.location.href = 'https://www.google.com'}
                  className="flex-1 border border-gray-200 text-primary-dark px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-gray-50 transition-colors duration-300 rounded-sm"
                >
                  EXIT
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
