import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { useContent } from '../context/ContentContext';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { Layers, ArrowRight } from 'lucide-react';

const Work = () => {
  const { projects } = useContent();
  const [filter, setFilter] = useState('All');

  return (
    <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO 
        title="Our Work | Web Development Projects | Hussain Web Solutions"
        description="Explore Hussain Web Solutions projects: Shopify storefronts, WordPress websites, React web platforms, e-commerce stores and AI automation systems for international businesses."
        canonical="https://hussain-web-solutions.vercel.app/work"
      />
      
      <Reveal>
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
            <Layers size={15} />
            <span>Selected projects</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Website, store and automation projects
          </h1>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Selected WordPress, Shopify, React and automation projects by Hussain Awan.
          </p>
        </div>
      </Reveal>

      {/* Category Pills */}
      <Reveal delay={80}>
        <div className="flex flex-wrap justify-center gap-2.5 mb-14">
          {['All', ...new Set(projects.map(p => p.badge || p.category))].map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)} aria-pressed={filter === category}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filter === category 
                  ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] border border-violet-400/40' 
                  : 'bg-white/[0.04] text-slate-300 hover:text-white border border-white/[0.08] hover:border-violet-500/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </Reveal>

      <p className="text-center text-sm text-slate-400 mb-8" aria-live="polite">Showing {(filter === 'All' ? projects : projects.filter(p => (p.badge === filter || p.category === filter))).length} project(s)</p>
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {(filter === 'All' ? projects : projects.filter(p => (p.badge === filter || p.category === filter))).map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} isFeatured={project.featured} />
        ))}
      </div>

      {/* Bottom CTA Bar */}
      <Reveal delay={120}>
        <div className="mt-20 p-8 rounded-3xl bg-[#0c0f26] border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Have a specific project in mind?</h2>
            <p className="text-sm text-slate-300">Share your goal and our team will suggest a sensible next step.</p>
          </div>
          <Link to="/contact" className="btn-primary py-3 px-6 whitespace-nowrap">
            Start a Project
            <ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>
    </div>
  );
};

export default Work;
