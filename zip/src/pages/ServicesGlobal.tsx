import React from 'react';
import { motion } from 'motion/react';
import { Globe, CreditCard, Users, BarChart3 } from 'lucide-react';

export const ServicesGlobal: React.FC = () => {
  return (
    <main className="pt-32 pb-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="space-y-6 max-w-3xl text-center mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-dark leading-tight">
            International <br />
            <span className="text-accent-gold">Operations Engine</span>
          </h1>
          <p className="text-lg font-body text-gray-600 leading-relaxed">
            Specialized financial outsourcing for businesses in the UK, Canada, and USA. We act as your offshore finance department, ensuring global standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { 
              title: "Cloud Bookkeeping", 
              desc: "Real-time bookkeeping using Xero, QuickBooks, and Sage for UK and Canadian entities.",
              icon: Globe 
            },
            { 
              title: "Payroll Management", 
              desc: "Comprehensive payroll processing, including tax withholdings and benefits management.",
              icon: Users 
            },
            { 
              title: "Accounts Receivable/Payable", 
              desc: "Optimizing your cash flow through meticulous management of vendor payments and client invoicing.",
              icon: CreditCard 
            },
            { 
              title: "Management Reporting", 
              desc: "Detailed monthly financial insights to help you make data-driven decisions across borders.",
              icon: BarChart3 
            }
          ].map((service, idx) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 bg-white ledger-border space-y-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-transparent hover:border-accent-gold"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-accent-gold transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary-dark group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-primary-dark">{service.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{service.desc}</p>
              <ul className="text-xs font-bold uppercase tracking-widest space-y-2 text-gray-400 mt-6 pt-6 border-t border-gray-100">
                <li>• UK/Canada Focus</li>
                <li>• Multi-Currency Support</li>
                <li>• 24/7 Operations Support</li>
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
