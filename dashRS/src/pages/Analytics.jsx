import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Clock, 
  TrendingUp, 
  Globe2, 
  ArrowUpRight, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

const analyticsStats = [
  { label: 'Unique Visitors', value: '1,482', change: '+18.4%', isPositive: true, icon: Users, color: 'text-violet-600 dark:text-violet-400 bg-violet-500/10' },
  { label: 'Avg. Session', value: '4m 12s', change: '+8.1%', isPositive: true, icon: Clock, color: 'text-blue-600 dark:text-blue-400 bg-blue-500/10' },
  { label: 'Bounce Rate', value: '38.4%', change: '-3.2%', isPositive: true, icon: TrendingUp, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10' },
  { label: 'Top Region', value: 'United States', change: '54% views', isPositive: true, icon: Globe2, color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10' },
];

const trafficReferrers = [
  { source: 'GitHub Referral', count: '894 views', percentage: '60%', barColor: 'bg-violet-600' },
  { source: 'LinkedIn Feed', count: '356 views', percentage: '24%', barColor: 'bg-blue-500' },
  { source: 'Direct / Bookmark', count: '148 views', percentage: '10%', barColor: 'bg-emerald-500' },
  { source: 'Twitter / X', count: '84 views', percentage: '6%', barColor: 'bg-pink-500' },
];

const pagePerformance = [
  { url: '/ (Home)', views: '2,482', time: '1m 45s', bounce: '28.4%' },
  { url: '/projects/dashrs', views: '842', time: '3m 12s', bounce: '32.1%' },
  { url: '/about-me', views: '512', time: '2m 04s', bounce: '44.8%' },
  { url: '/contact', views: '230', time: '0m 52s', bounce: '58.0%' },
];

export const Analytics = () => {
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
      class="space-y-8"
    >
      {/* Page Title */}
      <div>
        <h2 class="text-2xl font-extrabold font-display text-slate-950 dark:text-white">Analytics Hub</h2>
        <p class="text-xs text-slate-400 dark:text-slate-500 mt-1">Real-time engagement metrics for your portfolio projects</p>
      </div>

      {/* Row 1: Analytic Cards */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              class="glass-card p-5 rounded-2xl flex items-center justify-between border border-slate-200/50 dark:border-slate-800/40"
            >
              <div class="space-y-2">
                <span class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{stat.label}</span>
                <p class="text-2xl font-bold font-display text-slate-950 dark:text-white">{stat.value}</p>
                <span class="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.change}</span>
              </div>
              <div class={`h-12 w-12 rounded-2xl ${stat.color} flex items-center justify-center`}>
                <Icon size={20} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Row 2: Large Graphic Trend + Traffic Referrals */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main session chart */}
        <motion.div variants={itemVariants} class="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white">Visitor Engagement Session Map</h3>
              <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Audience overview analysis</p>
            </div>
            <select class="px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 text-xs dark:text-slate-300 focus:outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>

          <div class="relative w-full h-[240px] flex items-end">
            {/* SVG Grid Lines */}
            <div class="absolute inset-0 grid grid-rows-5 pointer-events-none opacity-40">
              <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
              <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
              <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
              <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
              <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
            </div>

            {/* Styled Dual SVG line graph */}
            <svg viewBox="0 0 600 200" class="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="primaryArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.25"/>
                  <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
                </linearGradient>
                <linearGradient id="secondaryArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.15"/>
                  <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
                </linearGradient>
              </defs>
              
              {/* Secondary Area Map */}
              <path 
                d="M0 160 C 100 150, 150 120, 200 130 C 250 140, 300 80, 400 110 C 500 140, 550 90, 600 80 L 600 200 L 0 200 Z" 
                fill="url(#secondaryArea)"
              />
              <path 
                d="M0 160 C 100 150, 150 120, 200 130 C 250 140, 300 80, 400 110 C 500 140, 550 90, 600 80" 
                fill="none" 
                stroke="#3b82f6" 
                stroke-width="2.5"
                stroke-dasharray="4 4"
                stroke-linecap="round"
              />

              {/* Primary Area Map */}
              <path 
                d="M0 140 C 100 110, 150 70, 200 100 C 250 130, 300 40, 400 60 C 500 80, 550 30, 600 15 L 600 200 L 0 200 Z" 
                fill="url(#primaryArea)"
              />
              <path 
                d="M0 140 C 100 110, 150 70, 200 100 C 250 130, 300 40, 400 60 C 500 80, 550 30, 600 15" 
                fill="none" 
                stroke="#8b5cf6" 
                stroke-width="3" 
                stroke-linecap="round"
              />
            </svg>
          </div>

          <div class="flex justify-between items-center text-[10px] font-semibold text-slate-400 dark:text-slate-500 pt-4">
            <div class="flex items-center gap-4">
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded bg-violet-500 inline-block" /> This Week</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded bg-blue-500/60 inline-block" /> Last Week</span>
            </div>
            <span>Updated 5 mins ago</span>
          </div>
        </motion.div>

        {/* Traffic Referrers Progress bars */}
        <motion.div variants={itemVariants} class="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white">Referral Channels</h3>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Top inbound click sources</p>
          </div>

          <div class="mt-6 space-y-5 flex-1 justify-center flex flex-col">
            {trafficReferrers.map((ref) => (
              <div key={ref.source} class="space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-medium text-slate-800 dark:text-slate-200">{ref.source}</span>
                  <span class="font-bold text-slate-400 dark:text-slate-500">{ref.count}</span>
                </div>
                <div class="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div class={`h-full ${ref.barColor} rounded-full`} style={{ width: ref.percentage }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Row 3: Page Performance list */}
      <motion.div variants={itemVariants} class="glass-card p-6 rounded-2xl overflow-hidden">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white">Page Performance</h3>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Engagement breakdowns per path</p>
          </div>
          <button class="text-xs text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1 font-semibold">
            <span>View Full Log</span>
            <ExternalLink size={12} />
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-200/50 dark:border-slate-800/40 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                <th class="pb-3 font-semibold">Page Path</th>
                <th class="pb-3 font-semibold text-right">Unique Views</th>
                <th class="pb-3 font-semibold text-right">Avg. Time on Page</th>
                <th class="pb-3 font-semibold text-right">Bounce Rate</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800/30">
              {pagePerformance.map((page) => (
                <tr key={page.url} class="group hover:bg-slate-50/50 dark:hover:bg-slate-900/25">
                  <td class="py-3.5 font-medium text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {page.url}
                  </td>
                  <td class="py-3.5 text-right font-semibold text-slate-900 dark:text-white">{page.views}</td>
                  <td class="py-3.5 text-right text-slate-500 dark:text-slate-400">{page.time}</td>
                  <td class="py-3.5 text-right font-medium text-pink-500">{page.bounce}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};
