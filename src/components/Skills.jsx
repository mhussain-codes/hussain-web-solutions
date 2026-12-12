import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { slideInFromLeft, slideInFromTop } from '../lib/motion';

const SKILLS = [
  { name: 'WordPress', image: 'wordpress.svg' },
  { name: 'WooCommerce', image: 'woocommerce.svg' },
  { name: 'Shopify', image: 'shopify.svg' },
  { name: 'React', image: 'react.png' },
  { name: 'JavaScript', image: 'js.png' },
  { name: 'Tailwind CSS', image: 'tailwind.png' },
  { name: 'HTML', image: 'html.png' },
  { name: 'CSS', image: 'css.png' },
  { name: 'n8n Automation', image: 'n8n.svg' },
  { name: 'AI Automation', image: 'ai-automation.svg' },
  { name: 'Node.js Basics', image: 'node.png' },
  { name: 'Java', image: 'java.svg' },
  { name: 'Python', image: 'python.svg' },
  { name: 'C++', image: 'cpp.svg' },
  { name: 'Hosting & Deployment', image: 'hostinger.svg' },
];

const Skills = () => (
  <section id="skills" className="relative overflow-hidden py-20 px-4 max-w-7xl mx-auto">
    <div className="text-center z-10 relative">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInFromTop} className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] mx-auto">
        <Sparkles className="text-[#b49bff] mr-[10px] h-4 w-4" aria-hidden="true" />
        <span className="Welcome-text text-[13px] font-semibold">Tools our team uses for client work</span>
      </motion.div>
      <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInFromLeft(0.3)} className="text-3xl sm:text-4xl text-white font-extrabold mt-4 tracking-tight">
        WordPress, Shopify and automation tools
      </motion.h2>
      <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-sm sm:text-base">The right platform depends on your goal, budget and how easily you want to update the site yourself. We explain the options before building.</p>
    </div>
    <ul className="relative z-10 mt-10 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto" aria-label="Technical skills">
      {SKILLS.map((skill, i) => (
        <motion.li key={skill.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.35 }} className={`flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2.5 sm:px-3.5 py-2.5 min-w-0 ${i===SKILLS.length-1?'col-span-2 justify-self-center w-fit max-w-full px-4 sm:w-auto sm:max-w-none':''}`}>
          <img src={`/skills/${skill.image}`} width={28} height={28} alt="" aria-hidden="true" className="h-7 w-7 object-contain" loading="lazy" decoding="async" />
          <span className="text-xs sm:text-sm font-medium text-slate-200 whitespace-normal text-center sm:text-left">{skill.name}</span>
        </motion.li>
      ))}
    </ul>
  </section>
);
export default Skills;
