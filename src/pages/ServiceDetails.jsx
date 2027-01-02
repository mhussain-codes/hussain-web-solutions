import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import WhatsAppButton from '../components/WhatsAppButton';
import { services } from '../data/services';
import { serviceDetails } from '../data/serviceDetails';
import { projects } from '../data/projects';

const SITE = 'https://hussain-web-solutions.vercel.app';
const AREAS = ['Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Europe'];

const ServiceDetails = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  const detail = serviceDetails.find((s) => s.id === id);

  if (!service || !detail) {
    return (
      <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <SEO title="Service Not Found | Hussain Web Solutions" description="This service page does not exist. Browse Hussain Web Solutions services instead." canonical={`${SITE}/services`} noindex />
        <h1 className="text-3xl font-extrabold text-white mb-4">Service not found</h1>
        <p className="text-slate-300 mb-8">The service you are looking for is not listed. Browse all Hussain Web Solutions services instead.</p>
        <Link to="/services" className="btn-secondary inline-flex items-center gap-2">View all services <ArrowRight size={15} /></Link>
      </div>
    );
  }

  const related = projects.filter((p) => detail.relatedProjects.includes(p.id));
  const otherServices = services.filter((s) => s.id !== service.id);
  const canonical = `${SITE}/services/${service.id}`;

  return (
    <div className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title={detail.metaTitle}
        description={detail.metaDescription}
        canonical={canonical}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: detail.metaDescription,
            url: canonical,
            provider: { '@type': 'ProfessionalService', '@id': `${SITE}/#organization`, name: 'Hussain Web Solutions', url: `${SITE}/` },
            areaServed: AREAS.map((name) => ({ '@type': name === 'Europe' ? 'Place' : 'Country', name })),
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${service.title} includes`,
              itemListElement: detail.includes.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item.title, description: item.desc } }))
            }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: detail.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
          }
        ]}
      />
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-wider text-violet-400 mb-3">
          <Link to="/services" className="hover:text-violet-300">Services</Link> / {service.category}
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">{detail.heading}</h1>
        {detail.intro.map((para) => (
          <p key={para.slice(0, 40)} className="text-base text-slate-300 leading-relaxed mb-5">{para}</p>
        ))}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 mb-16">
          <Link to={`/book-meeting?service=${encodeURIComponent(service.title)}`} className="btn-secondary inline-flex items-center justify-center gap-2">
            Discuss {service.title} <ArrowRight size={15} />
          </Link>
          <WhatsAppButton />
        </div>
      </Reveal>

      <section aria-labelledby="service-includes" className="mb-16">
        <h2 id="service-includes" className="text-2xl sm:text-3xl font-extrabold text-white mb-8">What this service includes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {detail.includes.map((item) => (
            <article key={item.title} className="cosmic-card p-7">
              <h3 className="text-lg font-bold text-white mb-2 flex items-start gap-2">
                <CheckCircle2 size={18} className="text-violet-400 shrink-0 mt-1" aria-hidden="true" /> {item.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="service-best-for" className="mb-16">
        <h2 id="service-best-for" className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Who this is for</h2>
        <ul className="space-y-3">
          {detail.bestFor.map((item) => (
            <li key={item} className="text-slate-300 flex items-start gap-2">
              <CheckCircle2 size={16} className="text-violet-400 shrink-0 mt-1" aria-hidden="true" /> {item}
            </li>
          ))}
        </ul>
        <p className="text-slate-300 mt-6 leading-relaxed">
          Hussain Web Solutions serves clients in Pakistan, the UAE, Saudi Arabia, the UK, USA, Canada, Australia and Europe. See the <Link to="/markets" className="text-violet-300 font-semibold hover:text-violet-200">markets we serve</Link> or read <Link to="/faq" className="text-violet-300 font-semibold hover:text-violet-200">common questions about working with the agency</Link>.
        </p>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="service-work" className="mb-16">
          <h2 id="service-work" className="text-2xl sm:text-3xl font-extrabold text-white mb-8">Related work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((project) => (
              <Link key={project.id} to={`/work/${project.id}`} className="cosmic-card p-6 block group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">{project.category}</p>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">{project.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="service-faq" className="mb-16">
        <h2 id="service-faq" className="text-2xl sm:text-3xl font-extrabold text-white mb-8">{service.title} questions</h2>
        <div className="space-y-6">
          {detail.faqs.map((faq) => (
            <article key={faq.q} className="cosmic-card p-7">
              <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{faq.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="other-services" className="mb-16">
        <h2 id="other-services" className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Other Hussain Web Solutions services</h2>
        <ul className="flex flex-wrap gap-3">
          {otherServices.map((s) => (
            <li key={s.id}>
              <Link to={`/services/${s.id}`} className="inline-block rounded-full border border-violet-500/30 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-200 hover:border-violet-400 hover:text-violet-200 transition-colors">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Reveal delay={100}>
        <div className="rounded-3xl p-10 md:p-14 text-center bg-gradient-to-b from-[#111438] to-[#0a0c20] border border-violet-500/30 shadow-[0_0_50px_rgba(139,92,246,0.15)]">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Ready to start your {{'wordpress-elementor':'WordPress & WooCommerce','shopify-ecommerce':'Shopify store','performance-optimization':'technical SEO & speed'}[service.id] || service.title} project?</h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Tell us your pages or products, the features you want, and whether your text and photos are ready. We will give a clear price. Hosting, themes and paid apps cost extra unless we agree otherwise in writing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <WhatsAppButton />
            <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
              Ask for a price <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default ServiceDetails;
