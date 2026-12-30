import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';

const markets = [
  ['Pakistan','Local market understanding for Pakistani businesses: WhatsApp ordering, cash on delivery where suitable, Urdu and English customer journeys, and pricing pages that make delivery and payment terms clear before checkout.'],
  ['United Arab Emirates','Remote delivery for UAE businesses that need polished English websites, e-commerce product presentation, enquiry automation and clear handover documentation for internal teams.'],
  ['Saudi Arabia','Websites and stores planned for Saudi customers, with careful Arabic-ready structure where required, mobile-first browsing and WhatsApp-led enquiry flows.'],
  ['United Kingdom','UK-focused service pages, accessible layouts, fast mobile performance and clear contact routes for businesses that win work through search and referrals.'],
  ['United States','Conversion-focused websites, Shopify and WooCommerce stores, dashboards and automation for US small businesses that need reliable remote delivery and documented milestones.'],
  ['Canada','Bilingual-ready page structure where needed, accessible design, e-commerce setup and automation that reduces repetitive enquiry handling for Canadian teams.'],
  ['Australia','Timezone-aware project updates, mobile-first storefronts and service websites built for Australian customers searching on phones.'],
  ['Europe','Privacy-conscious forms, accessible interfaces, structured content and multilingual-ready architecture for European businesses expanding online.'],
];

const Markets = () => (
  <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <SEO
      title="Web Agency for Global Markets | Hussain Web Solutions"
      description="Hussain Web Solutions serves Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe with WordPress, Shopify, SaaS and n8n work."
      canonical="https://hussain-web-solutions-gamma.vercel.app/markets"
      jsonLd={{'@context':'https://schema.org','@type':'ProfessionalService',name:'Hussain Web Solutions',url:'https://hussain-web-solutions-gamma.vercel.app/',areaServed:markets.map(([name])=>({'@type':name==='Europe'?'Place':'Country',name})),sameAs:['https://www.linkedin.com/in/m-hussain-masood/','https://www.instagram.com/hussainxwebsolutions/','https://www.facebook.com/share/19oD9ePT1J/','https://www.fiverr.com/hussain5447','https://github.com/mhussain-codes']}}
    />
    <Reveal>
      <div className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-wider text-violet-400">Markets we serve</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 tracking-tight">Web development agency for international businesses</h1>
        <p className="text-slate-300 max-w-3xl mx-auto mt-5 leading-relaxed">Hussain Web Solutions is a remote-first agency. We do not claim offices we do not have. Instead, every market gets the same accountable process: research, clear scope, design approval, tested development, staging preview, launch checks and a documented handover.</p>
      </div>
    </Reveal>
    <div className="grid md:grid-cols-2 gap-6 mb-16">
      {markets.map(([name,text])=>(
        <article key={name} className="cosmic-card p-7">
          <h2 className="text-xl font-bold text-white">Web development for {name}</h2>
          <p className="text-slate-300 mt-3 leading-relaxed">{text}</p>
          <p className="text-sm text-slate-400 mt-4">Services: <Link className="text-violet-300" to="/services/wordpress-elementor">WordPress development</Link>, <Link className="text-violet-300" to="/services/shopify-ecommerce">Shopify and WooCommerce</Link>, <Link className="text-violet-300" to="/services/web-development">web development</Link>, <Link className="text-violet-300" to="/services/digital-products">SaaS development</Link>, <Link className="text-violet-300" to="/services/automation-bots">AI, WhatsApp and n8n automation</Link>, <Link className="text-violet-300" to="/services/performance-optimization">technical SEO</Link>.</p>
        </article>
      ))}
    </div>
    <section className="cosmic-card p-8 sm:p-12 text-center">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Tell us your market and goal</h2>
      <p className="text-slate-300 max-w-2xl mx-auto mt-4">Share your country, customers, current website and the result you need. Hussain will reply with the sensible next step, likely scope and what information is needed for a clear quote.</p>
      <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7"><Link to="/contact" className="btn-primary">Start a project</Link><Link to="/work" className="btn-secondary">See our work</Link></div>
    </section>
  </div>
);
export default Markets;
