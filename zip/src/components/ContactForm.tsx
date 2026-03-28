import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'India',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'New'
      });
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: 'India', message: '' });
    } catch (error) {
      console.error("Error submitting lead:", error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white ledger-border p-12 text-center space-y-4 rounded-sm shadow-xl"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
        <h3 className="text-2xl font-serif font-bold text-primary-dark">Inquiry Received</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Thank you for reaching out. A partner from Kamal Batra & Associates will contact you shortly.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="text-accent-gold font-bold uppercase tracking-widest text-xs hover:text-primary-dark transition-colors"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white ledger-border p-8 md:p-12 space-y-6 rounded-sm shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Full Name</label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-accent-gold transition-colors font-body text-sm text-primary-dark"
            placeholder="John Doe"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Email Address</label>
          <input
            required
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-accent-gold transition-colors font-body text-sm text-primary-dark"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Phone Number</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-accent-gold transition-colors font-body text-sm text-primary-dark"
            placeholder="+91 00000 00000"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Interest</label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-accent-gold transition-colors font-body text-sm bg-transparent text-primary-dark"
          >
            <option value="India">Indian Services (Tax/Audit)</option>
            <option value="Global">International Services (UK/Canada)</option>
            <option value="Other">Other Advisory</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Message</label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full border border-gray-200 p-4 focus:outline-none focus:border-accent-gold transition-colors font-body text-sm resize-none text-primary-dark rounded-sm"
          placeholder="How can we help you?"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-accent-gold text-white py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-dark transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 rounded-sm"
      >
        <span>{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
        <Send className="w-4 h-4" />
      </button>
      
      {status === 'error' && (
        <p className="text-[10px] text-red-500 text-center font-bold uppercase tracking-widest">
          Failed to send. Please try again or call us directly.
        </p>
      )}
    </form>
  );
};
