import React from 'react';
import { motion } from 'motion/react';
import { FileText, PieChart, Briefcase, ShieldCheck } from 'lucide-react';

export const ServicesIndia: React.FC = () => {
  return (
    <main className="pt-32 pb-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="space-y-6 max-w-3xl text-center mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-dark leading-tight">
            Indian <br />
            <span className="text-accent-gold">Compliance & Advisory</span>
          </h1>
          <p className="text-lg font-body text-gray-600 leading-relaxed">
            Navigating the complex regulatory landscape of India with precision. From GST to Statutory Audits, we ensure your domestic operations are seamless.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { 
              title: "Statutory & Internal Audit", 
              desc: "Rigorous auditing processes to ensure compliance with ICAI standards and Companies Act.",
              icon: ShieldCheck 
            },
            { 
              title: "GST Compliance & Advisory", 
              desc: "End-to-end GST management, from registration and filing to litigation support.",
              icon: FileText 
            },
            { 
              title: "Income Tax Planning", 
              desc: "Strategic tax optimization for corporations and HNWIs, including representation services.",
              icon: PieChart 
            },
            { 
              title: "Corporate Secretarial", 
              desc: "Managing ROC filings, board resolutions, and structural compliance for Indian entities.",
              icon: Briefcase 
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
                <li>• Compliance Management</li>
                <li>• Risk Assessment</li>
                <li>• Regulatory Representation</li>
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
