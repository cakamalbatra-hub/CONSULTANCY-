import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { User, Send, Lock, FileText, LogOut } from 'lucide-react';
import { auth, db } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { cn } from '../lib/utils';
import { handleFirestoreError, OperationType } from '../lib/firestore-error';

interface Message {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  senderId: string;
  senderRole: 'client' | 'partner';
  content: string;
  timestamp: any;
  read: boolean;
}

export const VaultDashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'messages'),
      where('clientId', '==', user.uid),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs);
      
      if (scrollRef.current) {
        setTimeout(() => {
          scrollRef.current!.scrollTop = scrollRef.current!.scrollHeight;
        }, 100);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'messages', auth);
    });

    return () => unsubscribe();
  }, [user]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login error: ", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error: ", error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    const content = newMessage.trim();
    setNewMessage('');

    try {
      await addDoc(collection(db, 'messages'), {
        clientId: user.uid,
        clientName: user.displayName || 'Client',
        clientEmail: user.email || '',
        senderId: user.uid,
        senderRole: 'client',
        content: content,
        timestamp: serverTimestamp(),
        read: false
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'messages', auth);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-bg-cream">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="pt-40 pb-20 px-6 md:px-12 min-h-screen flex items-center justify-center bg-bg-cream">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-sm shadow-xl p-12 text-center space-y-8 border-t-4 border-accent-gold"
        >
          <div className="w-16 h-16 bg-primary-dark rounded-full flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8 text-accent-gold" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-bold text-primary-dark">The Vault</h2>
            <p className="text-xs uppercase tracking-widest font-bold text-gray-500">Secure Client Portal</p>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Access your sensitive financial documents, track filing statuses, and message your assigned partner securely.
          </p>
          <button 
            onClick={handleLogin}
            className="w-full bg-primary-dark text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-accent-gold transition-colors rounded-sm"
          >
            Sign In with Google
          </button>
          <p className="text-[10px] text-gray-400 italic">
            Enterprise-grade encryption active.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen bg-bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primary-dark">The Vault</h1>
            <p className="text-sm text-gray-600 mt-2">Welcome back, {user.displayName}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-sm text-gray-600 hover:text-accent-gold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar / Documents Placeholder */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-sm shadow-lg border-t-4 border-primary-dark">
              <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-accent-gold" />
                Recent Documents
              </h3>
              <p className="text-sm text-gray-500 italic">No recent documents available.</p>
              <button className="mt-4 w-full border border-primary-dark text-primary-dark py-2 text-sm font-bold uppercase tracking-widest hover:bg-primary-dark hover:text-white transition-colors rounded-sm">
                Upload Document
              </button>
            </div>
          </div>

          {/* Secure Messaging */}
          <div className="lg:col-span-2 bg-white rounded-sm shadow-lg border-t-4 border-accent-gold flex flex-col h-[600px]">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="text-lg font-bold text-primary-dark flex items-center">
                <Lock className="w-4 h-4 mr-2 text-accent-gold" />
                Secure Messaging
              </h3>
              <p className="text-xs text-gray-500 mt-1">End-to-end encrypted communication with your assigned partner.</p>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar"
            >
              {messages.length === 0 ? (
                <div className="text-center text-gray-400 text-sm mt-10 italic">
                  No messages yet. Start a conversation with your partner.
                </div>
              ) : (
                messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={cn(
                      "flex flex-col max-w-[80%]",
                      msg.senderRole === 'client' ? "ml-auto items-end" : "mr-auto items-start"
                    )}
                  >
                    <div className={cn(
                      "p-4 text-sm leading-relaxed shadow-sm",
                      msg.senderRole === 'client' 
                        ? "bg-primary-dark text-white rounded-l-xl rounded-tr-xl" 
                        : "bg-gray-100 text-gray-800 rounded-r-xl rounded-tl-xl border border-gray-200"
                    )}>
                      {msg.content}
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-1 font-bold">
                      {msg.senderRole === 'client' ? 'You' : 'Partner'} • {msg.timestamp?.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) || 'Just now'}
                    </span>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-gray-50 border-t border-gray-100">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your secure message..."
                  className="w-full pl-4 pr-12 py-3 text-sm bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-accent-gold transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="absolute right-2 p-2 text-primary-dark hover:text-accent-gold transition-colors disabled:opacity-30"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
