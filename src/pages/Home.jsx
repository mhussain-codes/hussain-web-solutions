import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
const Skills=lazy(()=>import('../components/Skills'));
const Encryption=lazy(()=>import('../components/Encryption'));
const Projects=lazy(()=>import('../components/Projects'));
import ServiceCard from '../components/ServiceCard';
import { useContent } from '../context/ContentContext';
import { buildProcessHowTo } from '../data/processSchema';

const BelowFold=({children})=>{const ref=useRef(null);const[show,setShow]=useState(false);useEffect(()=>{const el=ref.current;if(!el||!('IntersectionObserver' in window)){setShow(true);return}const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){setShow(true);o.disconnect()}},{rootMargin:'700px'});o.observe(el);return ()=>o.disconnect()},[]);return <div ref={ref}>{show?children:<div style={{minHeight:600}} aria-hidden="true" />}</div>};
const Home = () => {
  const { services, processSteps, faq, siteInfo } = useContent();
  return (
    <div className="h-full w-full flex flex-col">
      <SEO title="WordPress, Shopify, n8n & SaaS Development | Hussain Web Solutions" description="Hussain Web Solutions builds WordPress and Shopify websites and stores, custom web development, SaaS development and n8n automation for small businesses and agencies." canonical="https://hussain-web-solutions.vercel.app/" jsonLd={[{"@context":"https://schema.org","@type":"ProfilePage","@id":"https://hussain-web-solutions.vercel.app/#profilepage",url:"https://hussain-web-solutions.vercel.app/",name:"M Hussain Masood, Founder of Hussain Web Solutions",mainEntity:{"@id":"https://hussain-web-solutions.vercel.app/#person"}},buildProcessHowTo(processSteps,"https://hussain-web-solutions.vercel.app/#home-process","A simple project process with Hussain Web Solutions")]} />
      <Hero />
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-services">
        <div className="text-center mb-12">
          <h2 id="home-services" className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Web development services</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mt-4">Choose a website, an online store, or simple automation that saves time on customer messages and follow up.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0,6).map((service,index)=><ServiceCard key={service.id} service={service} index={index} />)}
        </div>
        <div className="text-center mt-10"><Link to="/services" className="btn-secondary">Compare all services <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </section>
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-saas">
        <div className="cosmic-card p-8 sm:p-12">
          <p className="text-cyan-300 font-bold text-sm uppercase tracking-wider">SaaS Management System</p>
          <h2 id="home-saas" className="text-3xl sm:text-5xl font-extrabold text-white mt-3">One dashboard for school, hospital, shop and business teams</h2>
          <p className="text-slate-300 mt-4 max-w-3xl leading-relaxed">Manage users, records, payments and reports in one clear system. Made around how your team works, not a confusing ready-made template.</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">{['School Management','Hospital Management','Shop Management','Multi User Dashboard','Dashboard + Reports','Subscription + Billing'].map(x=><li key={x} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-white font-semibold">{x}</li>)}</ul>
          <Link to="/services/digital-products" className="btn-secondary mt-8">See SaaS development <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="py-8 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-white-label">
        <div className="rounded-3xl border border-yellow-300/25 bg-[#0c0f26] p-8 sm:p-12 grid lg:grid-cols-2 gap-8 items-center">
          <div><p className="text-yellow-300 font-bold text-sm uppercase tracking-wider">For other agencies</p><h2 id="home-white-label" className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Your agency sells. We build the website for you, under your name.</h2></div>
          <div><p className="text-slate-300 leading-relaxed">We build WordPress, Shopify, SaaS and n8n automation work for other agencies. You talk to your client, we do the building, and we test everything before we hand it over.</p><a href={`${siteInfo?.contact?.whatsappLink || 'https://wa.me/923255269507'}?text=${encodeURIComponent('WEBSITE - White-label agency partner enquiry. Goal: . Platform: .')}`} target="_blank" rel="noreferrer noopener" className="btn-primary mt-6">Talk to us on WhatsApp</a></div>
        </div>
      </section>
      <BelowFold><Suspense fallback={null}><Skills /><Encryption /><Projects /></Suspense></BelowFold>
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-markets"><div className="cosmic-card p-8 sm:p-12"><h2 id="home-markets" className="text-3xl sm:text-4xl font-extrabold text-white">We work with clients in many countries</h2><p className="text-slate-300 mt-4 max-w-3xl leading-relaxed">We work online with businesses in Pakistan, the UAE, Saudi Arabia, the UK, USA, Canada, Australia and Europe. You see the work before it goes live, we reply in your working hours, and we test everything before handover.</p><ul className="flex flex-wrap gap-2 mt-6">{['Pakistan','UAE','Saudi Arabia','United Kingdom','USA','Canada','Australia','Europe'].map(m=><li key={m} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200">{m}</li>)}</ul><Link to="/markets" className="btn-secondary mt-7">See the countries we work with <ArrowRight size={16} aria-hidden="true" /></Link></div></section>
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full" aria-labelledby="home-process">
        <div className="text-center mb-12"><h2 id="home-process" className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">A simple project process</h2><p className="text-slate-300 mt-4">You always know what is being built, what Hussain needs from you and what happens next.</p></div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(processSteps||[]).map(step=>(<li key={step.step} className="cosmic-card p-6"><span className="text-violet-400 font-extrabold">{step.step}</span><h3 className="text-white font-bold mt-2 mb-2">{step.title}</h3><p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p></li>))}
        </ol>
        <div className="mt-12 rounded-3xl border border-violet-500/30 bg-[#0c0f26] p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Start your project on WhatsApp</h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-7">Send us a message and tell us what you want to make. We will reply with the next step and what we need to give you a clear price.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3"><a href={`${siteInfo?.contact?.whatsappLink || 'https://wa.me/923255269507'}?text=${encodeURIComponent('WEBSITE - Hi Hussain, my goal is: . My platform is: .')}`} target="_blank" rel="noreferrer noopener" className="btn-primary">Chat on WhatsApp</a><Link to="/faq" className="btn-secondary">Read common questions</Link></div>
        </div>
      </section>
      <section className="pb-20 px-4 sm:px-8 max-w-5xl mx-auto w-full" aria-labelledby="home-faq"><h2 id="home-faq" className="text-3xl sm:text-4xl font-extrabold text-white text-center mb-8">Common questions</h2><div className="space-y-4">{(faq||[]).slice(0,4).map(item=><details key={item.question} className="cosmic-card p-6"><summary className="text-white font-bold cursor-pointer">{item.question}</summary><p className="text-slate-300 mt-3 leading-relaxed">{item.answer}</p></details>)}</div><div className="text-center mt-8"><Link to="/faq" className="btn-secondary">Read all FAQs <ArrowRight size={16} aria-hidden="true" /></Link></div></section>
    </div>
  );
};
export default Home;
