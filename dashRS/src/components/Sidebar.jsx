import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Briefcase, 
  BarChart3, 
  Settings, 
  User, 
  ChevronLeft, 
  ChevronRight, 
  X,
  Sparkles
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/projects', label: 'Projects', icon: Briefcase },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar = ({ isCollapsed, setIsCollapsed, mobileOpen, setMobileOpen }) => {
  const sidebarVariants = {
    expanded: { width: 260 },
    collapsed: { width: 80 }
  };

  const navLinkClass = ({ isActive }) => {
    return `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
      isActive 
        ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/35 dark:shadow-violet-600/25 font-semibold' 
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60'
    }`;
  };

  const sidebarContent = (
    <div class="flex flex-col h-full bg-white/70 dark:bg-slate-900/75 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-800/40 relative">
      {/* Header Logo */}
      <div class="h-20 flex items-center justify-between px-6 border-b border-slate-200/50 dark:border-slate-800/40">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-violet-500/20">
            <Sparkles size={20} class="animate-pulse-slow" />
          </div>
          {(!isCollapsed || mobileOpen) && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              class="font-display font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300"
            >
              DashRS
            </motion.span>
          )}
        </div>

        {/* Mobile Close Button */}
        {mobileOpen && (
          <button 
            onClick={() => setMobileOpen(false)}
            class="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink 
              key={item.path} 
              to={item.path} 
              onClick={() => mobileOpen && setMobileOpen(false)}
              class={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} class={`flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-violet-600 dark:group-hover:text-violet-400'}`} />
                  {(!isCollapsed || mobileOpen) && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      class="font-sans text-[15px]"
                    >
                      {item.label}
                    </motion.span>
                  )}
                  {/* Subtle hover pill element when collapsed */}
                  {isCollapsed && !mobileOpen && (
                    <div class="absolute left-16 scale-0 group-hover:scale-100 transition-all duration-200 origin-left bg-slate-950 text-white text-xs px-2.5 py-1.5 rounded-md shadow-md pointer-events-none whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Toggle Footer Button (Desktop only) */}
      <div class="p-4 border-t border-slate-200/50 dark:border-slate-800/40 hidden lg:block">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          class="w-full flex items-center justify-center gap-3 py-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-all duration-300"
        >
          {isCollapsed ? <ChevronRight size={18} /> : (
            <>
              <ChevronLeft size={18} />
              <span class="text-sm font-medium font-sans">Collapse Sidebar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar Overlay Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div class="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              class="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              class="relative flex flex-col w-[280px] h-full z-10"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar */}
      <motion.div
        animate={isCollapsed ? 'collapsed' : 'expanded'}
        variants={sidebarVariants}
        transition={{ type: 'spring', damping: 22, stiffness: 150 }}
        class="hidden lg:flex flex-col h-screen sticky top-0 left-0 z-40 overflow-hidden flex-shrink-0"
      >
        {sidebarContent}
      </motion.div>
    </>
  );
};
