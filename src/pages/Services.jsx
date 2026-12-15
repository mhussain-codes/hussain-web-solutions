import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { Code2, ArrowRight } from 'lucide-react';

const Services = () => {
  const { services, processSteps } = useContent();
  return (
    <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO 
        title="WordPress Shopify WooCommerce SaaS AI Automation Services | Hussain Web Solutions"
        description="WordPress, WooCommerce, Shopify, SaaS management systems, React dashboards, WhatsApp and n8n AI automation, landing pages and redesign for small businesses and agencies."
        canonical="https://hussain-web-solutions.vercel.app/services"
        jsonLd={{"@context":"https://schema.org","@type":"ItemList",name:"Hussain Web Solutions services",itemListElement:services.map((s,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Service",name:s.title,description:s.description,provider:{"@type":"ProfessionalService",name:"Hussain Web Solutions",url:"https://hussain-web-solutions.vercel.app/"},areaServed:["Pakistan","United Arab Emirates","Saudi Arabia","United Kingdom","United States","Canada","Australia","Europe"],url:`https://hussain-web-solutions.vercel.app/services/${s.id}`}}))}}
      />
      <Reveal>
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
            <Code2 size={15} />
            <span>Websites, stores and automation</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            WordPress, Shopify, WooCommerce, SaaS and AI automation services
          </h1>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Agency delivery for growing businesses: business websites, WooCommerce and Shopify stores, React web applications, ERP and CRM systems, and automation for enquiries, orders and follow up.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>

      <section className="mb-20 space-y-6" aria-labelledby="service-details"><h2 id="service-details" className="text-2xl sm:text-3xl font-extrabold text-white text-center">What each service includes</h2>{services.map(s=>(<article key={s.id} id={s.id} className="cosmic-card p-7 scroll-mt-28"><h3 className="text-xl font-bold text-white">{s.title}</h3><p className="text-slate-300 mt-3 leading-relaxed">{s.description} Hussain Web Solutions plans the scope, design, content structure, integrations, testing and handover before development starts, so clients in every market know exactly what will be delivered.</p><ul className="grid sm:grid-cols-2 gap-2 mt-4">{s.deliverables.map(d=><li key={d} className="text-sm text-slate-300">• {d}</li>)}</ul><span className="flex flex-wrap gap-x-6 gap-y-2 mt-5"><Link to={`/services/${s.id}`} className="text-violet-300 font-semibold">{s.title} details</Link><Link to={`/book-meeting?service=${encodeURIComponent(s.title)}`} className="text-violet-300 font-semibold">Discuss {s.title}</Link></span></article>))}</section>
      <section className="mb-20" aria-labelledby="services-process">
        <h2 id="services-process" className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-8">How a project works</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{(processSteps||[]).map(step=>(<li key={step.step} className="cosmic-card p-6"><span className="text-violet-400 font-extrabold">{step.step}</span><h3 className="text-white font-bold mt-2 mb-2">{step.title}</h3><p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p></li>))}</ol>
        <p className="text-center text-sm text-slate-300 max-w-2xl mx-auto mt-8">Pricing depends on pages or products, features, integrations and content readiness. Share those details for a clear scoped quote. Hosting, themes, apps and API fees are separate unless agreed in writing.</p>
      </section>
      <Reveal delay={100}>
        <div className="rounded-3xl p-10 md:p-16 text-center bg-gradient-to-b from-[#111438] to-[#0a0c20] border border-violet-500/30 shadow-[0_0_50px_rgba(139,92,246,0.15)] max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Uncertain which stack best fits your goals?</h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Let's evaluate your business scope, target audience, and maintenance preferences to recommend the most cost-effective and scalable architecture.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <WhatsAppButton className="w-full sm:w-auto" />
            <Link to="/contact" className="btn-secondary w-full sm:w-auto">
              <span>Request a scoped quote</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default Services;
