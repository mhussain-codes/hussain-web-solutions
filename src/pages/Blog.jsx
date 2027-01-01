import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import BlogHero3D from '../components/BlogHero3D';
import { blogs } from '../data/blogs';

export default function Blog() {
  return (
    <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Blog | Hussain Web Solutions"
        description="Practical guides for online store owners: cash on delivery profit, Shopify, WooCommerce, WordPress, n8n automation and SaaS, explained in simple words."
        canonical="https://hussain-web-solutions.vercel.app/blog"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Hussain Web Solutions Blog', url: 'https://hussain-web-solutions.vercel.app/blog', publisher: { '@type': 'Organization', name: 'Hussain Web Solutions', url: 'https://hussain-web-solutions.vercel.app/' } }}
      />
      <Reveal>
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
            <Sparkles size={15} /><span>Simple guides, real problems</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">Hussain Web Solutions Blog</h1>
          <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Clear, practical answers for store owners and small businesses. No hype, just the numbers and steps that help you decide.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-8 md:grid-cols-2">
        {blogs.map((post) => (
          <Reveal key={post.slug}>
            <article className="cosmic-card overflow-hidden group h-full">
              <Link to={`/blog/${post.slug}`} className="block" aria-label={post.title}>
                <BlogHero3D post={post} />
              </Link>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">{post.date} · {post.keyword}</p>
                <h2 className="text-2xl font-extrabold text-white leading-snug mb-3">
                  <Link to={`/blog/${post.slug}`} className="hover:text-cyan-200 transition-colors">{post.title}</Link>
                </h2>
                <p className="text-slate-300 leading-relaxed mb-5">{post.description}</p>
                <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 font-bold text-cyan-300 hover:gap-3 transition-all">
                  Read the guide <ArrowRight size={18} />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
