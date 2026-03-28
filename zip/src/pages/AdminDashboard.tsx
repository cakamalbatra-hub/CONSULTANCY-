import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, auth } from '../firebase';
import { collection, getDocs, query, orderBy, doc, updateDoc } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { Shield, LogOut, Mail, Phone, Calendar, User as UserIcon, AlertCircle, Inbox, CheckCircle, Clock, MessageSquare } from 'lucide-react';
import { AdminMessages } from '../components/AdminMessages';
import { handleFirestoreError, OperationType } from '../lib/firestore-error';

export const AdminDashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'leads' | 'messages'>('leads');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchLeads();
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const leadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setLeads(leadsData);
      setError('');
    } catch (err: any) {
      handleFirestoreError(err, OperationType.GET, 'leads', auth);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      const leadRef = doc(db, 'leads', leadId);
      await updateDoc(leadRef, { status: newStatus });
      
      // Update local state
      setLeads(leads.map(lead => 
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      ));
    } catch (err: any) {
      handleFirestoreError(err, OperationType.UPDATE, `leads/${leadId}`, auth);
    }
  };

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setLeads([]);
  };

  const newLeadsCount = leads.filter(l => !l.status || l.status === 'New').length;
  const contactedLeadsCount = leads.filter(l => l.status === 'Contacted').length;
  const closedLeadsCount = leads.filter(l => l.status === 'Closed').length;

  if (loading && !user) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-bg-paper">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-16 h-16 bg-primary-dark rounded-full flex items-center justify-center shadow-2xl"
        >
          <Shield className="w-8 h-8 text-accent-gold" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen pt-40 pb-20 px-6 md:px-12 flex items-center justify-center bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-screen bg-radial-gradient from-accent-gold/5 to-transparent -z-10 blur-[120px]" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white p-12 ledger-border text-center space-y-8 shadow-2xl relative z-10 rounded-sm"
        >
          <div className="w-20 h-20 bg-primary-dark rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Shield className="w-10 h-10 text-accent-gold" />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-serif font-bold text-primary-dark">Admin Portal</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent-gold">Authorized Personnel Only</p>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Access the secure dashboard to manage client inquiries, track engagements, and oversee platform operations.
          </p>
          <button 
            onClick={handleLogin}
            className="w-full bg-accent-gold text-white py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-primary-dark transition-colors shadow-lg hover:shadow-xl rounded-sm"
          >
            Sign In with Google
          </button>
          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 mt-4 bg-red-50 p-3 rounded border border-red-100">
              {error}
            </motion.p>
          )}
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-bg-paper">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 ledger-border shadow-sm"
        >
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-primary-dark rounded-full flex items-center justify-center shrink-0">
              <span className="text-xl font-serif text-accent-gold">{user.displayName?.charAt(0) || user.email?.charAt(0)}</span>
            </div>
            <div>
              <h1 className="text-3xl font-serif text-primary-dark">Dashboard</h1>
              <p className="text-sm font-light opacity-70 text-primary-dark mt-1">Welcome back, <span className="font-medium">{user.displayName || user.email}</span></p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark hover:text-accent-gold transition-colors px-6 py-3 border border-primary-dark/10 hover:border-accent-gold/30 rounded-full"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 ledger-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary-dark/5 rounded-full flex items-center justify-center shrink-0">
              <Inbox className="w-6 h-6 text-primary-dark" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Total Inquiries</p>
              <p className="text-3xl font-serif text-primary-dark mt-1">{leads.length}</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 ledger-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 bg-accent-gold/10 rounded-full flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-accent-gold" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">New / Unread</p>
              <p className="text-3xl font-serif text-primary-dark mt-1">{newLeadsCount}</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-6 ledger-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Contacted</p>
              <p className="text-3xl font-serif text-primary-dark mt-1">{contactedLeadsCount}</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white p-6 ledger-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-gray-600" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Closed</p>
              <p className="text-3xl font-serif text-primary-dark mt-1">{closedLeadsCount}</p>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-50 border border-red-200 text-red-800 p-4 flex items-start space-x-3 rounded-lg shadow-sm"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-primary-dark/10">
          <button
            onClick={() => setActiveTab('leads')}
            className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-colors border-b-2 ${
              activeTab === 'leads' ? 'border-accent-gold text-primary-dark' : 'border-transparent text-gray-400 hover:text-primary-dark'
            }`}
          >
            <span className="flex items-center"><Inbox className="w-4 h-4 mr-2" /> Inquiries</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-colors border-b-2 ${
              activeTab === 'messages' ? 'border-accent-gold text-primary-dark' : 'border-transparent text-gray-400 hover:text-primary-dark'
            }`}
          >
            <span className="flex items-center"><MessageSquare className="w-4 h-4 mr-2" /> Secure Messages</span>
          </button>
        </div>

        {activeTab === 'leads' ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white ledger-border shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-primary-dark/10 flex justify-between items-center bg-primary-dark/5">
              <h2 className="text-xl font-serif text-primary-dark">Client Inquiries</h2>
              <button onClick={fetchLeads} className="text-xs font-bold uppercase tracking-widest text-accent-gold hover:text-primary-dark transition-colors">
                Refresh Data
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white text-[10px] uppercase tracking-[0.2em] text-primary-dark/40 border-b border-primary-dark/10">
                    <th className="p-6 font-bold">Date</th>
                    <th className="p-6 font-bold">Client Details</th>
                    <th className="p-6 font-bold">Service Interest</th>
                    <th className="p-6 font-bold">Message</th>
                    <th className="p-6 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-light text-primary-dark divide-y divide-primary-dark/5">
                  {loading ? (
                    // Skeleton Loading State
                    [...Array(3)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td className="p-6"><div className="h-4 bg-primary-dark/10 rounded w-24"></div></td>
                        <td className="p-6 space-y-2">
                          <div className="h-4 bg-primary-dark/10 rounded w-32"></div>
                          <div className="h-3 bg-primary-dark/5 rounded w-40"></div>
                        </td>
                        <td className="p-6"><div className="h-6 bg-primary-dark/10 rounded-full w-28"></div></td>
                        <td className="p-6"><div className="h-4 bg-primary-dark/5 rounded w-full max-w-xs"></div></td>
                        <td className="p-6"><div className="h-6 bg-primary-dark/10 rounded-full w-20"></div></td>
                      </tr>
                    ))
                  ) : leads.length === 0 && !error ? (
                    <tr>
                      <td colSpan={5} className="p-16 text-center">
                        <div className="flex flex-col items-center justify-center space-y-4 opacity-40">
                          <Inbox className="w-12 h-12" />
                          <p className="text-sm font-medium uppercase tracking-widest">No inquiries found</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-primary-dark/[0.02] transition-colors group">
                        <td className="p-6 whitespace-nowrap align-top">
                          <div className="flex items-center space-x-2 text-primary-dark/60">
                            <Calendar className="w-4 h-4" />
                            <span className="font-medium">{lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Just now'}</span>
                          </div>
                        </td>
                        <td className="p-6 align-top">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 rounded-full bg-primary-dark/5 flex items-center justify-center shrink-0 mt-1 text-xs font-bold text-primary-dark">
                              {lead.name?.charAt(0).toUpperCase() || '?'}
                            </div>
                            <div>
                              <div className="font-bold text-primary-dark">{lead.name}</div>
                              <div className="flex items-center space-x-2 text-xs opacity-60 mt-1.5">
                                <Mail className="w-3 h-3" />
                                <a href={`mailto:${lead.email}`} className="hover:text-accent-gold transition-colors">{lead.email}</a>
                              </div>
                              {lead.phone && (
                                <div className="flex items-center space-x-2 text-xs opacity-60 mt-1">
                                  <Phone className="w-3 h-3" />
                                  <a href={`tel:${lead.phone}`} className="hover:text-accent-gold transition-colors">{lead.phone}</a>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="p-6 align-top">
                          <span className="inline-flex items-center px-3 py-1 bg-primary-dark/5 border border-primary-dark/10 text-primary-dark text-xs font-medium rounded-full">
                            {lead.service}
                          </span>
                        </td>
                        <td className="p-6 align-top max-w-xs">
                          <p className="text-sm leading-relaxed opacity-80 line-clamp-3 group-hover:line-clamp-none transition-all duration-300" title={lead.message}>
                            {lead.message}
                          </p>
                        </td>
                        <td className="p-6 align-top">
                          <select
                            value={lead.status || 'New'}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            className={`inline-flex items-center px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold rounded-full border appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-gold/50 transition-colors ${
                              !lead.status || lead.status === 'New' 
                                ? 'bg-accent-gold/10 text-accent-gold border-accent-gold/20 hover:bg-accent-gold/20' 
                                : lead.status === 'Contacted' 
                                  ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' 
                                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            <option value="New" className="text-primary-dark bg-white font-bold">NEW</option>
                            <option value="Contacted" className="text-primary-dark bg-white font-bold">CONTACTED</option>
                            <option value="Closed" className="text-primary-dark bg-white font-bold">CLOSED</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <AdminMessages />
          </motion.div>
        )}
      </div>
    </main>
  );
};
