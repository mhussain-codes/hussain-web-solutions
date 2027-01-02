import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { slideInFromLeft, slideInFromRight, slideInFromTop } from '../lib/motion';

const Hero = () => {
  const { heroData, siteInfo } = useContent();
  const [videoReady,setVideoReady]=useState(false);
  useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;let idle;const t=setTimeout(()=>{const load=()=>setVideoReady(true);if('requestIdleCallback' in window)idle=requestIdleCallback(load,{timeout:2500});else load()},1800);return ()=>{clearTimeout(t);if(idle&&'cancelIdleCallback' in window)cancelIdleCallback(idle)}},[]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="about-me" className="relative flex flex-col h-full w-full overflow-hidden">
      {/* Cosmic Inverted Black Hole Video Background */}
      <video
        autoPlay preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20 pointer-events-none opacity-90"
      >
        {videoReady && <source src="/videos/blackhole.webm" type="video/webm" />}
      </video>
      {/* Readability overlay only: background unchanged, text stays readable over bright rings */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/55 to-black/35 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-transparent pointer-events-none" />

      {/* Hero Content */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-12 lg:px-20 mt-32 sm:mt-40 w-full z-[20] max-w-7xl mx-auto min-h-[85vh]"
      >
        {/* Left Column: Copy & CTAs */}
        <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start lg:max-w-[620px]">
          {/* Welcome Box */}
          <motion.div
            variants={slideInFromTop}
            className="Welcome-box max-w-full py-[8px] px-[12px] sm:px-[14px] border border-cyan-200/70 bg-gradient-to-r from-violet-700/90 via-fuchsia-600/85 to-cyan-600/90 backdrop-blur-md shadow-[0_6px_30px_rgba(168,85,247,0.55)]"
          >
            <Sparkles className="text-[#E5E0F0] mr-[10px] h-4 w-4 shrink-0" />
            <span className="Welcome-text text-[11px] leading-snug sm:text-[13px] font-bold tracking-wide whitespace-normal break-words">
              Founder, Hussain Web Solutions | Build. Automate. Grow.
            </span>
          </motion.div>

          {/* Primary Semantic H1 Headline */}
          <motion.h1
            variants={slideInFromLeft(0.5)}
            className="flex flex-col gap-3 mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F8F7FF] tracking-tight leading-[1.15]"
          >
            <span>
              WordPress, Shopify, WooCommerce, SaaS and AI automation for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] to-[#67E8F9]">
                small businesses and agencies
              </span>{' '}
            </span>
          </motion.h1>

          {/* Subtitle Bio */}
          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-base sm:text-lg text-[#D6D1E2] my-4 max-w-[580px] leading-relaxed font-medium"
          >
            We make websites and online stores that are easy for your customers to use and easy for you to manage. Tell us what you need and we will guide you step by step.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={slideInFromLeft(1)} className="flex items-center gap-4 pt-2">
            <a
              href={`${siteInfo?.contact?.whatsappLink || 'https://wa.me/923255269507'}?text=${encodeURIComponent(siteInfo?.contact?.defaultMessage || 'Hi Hussain')}`}
              target="_blank"
              rel="noreferrer noopener"
              className="py-3 px-8 button-primary text-center text-white font-medium cursor-pointer rounded-lg border border-[#7042f88b] shadow-[0_0_20px_rgba(112,66,248,0.4)] hover:shadow-[0_0_30px_rgba(112,66,248,0.6)] transition-all"
            >
              Chat on WhatsApp
            </a>
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="py-3 px-6 text-sm text-white bg-black/55 backdrop-blur-md hover:text-white border border-white/25 hover:border-purple-300/70 rounded-lg transition-all"
            >
              See our work
            </a>
          </motion.div>
          <motion.ul variants={slideInFromLeft(1.1)} className="flex flex-wrap gap-2 pt-2 text-xs text-[#E5E0F0]" aria-label="Core services">
            {[['WordPress websites','/services/wordpress-elementor'],['Shopify stores','/services/shopify-ecommerce'],['Web development','/services/web-development'],['SaaS development','/services/digital-products'],['n8n automation','/services/automation-bots']].map(([s,href]) => <li key={s}><a href={href} className="inline-block rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1.5 text-[#E5E0F0] hover:border-violet-400">{s}</a></li>)}
          </motion.ul>
        </div>

        {/* Right Column: Exact Tech Constellation / Orbital SVG */}
        <motion.div
          variants={slideInFromRight(0.8)}
          className="w-full lg:w-auto h-full flex justify-center items-center mt-12 lg:mt-0 select-none pointer-events-none px-2 sm:px-4"
        >
          <img
            src="/hero-bg.svg"
            alt="WordPress Shopify WooCommerce SaaS dashboard and AI automation services"
            width={620}
            height={620}
            draggable={false}
            fetchPriority="high"
            decoding="async"
            className="hero-tech-panel select-none max-w-[340px] sm:max-w-[480px] lg:max-w-[600px] w-full h-auto p-3 sm:p-5 rounded-[2rem] drop-shadow-[0_0_35px_rgba(112,66,248,0.3)] motion-reduce:animate-none"
            style={{ animationDuration: '6s' }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
