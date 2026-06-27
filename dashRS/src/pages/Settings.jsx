import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Server, 
  Database, 
  Lock, 
  Save, 
  RefreshCw, 
  Check, 
  AlertCircle
} from 'lucide-react';

export const Settings = () => {
  const [profileName, setProfileName] = useState('Mohammad Raza Salim Sheikh');
  const [profileBio, setProfileBio] = useState('Full-Stack Developer, AI Engineer & Cybersecurity Professional');
  const [profileEmail, setProfileEmail] = useState('razasheikh092007@gmail.com');
  const [profileLocation, setProfileLocation] = useState('Gondia, Maharashtra, India');
  const [apiEndpoint, setApiEndpoint] = useState('http://localhost:5000/api');
  const [mongoUri, setMongoUri] = useState('mongodb+srv://admin:******@cluster0.dashrs.mongodb.net');
  const [firebaseApiKey, setFirebaseApiKey] = useState('AIzaSyA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P');
  
  // Connection states
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionSuccess, setConnectionSuccess] = useState(null);
  
  // Save confirmation notification
  const [showSavedNotification, setShowSavedNotification] = useState(false);

  const triggerTestConnection = () => {
    setTestingConnection(true);
    setConnectionSuccess(null);
    
    // Mock API call timer
    setTimeout(() => {
      setTestingConnection(false);
      setConnectionSuccess(true);
    }, 1500);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setShowSavedNotification(true);
    setTimeout(() => {
      setShowSavedNotification(false);
    }, 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      class="space-y-8 max-w-4xl relative"
    >
      {/* Toast Saved Notification */}
      <AnimatePresence>
        {showSavedNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            class="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-xl shadow-emerald-600/20 text-xs font-semibold"
          >
            <Check size={16} />
            <span>Settings saved successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Title */}
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-extrabold font-display text-slate-950 dark:text-white">Settings Console</h2>
          <p class="text-xs text-slate-400 dark:text-slate-500 mt-1">Configure profile details and developer back-end credentials</p>
        </div>
        <button
          onClick={handleSaveSettings}
          class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-750 text-white font-semibold text-xs shadow-md shadow-violet-500/20 flex items-center gap-2 transition-all"
        >
          <Save size={14} />
          <span>Save Changes</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Navigation Sidebar inside Settings */}
        <div class="md:col-span-1 space-y-2">
          <div class="glass-card p-4 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800/40">
            <div class="pb-3 flex items-center gap-3">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100" 
                alt="Profile Settings Avatar" 
                class="h-10 w-10 rounded-xl object-cover"
              />
              <div>
                <h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{profileName}</h3>
                <span class="text-[10px] text-slate-400">Student Engineer</span>
              </div>
            </div>
            <div class="pt-3 space-y-1">
              <button class="w-full text-left px-3 py-2 text-xs font-semibold rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                General Settings
              </button>
              <button class="w-full text-left px-3 py-2 text-xs font-semibold rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50">
                Security & Keys
              </button>
              <button class="w-full text-left px-3 py-2 text-xs font-semibold rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50">
                Deployment Webhooks
              </button>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex items-start gap-2.5">
            <AlertCircle size={16} class="text-amber-500 shrink-0 mt-0.5" />
            <div class="text-[10px] leading-relaxed text-amber-600/80 dark:text-amber-500/80">
              <p class="font-bold">Backend Integration Mode</p>
              <p class="mt-0.5">These parameters are ready for integration with Node.js and MongoDB credentials.</p>
            </div>
          </div>
        </div>

        {/* Setting Forms Area */}
        <div class="md:col-span-2 space-y-6">
          
          {/* Section 1: User profile config */}
          <motion.div variants={itemVariants} class="glass-card p-6 rounded-3xl space-y-4">
            <h3 class="font-display font-bold text-sm text-slate-950 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/50 pb-3">
              <User size={16} class="text-violet-500" />
              <span>Public Profile Details</span>
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Display Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Professional Bio</label>
                <input
                  type="text"
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Location</label>
                <input
                  type="text"
                  value={profileLocation}
                  onChange={(e) => setProfileLocation(e.target.value)}
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Section 2: Server API endpoint configs */}
          <motion.div variants={itemVariants} class="glass-card p-6 rounded-3xl space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-3">
              <h3 class="font-display font-bold text-sm text-slate-950 dark:text-white flex items-center gap-2">
                <Server size={16} class="text-violet-500" />
                <span>Node.js / Express Server API</span>
              </h3>
              
              <button
                type="button"
                onClick={triggerTestConnection}
                disabled={testingConnection}
                class="px-3 py-1.5 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-lg flex items-center gap-1.5 transition-colors"
              >
                {testingConnection ? (
                  <>
                    <RefreshCw size={10} class="animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : connectionSuccess ? (
                  <>
                    <Check size={10} class="text-emerald-500 font-bold" />
                    <span class="text-emerald-500">Connected</span>
                  </>
                ) : (
                  <span>Test Connection</span>
                )}
              </button>
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Production API Endpoint</label>
              <input
                type="url"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500 font-mono"
              />
            </div>
          </motion.div>

          {/* Section 3: Database & Auth integrations */}
          <motion.div variants={itemVariants} class="glass-card p-6 rounded-3xl space-y-4">
            <h3 class="font-display font-bold text-sm text-slate-950 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/50 pb-3">
              <Database size={16} class="text-violet-500" />
              <span>Database Connection</span>
            </h3>

            <div class="space-y-4">
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">MongoDB Connection String</label>
                <input
                  type="text"
                  value={mongoUri}
                  onChange={(e) => setMongoUri(e.target.value)}
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500 font-mono"
                />
              </div>

              <div class="space-y-3.5 pt-2">
                <h4 class="font-display font-bold text-xs text-slate-950 dark:text-white flex items-center gap-1.5">
                  <Lock size={12} class="text-pink-500" />
                  <span>Firebase Client Auth Key</span>
                </h4>
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">API Authentication Token</label>
                  <input
                    type="password"
                    value={firebaseApiKey}
                    onChange={(e) => setFirebaseApiKey(e.target.value)}
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500 font-mono"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};
