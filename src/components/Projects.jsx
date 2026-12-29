import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, ChevronLeft, ChevronRight, Sparkles, Layers } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import timecraftFullImg from '../assets/images/timecraft-full-20261216.webp';
import uniqueMatchFullImg from '../assets/images/unique-match-maker-full-20261216.webp';

// Safe image resolver to ensure images always load
const resolveImage = (img, id) => {
  if (id === 'timecraft-shopify-theme') return timecraftFullImg;
  if (id === 'unique-match-maker') return uniqueMatchFullImg;
  if (typeof img === 'string' && (img.startsWith('http') || img.startsWith('data:') || img.startsWith('/'))) return img;
  const fallbackMap = {'at-brand':'/images/at-brand-20261216.webp','cherryflows':'/images/cherryflows-20261216.webp','rainbow-factory':'/images/rainbow-factory-20261216.webp','copypaste-chat':'/images/copypaste-chat-20261216.webp','aleeza-designer-demo':'/images/aleeza-designer-demo-20261216.webp','garbtogs-industry':'/images/garbtogs-industry-custom-apparel-manufacturer-website-sialkot.webp'};
  return fallbackMap[id] || '/images/at-brand-20261216.webp';
};

const Projects = () => {
  const { projects } = useContent();
  const [filter, setFilter] = useState('All');
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);

  // Predefined high-fidelity outlines matching the style in the user's sample image
  const projectOutlines = {};

  // All 8 projects with resolved images and comprehensive outlines
  const rawProjects = (projects && projects.length > 0 ? projects : []);

  const sortedProjects = [...rawProjects];

  const allProjects = sortedProjects.map(p => ({
    ...p,
    outlineText: projectOutlines[p.id] || p.overview || p.description,
    resolvedImage: resolveImage(p.image, p.id)
  }));

  // Top 2 Recent Featured Projects (Showcased in Staggered Frosted-Glass Hero Style)
  const topTwoProjects = allProjects.slice(0, 2);

  // The remaining projects (Showcased in the interactive Compact Section)
  const remainingProjects = allProjects.slice(2);

  const filteredRemaining = filter === 'All' 
    ? remainingProjects 
    : remainingProjects.filter(p => p.category?.toLowerCase().includes(filter.toLowerCase()) || p.badge?.toLowerCase().includes(filter.toLowerCase()));

  const handlePrev = () => {
    setActiveCarouselIdx(prev => (prev === 0 ? filteredRemaining.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveCarouselIdx(prev => (prev === filteredRemaining.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="projects" className="flex flex-col items-center justify-center py-20 px-4 sm:px-8 max-w-7xl mx-auto z-[20] w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <div className="Welcome-box py-[6px] px-[14px] border border-[#7042f88b] mx-auto mb-3">
          <Sparkles className="text-[#b49bff] mr-[8px] h-4 w-4" />
          <span className="Welcome-text text-[12px] font-semibold">Featured Work &amp; Case Studies</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#F8F7FF] tracking-tight">
          Agency Work
        </h2>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto mt-3">
          TimeCraft demo theme, ecommerce, WordPress, React, marketplace, web app and booking demo work.
        </p>
      </motion.div>

      {/* ========================================================================= */}
      {/* PART 1: TOP 2 RECENT PROJECTS (Exact Staggered Layout from Sample Image 2)  */}
      {/* ========================================================================= */}
      <div className="w-full space-y-28 mb-24">
        {topTwoProjects.map((project, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 w-full"
            >
              {/* Project Image Column with Full-Page Screenshot Auto-Scroll on Hover */}
              <div
                className={`lg:col-span-7 w-full relative rounded-3xl overflow-hidden border border-[#2A0E61] bg-[#0c0f26]/80 shadow-[0_0_50px_rgba(112,66,248,0.25)] group ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="fullpage-scroll-box h-[380px] sm:h-[460px] w-full relative overflow-hidden bg-black/40">
                  <img
                    src={project.resolvedImage}
                    alt={project.alt || `${project.name} - ${project.badge || project.category} by M Hussain Masood`}
                    className="scrollable-img"
                    loading="lazy"
                    decoding="async"
                  />
                  {/* Floating Hover Indicator Badge */}
                  <div className="absolute top-3.5 right-3.5 z-10 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-purple-500/30 text-[11px] text-purple-200 font-medium pointer-events-none transition-opacity duration-300 group-hover:opacity-30 flex items-center gap-1.5 shadow-lg">
                    <span>Hover to preview</span>
                  </div>
                  {/* Bottom Vignette Gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#08091a]/80 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text Column - Strictly positioned on the side with zero overlap on the image */}
              <div
                className={`lg:col-span-5 w-full z-20 flex flex-col justify-center ${
                  isEven
                    ? 'lg:order-1'
                    : 'lg:order-2'
                }`}
              >
                {/* Header Outline Information */}
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-400 block mb-1.5">
                    Featured Project
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
                    {project.name}
                  </h3>
                </div>

                {/* Frosted Glass Outline Paragraph */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#08091a]/90 backdrop-blur-2xl border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:border-purple-500/50 transition-all duration-300 text-gray-300 text-sm leading-relaxed">
                  {project.outlineText}
                </div>

                {/* Technologies pills */}
                {project.technologies && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.slice(0, 5).map(tech => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-medium text-purple-200 bg-purple-950/60 border border-purple-500/30 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Minimalist Globe Icon Link (Exact Image 2 Style) */}
                <div className="mt-5 flex items-center gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/60 hover:bg-purple-600/20 text-white text-xs font-semibold transition-all group/link"
                    aria-label={`Visit ${project.name}`}
                  >
                    <Globe size={16} className="text-purple-400 group-hover/link:rotate-45 transition-transform" />
                    <span>View project</span>
                    <ExternalLink size={12} className="opacity-70 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                  <span className="text-xs text-gray-500 font-mono">Project 0{idx + 1} of 0{allProjects.length}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* PART 2: COMPACT INNOVATIVE SHOWCASE FOR REMAINING WEBSITES (Page Lamba Na Ho) */}
      {/* ========================================================================= */}
      <div className="w-full pt-12 border-t border-white/[0.08]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">
              <Layers size={14} />
              <span>More selected work</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              More Projects and Web Apps
            </h3>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/50 hover:bg-purple-600/20 text-white transition-all cursor-pointer"
              aria-label="Previous Project"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/50 hover:bg-purple-600/20 text-white transition-all cursor-pointer"
              aria-label="Next Project"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {['All', 'E-Commerce', 'Web Applications', 'Corporate'].map(cat => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); setActiveCarouselIdx(0); }} aria-pressed={filter === cat}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] border border-purple-400/40'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white border border-white/10 hover:border-purple-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Card Interactive Grid of Remaining Projects (Image 1 Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRemaining.map((project, idx) => {
            const isHighlighted = idx === activeCarouselIdx;
            return (
              <motion.a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noreferrer noopener"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`group relative overflow-hidden rounded-2xl shadow-xl transition-all duration-300 flex flex-col ${
                  isHighlighted 
                    ? 'border-2 border-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.35)] -translate-y-2 bg-[#0c0e29]/90' 
                    : 'border border-[#2A0E61] hover:border-purple-500/60 bg-[#08091a]/80 hover:-translate-y-1'
                }`}
              >
                {/* Image Preview with Smooth Auto-Scroll on Hover */}
                <div className="fullpage-scroll-box compact-scroll-box relative w-full h-[220px] overflow-hidden bg-black/50 border-b border-[#2A0E61]/60">
                  <img
                    src={project.resolvedImage}
                    alt={project.alt || `${project.name} - ${project.badge || project.category} by M Hussain Masood`}
                    className="scrollable-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08091a]/60 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Category badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="px-2.5 py-1 text-[10px] font-bold text-white bg-purple-950/80 border border-purple-500/40 rounded-full backdrop-blur-md shadow-sm">
                      {project.badge || project.category}
                    </span>
                  </div>

                  {/* Micro hover indicator badge */}
                  <div className="absolute bottom-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm border border-white/10 text-[9px] text-purple-200 pointer-events-none transition-opacity duration-300 group-hover:opacity-20 flex items-center gap-1">
                    <span>Hover to preview</span>
                  </div>
                </div>

                {/* Outline Text & Details */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors flex items-center justify-between">
                      <span>{project.name}</span>
                      <ExternalLink size={15} className="text-gray-400 group-hover:text-purple-400 transition-colors shrink-0 ml-2" />
                    </h4>
                    <p className="mt-2.5 text-xs text-gray-300 line-clamp-3 leading-relaxed">
                      {project.outlineText}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-purple-400">
                    <span className="flex items-center gap-1.5">
                      <Globe size={13} />
                      <span>View project</span>
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform">↗</span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
