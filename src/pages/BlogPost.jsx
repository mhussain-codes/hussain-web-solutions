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
        author: { '@type': 'Person', name: 'M Hussain Masood', jobTitle: 'Founder, Hussain Web Solutions', url: `${SITE}/about` }, keywords: post.keyword, articleSection: post.category || 'Ecommerce guides',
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
      <p className="text-sm text-slate-400 mb-8">By <Link to="/about" className="font-bold text-white">M Hussain Masood</Link>, Founder, Hussain Web Solutions · Published {post.date} · {post.readTime || '7 min read'} · {post.category || 'Ecommerce guides'}</p>
      <div className="cosmic-card p-6 mb-8 border-l-4 border-l-cyan-400">
        <h2 className="text-lg font-extrabold text-white mb-2">Direct answer</h2>
        <p className="text-slate-200 leading-relaxed">{post.directAnswer || 'To calculate cash on delivery profit after returns, first find profit on one delivered order and loss on one returned order. Then use: delivery rate x delivered profit minus return rate x return loss. That gives your real average profit for every parcel you ship.'}</p>
      </div>
      <div className="cosmic-card p-6 mb-8">
        <h2 className="text-lg font-extrabold text-white mb-3">Key takeaways</h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-200 marker:text-cyan-300">{(post.takeaways || ['A refused parcel still costs delivery, return charge, packaging and ad money.','Use your own last 30 to 60 days return rate, not another seller number.','Break-even return rate tells you how much return your price can carry.','Confirm orders before dispatch to reduce refusals.']).map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <nav aria-label="Table of contents" className="cosmic-card p-6 mb-10">
        <h2 className="text-lg font-extrabold text-white mb-3">In this guide</h2>
        <ol className="list-decimal pl-6 space-y-2 text-cyan-300">
          {post.blocks.filter((b) => b.t === 'h2').map((b) => { const hx=b.x||b.text; return (
            <li key={hx}><a className="hover:text-cyan-200" href={`#${hx.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{hx}</a></li>
          ); })}
        </ol>
      </nav>
      <div className="mb-12"><BlogHero3D post={post} large /></div>
      <div className="space-y-5 text-[17px] leading-8 text-slate-200">
        {post.blocks.map((b, i) => {
          if (b.t === 'h2') return (
            <React.Fragment key={i}>
              <h2 id={(b.x||b.text).toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="text-3xl font-extrabold text-white pt-8 leading-tight scroll-mt-28">{b.x||b.text}</h2>
              {b.x === 'The short answer' && <figure><img src="/blog/cod-profit-formula-diagram.svg" alt="Cash on delivery profit formula diagram" width={1200} height={675} loading="lazy" className="rounded-2xl w-full" /><figcaption className="text-sm text-slate-400 mt-2">The COD profit formula: delivered profit and return loss counted together.</figcaption></figure>}
              {b.x === 'Step 3: Calculate the loss on a returned order' && <figure><img src="/blog/cod-return-cost-diagram.svg" alt="Cost of one returned cash on delivery parcel diagram" width={1200} height={675} loading="lazy" className="rounded-2xl w-full" /><figcaption className="text-sm text-slate-400 mt-2">What one returned parcel really costs you.</figcaption></figure>}
              {b.x === 'How to improve the number' && <figure><img src="/blog/cod-order-confirmation-checklist.svg" alt="Cash on delivery order confirmation checklist before dispatch" width={1200} height={675} loading="lazy" className="rounded-2xl w-full" /><figcaption className="text-sm text-slate-400 mt-2">Confirm before dispatch: fewer refusals, better delivery rate.</figcaption></figure>}
            </React.Fragment>
          );
          if (b.t === 'img') return (<figure key={i}><img src={b.src} alt={b.alt} width={1200} height={675} loading="lazy" className="rounded-2xl w-full" /><figcaption className="text-sm text-slate-400 mt-2">{b.caption}</figcaption></figure>);
          if (b.t === 'table') return (<div key={i} className="overflow-x-auto py-4"><h3 className="text-xl font-bold text-white mb-3">{b.title}</h3><table className="w-full text-left border-collapse"><thead><tr className="border-b border-white/15 text-white">{b.head.map((h) => <th key={h} className="py-3 pr-4">{h}</th>)}</tr></thead><tbody>{b.rows.map((row, ri) => <tr key={ri} className="border-b border-white/10">{row.map((cell, ci) => <td key={ci} className="py-3 pr-4">{cell}</td>)}</tr>)}</tbody></table><p className="text-sm text-slate-400 mt-2">{b.note}</p></div>);
          if (b.t === 'h3') return <h3 key={i} className="text-xl font-bold text-white pt-5">{b.x||b.text}</h3>;
          if (b.t === 'ul') return (
            <ul key={i} className="list-disc pl-6 space-y-2 marker:text-cyan-300">
              {b.items.map((item, j) => <li key={j}>{inline(item)}</li>)}
            </ul>
          );
          return <p key={i}>{inline(b.x||b.text)}</p>;
        })}
      </div>
      {post.slug === 'cash-on-delivery-profit-after-returns' && (<div className="overflow-x-auto mt-12">
        <h2 className="text-3xl font-extrabold text-white mb-4">Example numbers at a glance</h2>
        <table className="w-full text-left border-collapse">
          <thead><tr className="border-b border-white/15 text-white"><th className="py-3 pr-4">Item</th><th className="py-3">Example</th></tr></thead>
          <tbody className="text-slate-200">
            <tr className="border-b border-white/10"><td className="py-3 pr-4">Profit on delivered order</td><td className="py-3">1,150</td></tr>
            <tr className="border-b border-white/10"><td className="py-3 pr-4">Loss on returned order</td><td className="py-3">550</td></tr>
            <tr className="border-b border-white/10"><td className="py-3 pr-4">Return rate</td><td className="py-3">20 percent</td></tr>
            <tr><td className="py-3 pr-4 font-bold text-white">Real profit per parcel shipped</td><td className="py-3 font-bold text-cyan-300">810</td></tr>
          </tbody>
        </table>
        <p className="text-sm text-slate-400 mt-2">Example numbers only. Replace them with your own store numbers.</p>
      </div>)}
      <div className="cosmic-card p-6 mt-10">
        <h2 className="text-xl font-extrabold text-white mb-3">Author</h2>
        <p className="text-slate-300 leading-relaxed"><Link to="/about" className="font-bold text-white">M Hussain Masood</Link> is Founder of Hussain Web Solutions. We build WordPress, WooCommerce, Shopify, SaaS and n8n automation work for small businesses, including COD store flows and order confirmation systems.</p>
        <p className="mt-3 text-sm"><Link to="/services/shopify-ecommerce" className="text-cyan-300 font-semibold">Shopify and WooCommerce service</Link> · <Link to="/services/automation-bots" className="text-cyan-300 font-semibold">WhatsApp and n8n automation</Link> · <Link to="/blog" className="text-cyan-300 font-semibold">More blog guides</Link></p>
      </div>
      <div className="cosmic-card p-7 mt-14 text-center">
        <h2 className="text-2xl font-extrabold text-white mb-3">{post.category === 'Small Space Sorted' ? 'More small space ideas' : 'Want your store set up properly?'}</h2>
        <p className="text-slate-300 mb-6">{post.category === 'Small Space Sorted' ? 'Follow Small Space Sorted on Pinterest for daily small home ideas, then read the matching guide here.' : 'Tell us your goal and platform. We build Shopify, WooCommerce, WordPress and automation flows for small businesses.'}</p>
        <a href="https://wa.me/923255269507?text=WEBSITE" target="_blank" rel="noopener noreferrer" className="btn-primary">
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
      </div>
    </article>
  );
}
