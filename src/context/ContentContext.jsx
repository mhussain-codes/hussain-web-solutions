import React, { createContext, useContext, useState, useEffect } from 'react';
import { siteInfo as defaultSiteInfo } from '../data/site';
import { projects as defaultProjects } from '../data/projects';
import { services as defaultServices } from '../data/services';
import { faq as defaultFaq } from '../data/faq';

const STORAGE_KEY = 'hws_site_content_v2';

const defaultHeroData = {
  statusBadge: "WordPress + Shopify + AI Automation Developer",
  headlinePart1: "WordPress Shopify and",
  headlineGradient: "AI Automation.",
  subheading: "I build business websites, WooCommerce and Shopify stores, and practical automation workflows.",
  description: "I am a BS Computer Science student building towards Agentic AI. Through Hussain Web Solutions I help small businesses with WordPress, WooCommerce, Shopify, React and practical AI automation.",
  locationText: "Remote Worldwide (UAE, UK, AUS, PK)",
  quickContactText: "Direct WhatsApp Communication"
};

const defaultProcessSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'We define the core business goal, target audience, technical requirements, and milestone roadmap.',
    badge: 'Stage 1'
  },
  {
    step: '02',
    title: 'Architecture & UI',
    desc: 'Creating clear wireframes, layout structures, and mobile-first component patterns.',
    badge: 'Stage 2'
  },
  {
    step: '03',
    title: 'Clean Development',
    desc: 'Engineering with modern React, Shopify Liquid, or WordPress. Adding custom logic and API automation.',
    badge: 'Stage 3'
  },
  {
    step: '04',
    title: 'Testing & Launch',
    desc: 'Mobile, browser, content and basic SEO checks before go-live.',
    badge: 'Stage 4'
  }
];

const defaultAboutData = {
  tagline: "Pragmatic Web Engineering & Conversion Focus",
  paragraphs: [
    "I am Hussain Awan, a WordPress + Shopify + AI Automation Developer and BS Computer Science student at University of Haripur. I am building towards Agentic AI while delivering practical websites, online stores and automation workflows.",
    "I believe in practical solutions, performance optimization, and clear communication across global time zones. Whether crafting custom Shopify themes from Liquid code or building interactive React dashboards, I prioritize code cleanliness, maintainability, and real business value.",
    "Beyond website builds, I am learning and building practical AI, WhatsApp and n8n automation for enquiries, lead follow up and everyday business workflows."
  ],
  skills: [
    'React.js',
    'Tailwind CSS',
    'Shopify & Liquid',
    'WordPress',
    'WooCommerce',
    'JavaScript (ES6+)',
    'Vite',
    'Node.js & APIs',
    'WhatsApp Automation',
    'HTML5 / Semantic Web',
    'Git & GitHub',
    'Netlify & Vercel'
  ],
  principles: [
    { title: "Business-First", desc: "Every line of code and design element serves your underlying conversion or operational goal." },
    { title: "Performance & SEO", desc: "Checks for mobile layout and performance basics, mobile-friendly loading, and structured JSON-LD schema." },
    { title: "Clean Architecture", desc: "Maintainable, modern code with careful dependencies and maintainable setup." },
    { title: "Clear Communication", desc: "Transparent milestone updates across global time zones (UAE, UK, Australia, Worldwide)." }
  ]
};

const ContentContext = createContext(null);

// Helper to safely re-attach icon components when loaded from localStorage
const hydrateServices = (rawServices) => {
  if (!Array.isArray(rawServices) || rawServices.length === 0) return defaultServices;
  return rawServices.map(s => {
    const defaultMatch = defaultServices.find(d => d.id === s.id);
    return {
      ...defaultMatch,
      ...s,
      icon: (typeof s.icon === 'function' ? s.icon : defaultMatch?.icon) || defaultServices[0]?.icon
    };
  });
};

export const ContentProvider = ({ children }) => {
  // Load initial content from localStorage or defaults
  const [content, setContent] = useState(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          siteInfo: parsed.siteInfo || defaultSiteInfo,
          heroData: parsed.heroData || defaultHeroData,
          projects: parsed.projects || defaultProjects,
          services: hydrateServices(parsed.services || defaultServices),
          processSteps: parsed.processSteps || defaultProcessSteps,
          aboutData: parsed.aboutData || defaultAboutData,
          faq: parsed.faq || defaultFaq,
        };
      }
    } catch (e) {
      console.warn("Could not parse saved content from storage", e);
    }
    return {
      siteInfo: defaultSiteInfo,
      heroData: defaultHeroData,
      projects: defaultProjects,
      services: defaultServices,
      processSteps: defaultProcessSteps,
      aboutData: defaultAboutData,
      faq: defaultFaq,
    };
  });

  // Save content to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (e) {
      console.error("Failed to save content to storage", e);
    }
  }, [content]);

  // Section updater methods
  const updateSiteInfo = (newSiteInfo) => {
    setContent(prev => ({ ...prev, siteInfo: { ...prev.siteInfo, ...newSiteInfo } }));
  };

  const updateHeroData = (newHeroData) => {
    setContent(prev => ({ ...prev, heroData: { ...prev.heroData, ...newHeroData } }));
  };

  const updateProjects = (newProjects) => {
    setContent(prev => ({ ...prev, projects: newProjects }));
  };

  const updateServices = (newServices) => {
    setContent(prev => ({ ...prev, services: newServices }));
  };

  const updateProcessSteps = (newSteps) => {
    setContent(prev => ({ ...prev, processSteps: newSteps }));
  };

  const updateAboutData = (newAboutData) => {
    setContent(prev => ({ ...prev, aboutData: { ...prev.aboutData, ...newAboutData } }));
  };

  const updateFaq = (newFaq) => {
    setContent(prev => ({ ...prev, faq: newFaq }));
  };

  const resetToDefaults = () => {
    const initial = {
      siteInfo: defaultSiteInfo,
      heroData: defaultHeroData,
      projects: defaultProjects,
      services: defaultServices,
      processSteps: defaultProcessSteps,
      aboutData: defaultAboutData,
      faq: defaultFaq,
    };
    setContent(initial);
    localStorage.removeItem(STORAGE_KEY);
    return true;
  };

  const exportBackupJson = () => {
    return JSON.stringify(content, null, 2);
  };

  const importBackupJson = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object') throw new Error("Invalid JSON structure");
      setContent({
        siteInfo: parsed.siteInfo || defaultSiteInfo,
        heroData: parsed.heroData || defaultHeroData,
        projects: parsed.projects || defaultProjects,
        services: parsed.services || defaultServices,
        processSteps: parsed.processSteps || defaultProcessSteps,
        aboutData: parsed.aboutData || defaultAboutData,
        faq: parsed.faq || defaultFaq,
      });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  return (
    <ContentContext.Provider
      value={{
        ...content,
        updateSiteInfo,
        updateHeroData,
        updateProjects,
        updateServices,
        updateProcessSteps,
        updateAboutData,
        updateFaq,
        resetToDefaults,
        exportBackupJson,
        importBackupJson
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
