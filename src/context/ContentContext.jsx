import React, { createContext, useContext, useState, useEffect } from 'react';
import { siteInfo as defaultSiteInfo } from '../data/site';
import { projects as defaultProjects } from '../data/projects';
import { services as defaultServices } from '../data/services';
import { faq as defaultFaq } from '../data/faq';

const STORAGE_KEY = 'hws_site_content_v11';

const defaultHeroData = {
  statusBadge: "Founder, Hussain Web Solutions | Build. Automate. Grow.",
  headlinePart1: "WordPress Shopify and",
  headlineGradient: "AI Automation.",
  subheading: "WordPress, Shopify, WooCommerce, SaaS dashboards and AI automation for small businesses and agencies.",
  description: "Websites, stores and dashboards for small businesses, plus white-label delivery for digital agencies.",
  locationText: "Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe",
  quickContactText: "Direct WhatsApp Communication"
};

const defaultProcessSteps = [
  {
    step: '01',
    title: 'Understand your goal',
    desc: 'We talk about your business, your customers, and what the website must do for you.',
    badge: 'Stage 1'
  },
  {
    step: '02',
    title: 'Design the pages',
    desc: 'We design clear pages that look good and are easy to use on phones first.',
    badge: 'Stage 2'
  },
  {
    step: '03',
    title: 'Build it',
    desc: 'We build your WordPress, Shopify, web or SaaS project and connect the tools you need.',
    badge: 'Stage 3'
  },
  {
    step: '04',
    title: 'Testing & Launch',
    desc: 'We test on phone and computer and check Google search basics before launch.',
    badge: 'Stage 4'
  }
];

const defaultAboutData = {
  tagline: "Pragmatic Web Engineering & Conversion Focus",
  paragraphs: [
    "Hussain Web Solutions is led by founder M Hussain Masood, a WordPress and Shopify developer building WooCommerce stores, SaaS management systems, dashboards and AI automation for small businesses and agency partners.",
    "Delivery is practical: research first, clear scope, mobile-first design, secure development, tested releases and honest reporting.",
    "Beyond websites, Hussain Web Solutions builds AI, WhatsApp and n8n automation for enquiries, lead follow up, reporting and everyday operations, with human approval kept where money, customers or commitments are involved."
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
    { title: "Business-First", desc: "Every page and button is made to help your customers take the next step." },
    { title: "Fast and ready for Google", desc: "Fast loading on phones and clear information for Google search." },
    { title: "Clean and simple build", desc: "Built in a clean way, so it stays easy to update later." },
    { title: "Clear Communication", desc: "Clear updates at every step, in your working hours, wherever you are." }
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
