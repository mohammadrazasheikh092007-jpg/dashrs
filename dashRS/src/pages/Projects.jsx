import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderPlus, 
  Github, 
  ExternalLink, 
  Search, 
  Trash2, 
  Edit3, 
  Filter, 
  X, 
  Code,
  Globe,
  Database
} from 'lucide-react';

const initialProjects = [
  {
    id: 1,
    title: 'DashRS Dashboard',
    category: 'Fullstack',
    desc: 'Personal career dashboard with glassmorphism layout, Framer Motion, and Tailwind CSS. Built to track education, certifications, and server analytics.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/razasheikh',
    live: '#',
    icon: Database,
    gradient: 'from-violet-500 to-fuchsia-500'
  },
  {
    id: 2,
    title: 'Personal Portfolio Website',
    category: 'Frontend',
    desc: 'Modern, professional, dark UI portfolio showcasing career milestones, certifications, and project repositories.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Git'],
    github: 'https://github.com/razasheikh',
    live: '#',
    icon: Code,
    gradient: 'from-emerald-500 to-teal-500'
  },
  {
    id: 3,
    title: 'IoT Sensor Node Projects',
    category: 'Open Source',
    desc: 'Embedded microcontrollers and internet-connected nodes designed for home environment logging and remote analytics.',
    tech: ['IoT', 'C++', 'ESP32', 'Prompt Engineering'],
    github: 'https://github.com/razasheikh',
    live: '#',
    icon: Globe,
    gradient: 'from-blue-500 to-indigo-500'
  },
  {
    id: 4,
    title: 'Web Development Catalog',
    category: 'Frontend',
    desc: 'A compilation of responsive landing page designs, interface utilities, and interactive web elements.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    github: 'https://github.com/razasheikh',
    live: '#',
    icon: Code,
    gradient: 'from-pink-500 to-orange-500'
  }
];

export const Projects = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Project Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [desc, setDesc] = useState('');
  const [tech, setTech] = useState('');
  const [github, setGithub] = useState('');
  const [live, setLive] = useState('');

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!title || !desc) return;

    const newProj = {
      id: Date.now(),
      title,
      category,
      desc,
      tech: tech.split(',').map(t => t.trim()).filter(Boolean),
      github: github || '#',
      live: live || '#',
      icon: category === 'Fullstack' ? Database : category === 'Open Source' ? Globe : Code,
      gradient: category === 'Fullstack' 
        ? 'from-emerald-500 to-teal-500' 
        : category === 'Open Source' 
        ? 'from-blue-500 to-indigo-500' 
        : 'from-violet-500 to-fuchsia-500'
    };

    setProjects([newProj, ...projects]);
    setIsModalOpen(false);

    // Reset fields
    setTitle('');
    setCategory('Frontend');
    setDesc('');
    setTech('');
    setGithub('');
    setLive('');
  };

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const filteredProjects = projects.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.desc.toLowerCase().includes(search.toLowerCase()) ||
                          p.tech.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div class="space-y-8">
      {/* Header bar */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-extrabold font-display text-slate-950 dark:text-white">Portfolio Manager</h2>
          <p class="text-xs text-slate-400 dark:text-slate-500 mt-1">Manage and edit your showcasing projects</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-violet-500/25 flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <FolderPlus size={18} />
          <span>Add Project</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div class="flex flex-col md:flex-row gap-4 justify-between items-center bg-white/45 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 p-4 rounded-2xl backdrop-blur-md">
        {/* Search */}
        <div class="relative w-full md:w-80">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            class="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200/70 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/60 dark:text-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all"
          />
        </div>

        {/* Tab Filters */}
        <div class="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {['All', 'Frontend', 'Fullstack', 'Open Source'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              class={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                filter === cat 
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid Grid */}
      <motion.div 
        layout
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const ProjectIcon = project.icon;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                class="glass-card rounded-2xl flex flex-col h-[340px] overflow-hidden group hover:shadow-lg dark:hover:shadow-indigo-950/15"
              >
                {/* Decorative Header Block with gradient */}
                <div class={`h-24 bg-gradient-to-r ${project.gradient} p-4 flex items-center justify-between text-white relative`}>
                  <div class="absolute inset-0 bg-black/10 pointer-events-none" />
                  <div class="relative flex items-center gap-3">
                    <div class="h-10 w-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
                      <ProjectIcon size={20} />
                    </div>
                    <span class="text-xs font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Action items overlay */}
                  <div class="flex items-center gap-1.5 relative z-10">
                    <button class="p-1.5 rounded-lg bg-white/10 hover:bg-white/25 transition-all text-white" aria-label="Edit project">
                      <Edit3 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDelete(project.id)}
                      class="p-1.5 rounded-lg bg-white/10 hover:bg-pink-500/80 transition-all text-white" 
                      aria-label="Delete project"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div class="flex-1 p-5 flex flex-col justify-between">
                  <div class="space-y-2">
                    <h3 class="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {project.title}
                    </h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {project.desc}
                    </p>
                  </div>

                  <div class="space-y-4">
                    {/* Tech badging */}
                    <div class="flex flex-wrap gap-1">
                      {project.tech.map((t) => (
                        <span key={t} class="bg-slate-100 dark:bg-slate-800/80 text-[10px] font-bold text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Footer Code Links */}
                    <div class="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium transition-colors"
                      >
                        <Github size={14} />
                        <span>Source Code</span>
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        class="flex items-center gap-1.5 text-xs text-violet-600 dark:text-violet-400 hover:text-violet-700 font-semibold transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
        
        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div class="col-span-full py-16 text-center glass-card rounded-2xl flex flex-col items-center justify-center gap-3">
            <span class="text-4xl">📁</span>
            <h3 class="font-display font-semibold text-slate-700 dark:text-slate-300">No projects found</h3>
            <p class="text-xs text-slate-400 max-w-xs leading-normal">
              Try adjusting your search criteria or category filter, or add a new project.
            </p>
          </div>
        )}
      </motion.div>

      {/* Add Project Modal Popup */}
      <AnimatePresence>
        {isModalOpen && (
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              class="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              class="w-full max-w-lg glass-card rounded-3xl p-6 border border-slate-200/60 dark:border-slate-800/60 shadow-2xl relative z-10"
            >
              <div class="flex items-center justify-between pb-4 border-b border-slate-200/50 dark:border-slate-800/40">
                <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">Add Showcase Project</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  class="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddProject} class="mt-4 space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Project Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Portfolio v2"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                    >
                      <option>Frontend</option>
                      <option>Fullstack</option>
                      <option>Open Source</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-1.5">
                  <label class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Description</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide a brief summary of the codebase and key features..."
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div class="space-y-1.5">
                  <label class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Tech Stack (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. React, Node.js, Redux"
                    value={tech}
                    onChange={(e) => setTech(e.target.value)}
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">GitHub Repo URL</label>
                    <input
                      type="url"
                      placeholder="https://github.com/..."
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Live Deploy URL</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={live}
                      onChange={(e) => setLive(e.target.value)}
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 text-xs focus:outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div class="pt-4 flex items-center justify-end gap-2 border-t border-slate-200/50 dark:border-slate-800/40">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-xs transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    class="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-750 text-white font-semibold text-xs shadow-md shadow-violet-500/10 transition-colors"
                  >
                    Add to Portfolio
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
