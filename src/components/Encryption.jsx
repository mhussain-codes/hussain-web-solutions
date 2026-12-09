import React from 'react';
import { Gauge, MonitorSmartphone, SearchCheck, ShieldCheck } from 'lucide-react';
const ITEMS=[
 {icon:MonitorSmartphone,title:'Mobile first',text:'Layouts are checked on small screens first, where most visitors browse and buy.'},
 {icon:Gauge,title:'Practical performance',text:'Images, scripts and page structure are kept lean so pages load without unnecessary bloat.'},
 {icon:SearchCheck,title:'Basic technical SEO',text:'Clear headings, titles, descriptions, internal links and structured data help search engines understand each page.'},
 {icon:ShieldCheck,title:'Sensible security basics',text:'Updates, strong passwords, backups and careful plugin choices reduce common website risks.'},
];
const Encryption=()=>(
 <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto" aria-labelledby="quality-heading">
  <div className="text-center mb-12">
   <h2 id="quality-heading" className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Built to be clear, fast and easy to use</h2>
   <p className="text-slate-300 max-w-2xl mx-auto mt-4 text-sm sm:text-base">Good design is not only how a website looks. Visitors should understand the offer quickly, trust the business and know the next step.</p>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
   {ITEMS.map(({icon:Icon,title,text})=>(<article key={title} className="cosmic-card p-6"><Icon className="text-violet-400 mb-4" size={26} aria-hidden="true"/><h3 className="text-white font-bold mb-2">{title}</h3><p className="text-sm text-slate-300 leading-relaxed">{text}</p></article>))}
  </div>
 </section>
);
export default Encryption;
