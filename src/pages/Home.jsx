import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Encryption from '../components/Encryption';
import Projects from '../components/Projects';
import ServiceCard from '../components/ServiceCard';
import { useContent } from '../context/ContentContext';

const Home = () => {
  const { services, processSteps } = useContent();
  return (
    <div className="h-full w-full flex flex-col">
      <SEO title="Hussain Web Solutions | Web Development, Shopify and AI Automation Agency" description="Hussain Web Solutions is a web development agency for WordPress, WooCommerce, Shopify, custom web applications and AI automation across Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe." canonical="https://hussain-web-solutions.vercel.app/" />
      <Hero />
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-services">
        <div className="text-center mb-12">
          <h2 id="home-services" className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Web development services</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mt-4">Choose a complete website, an online store, or automation that saves time on enquiries and follow up.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0,6).map((service,index)=><ServiceCard key={service.id} service={service} index={index} />)}
        </div>
        <div className="text-center mt-10"><Link to="/services" className="btn-secondary">Compare all services <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </section>
      <Skills />
      <Encryption />
      <Projects />
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-markets"><div className="cosmic-card p-8 sm:p-12"><h2 id="home-markets" className="text-3xl sm:text-4xl font-extrabold text-white">An agency built for international delivery</h2><p className="text-slate-300 mt-4 max-w-3xl leading-relaxed">Hussain Web Solutions works remotely with businesses in Pakistan, the UAE, Saudi Arabia, the UK, USA, Canada, Australia and Europe. Clear milestones, staging previews, timezone-aware communication and tested handovers keep every project moving without confusion.</p><ul className="flex flex-wrap gap-2 mt-6">{['Pakistan','UAE','Saudi Arabia','United Kingdom','USA','Canada','Australia','Europe'].map(m=><li key={m} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200">{m}</li>)}</ul><Link to="/markets" className="btn-secondary mt-7">See how we serve each market <ArrowRight size={16} aria-hidden="true" /></Link></div></section>
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-process">
        <div className="text-center mb-12"><h2 id="home-process" className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">A simple project process</h2><p className="text-slate-300 mt-4">You always know what is being built, what our team needs from you and what happens next.</p></div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(processSteps||[]).map(step=>(<li key={step.step} className="cosmic-card p-6"><span className="text-violet-400 font-extrabold">{step.step}</span><h3 className="text-white font-bold mt-2 mb-2">{step.title}</h3><p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p></li>))}
        </ol>
        <div className="mt-12 rounded-3xl border border-violet-500/30 bg-[#0c0f26] p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Have a website, store or automation idea?</h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-7">Share your goal and current situation. Our team will reply with the sensible next step and what information is needed for a scoped quote.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3"><Link to="/contact" className="btn-primary">Start a project</Link><Link to="/faq" className="btn-secondary">Read common questions</Link></div>
        </div>
      </section>
    </div>
  );
};
export default Home;
