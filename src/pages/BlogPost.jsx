import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import BlogHero3D from '../components/BlogHero3D';
import NotFound from './NotFound';
import { blogs } from '../data/blogs';

const SITE = 'https://hussain-web-solutions.vercel.app';

// Tiny inline renderer for **bold** and [text](url) from the blog data.
function inline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith('**')) return <strong key={i} className="text-white">{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const internal = m[2].startsWith(SITE);
      const cls = 'text-cyan-300 font-semibold underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200';
      return internal
        ? <Link key={i} to={m[2].slice(SITE.length)} className={cls}>{m[1]}</Link>
        : <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className={cls}>{m[1]}</a>;
    }
    return part;
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogs.find((b) => b.slug === slug);
  if (!post) return <NotFound />;
  const url = `${SITE}/blog/${post.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting', headline: post.title, description: post.description,
        image: `${SITE}${post.image}`, datePublished: post.date, dateModified: post.date,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'Hussain Web Solutions', url: `${SITE}/` },
        publisher: { '@type': 'Organization', name: 'Hussain Web Solutions', url: `${SITE}/` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
      },
    ],
  };
  return (
    <article className="py-20 md:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO title={`${post.seoTitle} | Hussain Web Solutions`} description={post.description} canonical={url} type="article" image={post.image} jsonLd={schema} />
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 mb-8 hover:gap-3 transition-all">
        <ArrowLeft size={16} /> All blog guides
      </Link>
      <p className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3">{post.date} · Hussain Web Solutions</p>
      <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">{post.title}</h1>
      <p className="text-lg text-slate-300 leading-relaxed mb-10">{post.description}</p>
      <div className="mb-12"><BlogHero3D post={post} large /></div>
      <div className="space-y-5 text-[17px] leading-8 text-slate-200">
        {post.blocks.map((b, i) => {
          if (b.t === 'h2') return <h2 key={i} className="text-3xl font-extrabold text-white pt-8 leading-tight">{b.x}</h2>;
          if (b.t === 'h3') return <h3 key={i} className="text-xl font-bold text-white pt-5">{b.x}</h3>;
          if (b.t === 'ul') return (
            <ul key={i} className="list-disc pl-6 space-y-2 marker:text-cyan-300">
              {b.items.map((item, j) => <li key={j}>{inline(item)}</li>)}
            </ul>
          );
          return <p key={i}>{inline(b.x)}</p>;
        })}
      </div>
      <div className="cosmic-card p-7 mt-14 text-center">
        <h2 className="text-2xl font-extrabold text-white mb-3">Want your store set up properly?</h2>
        <p className="text-slate-300 mb-6">Tell us your goal and platform. We build Shopify, WooCommerce, WordPress and automation flows for small businesses.</p>
        <a href="https://wa.me/923255269507?text=WEBSITE" target="_blank" rel="noopener noreferrer" className="btn-primary">
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
      </div>
    </article>
  );
}
