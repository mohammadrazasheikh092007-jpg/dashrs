import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { 
  Menu, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ChevronDown,
  Github,
  Command
} from 'lucide-react';

export const Navbar = ({ setMobileOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  // Generate breadcrumbs from path
  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    const segment = path.split('/')[1];
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  const currentPath = getBreadcrumbs();

  return (
    <header class="sticky top-0 z-30 flex items-center justify-between h-20 px-6 lg:px-8 bg-slate-50/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-200/40 dark:border-slate-800/30">
      {/* Left side: Hamburger menu + Breadcrumbs */}
      <div class="flex items-center gap-4">
        <button
          onClick={() => setMobileOpen(true)}
          class="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu size={22} />
        </button>

        <div class="hidden sm:flex flex-col">
          <div class="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium font-sans">
            <span>Pages</span>
            <span>/</span>
            <span class="hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer">{currentPath}</span>
          </div>
          <h1 class="text-lg font-bold text-slate-950 dark:text-white font-display mt-0.5 tracking-tight">
            {currentPath}
          </h1>
        </div>
      </div>

      {/* Right side: Search, Theme, Notifications, Avatar */}
      <div class="flex items-center gap-3 sm:gap-4">
        {/* Search Bar - hidden on tiny screens */}
        <div class="relative hidden md:block">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search details..."
            class="w-64 pl-10 pr-9 py-2.5 rounded-xl border border-slate-200/50 bg-white/50 hover:bg-white dark:border-slate-800/40 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[10px] font-semibold text-slate-400 dark:text-slate-500">
            <kbd class="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200/30 dark:border-slate-700/30">
              <Command size={10} />K
            </kbd>
          </div>
        </div>

        {/* Git/Github Shortcuts (for Developer Theme) */}
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-2.5 rounded-xl border border-slate-200/50 bg-white/50 hover:bg-white dark:border-slate-800/40 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-all"
        >
          <Github size={18} />
        </a>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          class="p-2.5 rounded-xl border border-slate-200/50 bg-white/50 hover:bg-white dark:border-slate-800/40 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notification Bell with Badge */}
        <div class="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            class="p-2.5 rounded-xl border border-slate-200/50 bg-white/50 hover:bg-white dark:border-slate-800/40 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-all relative"
          >
            <Bell size={18} />
            <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
          </button>

          {/* Simple Dropdown Overlay */}
          {showNotifications && (
            <>
              <div 
                onClick={() => setShowNotifications(false)} 
                class="fixed inset-0 z-40" 
              />
              <div class="absolute right-0 mt-2.5 w-80 rounded-2xl glass-card p-4 border border-slate-200/60 dark:border-slate-800/50 shadow-xl z-50 animate-in fade-in-50 slide-in-from-top-3 duration-200">
                <div class="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-slate-800/40">
                  <h3 class="font-display font-semibold text-[14px]">Notifications</h3>
                  <button class="text-xs text-violet-600 dark:text-violet-400 hover:underline">Mark all read</button>
                </div>
                <div class="py-2 divide-y divide-slate-100 dark:divide-slate-800/50">
                  <div class="py-3 text-xs">
                    <p class="font-medium text-slate-900 dark:text-slate-200">Welcome to DashRS! 🎉</p>
                    <p class="text-slate-400 dark:text-slate-500 mt-1">Configure your portfolio projects in the Projects tab.</p>
                  </div>
                  <div class="py-3 text-xs">
                    <p class="font-medium text-slate-900 dark:text-slate-200">Firebase Ready 🚀</p>
                    <p class="text-slate-400 dark:text-slate-500 mt-1">The config is structured and waiting for auth hooks.</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Separator */}
        <div class="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Profile Avatar trigger */}
        <div class="flex items-center gap-2 cursor-pointer group">
          <div class="relative h-10 w-10 rounded-xl overflow-hidden border border-slate-200/70 dark:border-slate-800/60">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100" 
              alt="User profile" 
              class="object-cover h-full w-full"
            />
          </div>
          <div class="hidden sm:flex flex-col items-start leading-tight">
            <span class="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">Raza Sheikh</span>
            <span class="text-[10px] text-slate-400 dark:text-slate-500">Full-Stack Developer</span>
          </div>
          <ChevronDown size={14} class="text-slate-400 dark:text-slate-500 hidden sm:block group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors" />
        </div>
      </div>
    </header>
  );
};
