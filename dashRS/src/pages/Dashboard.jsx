import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Award, 
  Code, 
  BookOpen, 
  ArrowUpRight, 
  GitBranch, 
  Sparkles,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Cpu,
  ShieldCheck,
  Terminal
} from 'lucide-react';

const stats = [
  { 
    title: 'Showcase Projects', 
    value: '4 Core', 
    change: 'IoT & Web Dev', 
    isPositive: true,
    icon: Briefcase, 
    color: 'from-violet-500 to-indigo-500', 
    glow: 'glow-card-violet' 
  },
  { 
    title: 'Certifications', 
    value: '4 Programs', 
    change: 'Forage & Tech', 
    isPositive: true,
    icon: Award, 
    color: 'from-blue-500 to-cyan-500', 
    glow: 'glow-card-emerald' 
  },
  { 
    title: 'Hackathons', 
    value: 'NIT Nagpur', 
    change: 'Participant', 
    isPositive: true, 
    icon: Code, 
    color: 'from-amber-500 to-orange-500', 
    glow: 'glow-card-violet' 
  },
  { 
    title: 'B.Tech Course', 
    value: '2025 - Pres.', 
    change: 'Computer Engineering', 
    isPositive: true,
    icon: BookOpen, 
    color: 'from-emerald-500 to-teal-500', 
    glow: 'glow-card-emerald' 
  },
];

const recentProjects = [
  {
    name: 'DashRS Dashboard',
    desc: 'React dashboard with glassmorphism layout, Framer Motion, and Tailwind CSS v4.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    status: 'In Progress',
    link: '#'
  },
  {
    name: 'IoT Sensor Node Node',
    desc: 'Hardware integration project deploying microcontrollers with web server communications.',
    tech: ['IoT', 'C++', 'Hardware API'],
    status: 'Completed',
    link: '#'
  },
];

const skills = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { category: 'Backend & DB', items: ['Node.js', 'Express.js', 'MongoDB', 'SQL'] },
  { category: 'Languages', items: ['Python', 'Java'] },
  { category: 'Tools & Emerging', items: ['Git', 'GitHub', 'IoT', 'Prompt Engineering', 'Data Analytics', 'AI Tools'] }
];

const education = [
  {
    role: 'B.Tech (Computer Engineering)',
    institution: 'Suryodaya College of Engineering & Technology',
    period: '2025 – Present'
  },
  {
    role: '12th Grade (Science)',
    institution: 'Progressive Science Junior College',
    period: 'Completed'
  },
  {
    role: '10th Grade',
    institution: 'Chitransh Academy, Gondia',
    period: 'Completed'
  }
];

const certifications = [
  { name: 'Vista Equity Partners AI in Action', source: 'Forage Virtual Experience' },
  { name: 'Data Analytics Certification', source: 'Professional Course' },
  { name: 'Cybersecurity Analyst Training', source: 'Security Academy' },
  { name: 'AI & Prompt Engineering Specialist', source: 'Emerging Tech Center' }
];

export const Dashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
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
      {/* Welcome Banner */}
      <motion.div 
        variants={itemVariants}
        class="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl dark:shadow-indigo-950/20"
      >
        {/* Animated Background blob */}
        <div class="absolute right-0 top-0 -mr-16 -mt-16 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl animate-pulse-slow" />
        <div class="absolute left-1/3 bottom-0 -ml-16 -mb-16 w-72 h-72 rounded-full bg-pink-500/10 blur-3xl animate-float" />

        <div class="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="space-y-3">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-violet-200">
              <Sparkles size={12} />
              <span>Full-Stack & AI Engineer</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              Hey, I'm Mohammad Raza Salim Sheikh
            </h2>
            <p class="text-slate-300 text-sm max-w-xl font-sans leading-relaxed">
              Based in Gondia, Maharashtra, India. I am a Computer Engineering student building skills at the intersection of full-stack development, AI engineering, and cybersecurity.
            </p>
            <div class="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
              <span class="flex items-center gap-1"><MapPin size={14} class="text-violet-400" /> Gondia, Maharashtra, India</span>
              <span class="flex items-center gap-1"><Mail size={14} class="text-violet-400" /> razasheikh092007@gmail.com</span>
            </div>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <a 
              href="https://linkedin.com/in/mohammad-raza-salim-sheikh-7b5917373" 
              target="_blank" 
              rel="noreferrer" 
              class="px-4 py-2.5 bg-white text-slate-950 hover:bg-slate-100 font-semibold rounded-xl text-xs transition-all duration-300 shadow-md flex items-center gap-2"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://github.com/razasheikh" 
              target="_blank" 
              rel="noreferrer" 
              class="px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl text-xs transition-all duration-300 border border-white/15 flex items-center gap-2"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards Row */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              class={`glass-card p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[140px] ${stat.glow}`}
            >
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-sans">
                  {stat.title}
                </span>
                <div class={`h-10 w-10 rounded-xl bg-gradient-to-tr ${stat.color} flex items-center justify-center text-white shadow-md`}>
                  <Icon size={18} />
                </div>
              </div>

              <div class="mt-4">
                <span class="text-xl font-bold font-display text-slate-950 dark:text-white">
                  {stat.value}
                </span>
                <div class="flex items-center gap-1 mt-1 text-[11px] text-slate-400">
                  <span>{stat.change}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Profile Details, Education, and Skills */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Education Timeline */}
        <motion.div 
          variants={itemVariants}
          class="glass-card p-6 rounded-2xl flex flex-col"
        >
          <div class="mb-5">
            <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white flex items-center gap-2">
              <BookOpen size={18} class="text-violet-500" />
              <span>Education</span>
            </h3>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Academic background timeline</p>
          </div>

          <div class="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800/80 pl-2">
            {education.map((edu, idx) => (
              <div key={edu.role} class="relative pl-6 group">
                {/* Timeline dot */}
                <div class="absolute left-1.5 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 bg-violet-600 group-hover:scale-110 transition-transform shadow-md" />
                <span class="text-[10px] font-bold text-violet-600 dark:text-violet-400">{edu.period}</span>
                <h4 class="text-sm font-bold text-slate-900 dark:text-white mt-0.5 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {edu.role}
                </h4>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications and achievements */}
        <motion.div 
          variants={itemVariants}
          class="glass-card p-6 rounded-2xl flex flex-col justify-between"
        >
          <div>
            <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white flex items-center gap-2">
              <Award size={18} class="text-violet-500" />
              <span>Certifications</span>
            </h3>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Virtual experience & specialties</p>
          </div>

          <div class="mt-5 space-y-4 flex-1">
            {certifications.map((cert) => (
              <div 
                key={cert.name}
                class="p-3.5 rounded-xl border border-slate-200/50 bg-white/30 dark:border-slate-800/40 dark:bg-slate-900/30 flex items-start gap-3 hover:border-violet-500/20 transition-all"
              >
                <div class="h-8 w-8 shrink-0 bg-violet-100 dark:bg-violet-950/50 rounded-lg flex items-center justify-center text-violet-600 dark:text-violet-400">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h4 class="font-semibold text-xs text-slate-900 dark:text-slate-100 leading-snug">
                    {cert.name}
                  </h4>
                  <span class="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                    {cert.source}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills categorised cloud */}
        <motion.div 
          variants={itemVariants}
          class="glass-card p-6 rounded-2xl flex flex-col"
        >
          <div class="mb-5">
            <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white flex items-center gap-2">
              <Code size={18} class="text-violet-500" />
              <span>Technical Skills</span>
            </h3>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Categorized toolsets</p>
          </div>

          <div class="space-y-4 flex-1 overflow-y-auto no-scrollbar">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category} class="space-y-1.5">
                <span class="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                  {skillGroup.category}
                </span>
                <div class="flex flex-wrap gap-1.5">
                  {skillGroup.items.map((item) => (
                    <span 
                      key={item} 
                      class="px-2.5 py-1 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/30 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-violet-500/35 transition-colors duration-250 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Projects Timeline/Row */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Mock Traffic Graph */}
        <motion.div 
          variants={itemVariants}
          class="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col"
        >
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white">Profile Traffic</h3>
              <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Mock analytics representation (weekly)</p>
            </div>
            <span class="flex items-center gap-1 text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
              <ArrowUpRight size={12} />
              <span>+14.2%</span>
            </span>
          </div>

          <div class="flex-1 min-h-[200px] flex flex-col justify-between">
            <div class="relative w-full flex-1 flex items-end">
              <div class="absolute inset-0 grid grid-rows-4 pointer-events-none opacity-40">
                <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
                <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
                <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
                <div class="border-b border-dashed border-slate-200 dark:border-slate-800" />
              </div>

              <svg viewBox="0 0 500 150" class="w-full h-[150px] overflow-visible">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path 
                  d="M0 130 C 50 110, 80 80, 120 90 C 160 100, 200 40, 250 50 C 300 60, 350 100, 400 30 C 450 -10, 500 20, 500 20 L 500 150 L 0 150 Z" 
                  fill="url(#chartGradient)"
                />
                <path 
                  d="M0 130 C 50 110, 80 80, 120 90 C 160 100, 200 40, 250 50 C 300 60, 350 100, 400 30 C 450 -10, 500 20, 500 20" 
                  fill="none" 
                  stroke="#8b5cf6" 
                  stroke-width="3" 
                  stroke-linecap="round"
                />
                <circle cx="120" cy="90" r="5" fill="#8b5cf6" stroke="white" stroke-width="2" />
                <circle cx="250" cy="50" r="5" fill="#8b5cf6" stroke="white" stroke-width="2" />
                <circle cx="400" cy="30" r="5" fill="#8b5cf6" stroke="white" stroke-width="2" />
              </svg>
            </div>
            
            <div class="flex justify-between items-center text-[10px] font-semibold text-slate-400 dark:text-slate-500 pt-4 px-1">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </motion.div>

        {/* Recent Projects List */}
        <motion.div 
          variants={itemVariants}
          class="glass-card p-6 rounded-2xl flex flex-col justify-between"
        >
          <div>
            <h3 class="font-display font-bold text-lg text-slate-950 dark:text-white">Active Projects</h3>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Quick status checklist</p>
          </div>

          <div class="mt-5 space-y-4 flex-1">
            {recentProjects.map((project) => (
              <div 
                key={project.name}
                class="p-4 rounded-xl border border-slate-200/50 bg-white/30 dark:border-slate-800/40 dark:bg-slate-900/30 flex flex-col justify-between gap-3 group hover:border-violet-500/30 transition-all"
              >
                <div>
                  <div class="flex items-center justify-between">
                    <span class="font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {project.name}
                    </span>
                    <span class={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      project.status === 'Completed' 
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <div class="flex items-center justify-between text-[11px] text-slate-400">
                  <div class="flex items-center gap-1.5 font-sans font-semibold">
                    <Sparkles size={12} class="text-violet-500" />
                    <span>Active Showcase</span>
                  </div>
                  <div class="flex items-center gap-1">
                    {project.tech.slice(0, 2).map((t) => (
                      <span key={t} class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-semibold text-slate-500">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
