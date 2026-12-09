// Accurate portfolio assistant knowledge for Hussain Web Solutions.
export const VERIFIED_CONTACTS = {
  name: "Hussain Awan",
  phone: "+92 325 5269 507",
  whatsappUrl: "https://wa.me/923255269507?text=" + encodeURIComponent("Hi Hussain, I found Hussain Web Solutions and would like to discuss a website, store or automation project."),
  callUrl: "tel:+923255269507",
  email: "hussainxwebsolutions@gmail.com",
  githubUrl: "https://github.com/mhussain-codes",
  linkedinUrl: "https://www.linkedin.com/in/hussain-awan-b64314282/",
  instagramUrl: "https://www.instagram.com/hussainxwebsolutions/",
  facebookUrl: "https://www.facebook.com/hussainwebsolutions",
  fiverrUrl: "https://www.fiverr.com/hussain5447"
};
export const VERIFIED_PROJECTS = [
  { name:"Unique Match Maker", url:"https://unique-match-maker.vercel.app/", route:"/work/unique-match-maker", type:"React web application", desc:"Community matrimonial profile discovery application built with React, Vite and Tailwind CSS, with structured profiles and filtering." },
  { name:"Timecraft Shopify Theme Demo", url:"https://mhussain-codes.github.io/timecraft-shopify-theme/demo-preview/", route:"/work/timecraft-shopify-theme", type:"Shopify demo", desc:"Luxury watch Shopify storefront demo with Liquid sections, product pages and cart drawer. This is a demonstration, not a live client store." },
  { name:"Hussain Trade Signals Bot", url:"https://hussaintradesignalsbot.netlify.app/", route:"/work/hussain-trade-signals-bot", type:"Automation dashboard", desc:"Market indicator dashboard and alert workflow project. It is not personal financial advice and does not guarantee trading results." },
  { name:"CherryFlows", url:"https://cherryflows.com/", route:"/work/cherryflows", type:"WordPress website", desc:"Responsive WordPress and Elementor website for an AI automation agency, with service pages and appointment booking integration." },
  { name:"AT Brand", url:"https://atbrand.store/", route:"/work/at-brand", type:"WooCommerce store", desc:"Men's clothing e-commerce website built with WordPress, Elementor and WooCommerce." },
  { name:"SkillPathHub", url:"https://sandybrown-gaur-200812.hostingersite.com/", route:"/work/skillpathhub", type:"Education website", desc:"Online learning and course roadmap website built with WordPress and Elementor. The linked address is a staging-style URL." },
  { name:"Aqua Life", url:"https://paleturquoise-coyote-717141.hostingersite.com/", route:"/work/aqua-life", type:"Business website", desc:"WordPress business website presenting water and RO plant services with contact routes. The linked address is a staging-style URL." }
];
export const VERIFIED_SERVICES = [
  { title:"WordPress and WooCommerce", desc:"Business websites, booking pages and WooCommerce stores with Elementor and clear product pages." },
  { title:"Shopify stores", desc:"Shopify store setup, theme customisation, Liquid sections and mobile-friendly product pages." },
  { title:"AI and workflow automation", desc:"Practical WhatsApp enquiry workflows, n8n automation, API integrations and website chatbots where suitable." },
  { title:"React web applications", desc:"Responsive React and Vite landing pages, dashboards and custom web tools." },
  { title:"Performance and technical SEO", desc:"Mobile layout, speed basics, headings, metadata, internal links and structured data checks." }
];
const has=(q,...terms)=>terms.some(t=>new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}([^a-z0-9]|$)`).test(q));
const contactText=`You can contact Hussain here:\n\n• **WhatsApp:** [Chat on WhatsApp](${VERIFIED_CONTACTS.whatsappUrl})\n• **Email:** [${VERIFIED_CONTACTS.email}](mailto:${VERIFIED_CONTACTS.email})\n• **Contact form:** [Start a project](/contact)\n• **LinkedIn:** [Hussain Awan](${VERIFIED_CONTACTS.linkedinUrl})\n• **Fiverr:** [hussain5447](${VERIFIED_CONTACTS.fiverrUrl})`;
export function getFastInstantAnswer(query){
  if(!query||typeof query!=='string') return null;
  const q=query.toLowerCase().trim().replace(/[!?.،]+$/g,'').trim();
  const romanUrdu=has(q,'kya','chahiye','batao','bata dein','bataen','kitne','kitna','kaam','rabta','karni','karna','mein','mera','meri','aap','hain','hai','wala','wali','salam','assalamualaikum','assalamu alaikum');
  const greetingOnly=/^(hi+|hello+|hey+|hlo+|salam|assalamualaikum|assalamu alaikum|aoa|good morning|good afternoon|good evening)$/.test(q);
  if(greetingOnly) return {text:romanUrdu||q.includes('salam')||q==='aoa'
    ? `Walaikum Assalam. Main Hussain ka portfolio assistant hoon.\n\nAap **services**, **projects**, **pricing**, **meeting booking** ya **project start** karne ke baare mein pooch sakte hain.`
    : `Hello. I am Hussain's portfolio assistant.\n\nAsk me about **services**, **projects**, **pricing guidance**, **booking a meeting**, or how to **start a project**.`,action:'greeting'};
  if(has(q,'book meeting','booking','meeting','appointment','call book','meeting book','meeting karni','baat karni')) return {text:romanUrdu
    ? `Aap yahan meeting book kar sakte hain: [Book a Meeting](/book-meeting)\n\nDate, time aur apna timezone select karein. Hussain email ya WhatsApp par final meeting link confirm karega.`
    : `You can book a meeting here: [Book a Meeting](/book-meeting)\n\nChoose your date, time and timezone. Hussain will confirm the final meeting link by email or WhatsApp.`,whatsapp:true};
  const project=VERIFIED_PROJECTS.find(p=>q.includes(p.name.toLowerCase())||q.includes(p.name.toLowerCase().replace(' shopify theme demo',''))||(p.name==='AT Brand'&&has(q,'at brand'))||(p.name==='Unique Match Maker'&&has(q,'match maker','matrimonial','rishta'))||(p.name==='Hussain Trade Signals Bot'&&has(q,'trade signals','trading bot')));
  if(project) return {text:`**${project.name}** — ${project.desc}\n\n[View live project](${project.url}) · [Read case study](${project.route})`,whatsapp:true};
  if(romanUrdu&&has(q,'price','pricing','cost','budget','kitne','kitna','rate','charges','fee','quote','paisay','paise')) return {text:`Price website ya store ki type, pages ya products, features, integrations aur content ready honay par depend karti hai.\n\nSahi quote ke liye ye bata dein: **1)** aapka goal, **2)** pages ya products, **3)** main features, **4)** current website agar hai, **5)** ideal timeline. Hosting, premium theme, apps aur API fees alag hoti hain jab tak written mein agree na ho.\n\n[Quote request karein](/contact) ya [WhatsApp par poochein](${VERIFIED_CONTACTS.whatsappUrl}).`,whatsapp:true};
  if(has(q,'price','pricing','cost','budget','kitne','kitna','rate','charges','fee','quote')) return {text:`Pricing depends on the website or store type, pages or products, features, integrations and whether content is ready.\n\nFor a scoped quote, share: **1)** your goal, **2)** pages or products, **3)** key features, **4)** current website if any, and **5)** ideal timeline. Hosting, premium themes, apps and API fees are separate unless agreed in writing.\n\n[Request a quote](/contact) or [ask on WhatsApp](${VERIFIED_CONTACTS.whatsappUrl}).`,whatsapp:true};
  if(has(q,'process','timeline','how long','kitne din','steps','how do you work','working process')) return {text:`Hussain follows a simple process:\n\n1. **Discovery and scope** — goal, audience and requirements.\n2. **Structure and design** — pages, layout and mobile view.\n3. **Development** — WordPress, Shopify, React or automation build.\n4. **Testing and launch** — mobile, browser, content and basic SEO checks.\n\nSimple websites often take about 1 to 2 weeks and larger stores or apps about 2 to 4 weeks, depending on scope, content readiness and feedback speed. This is guidance, not a guarantee.`,whatsapp:true};
  if(has(q,'whatsapp chatbot','whatsapp automation','chatbot','ai automation','n8n','automation','workflow')) return {text:`Hussain builds practical automation for enquiries and follow up, including WhatsApp enquiry workflows, n8n workflows, API integrations and website chatbots where suitable.\n\nTell me what repetitive task you want to reduce, and Hussain can confirm the right setup and any third-party API or messaging fees.\n\n[Discuss automation](/contact)`,whatsapp:true};
  if(has(q,'shopify')) return {text:`Hussain provides Shopify store setup, theme customisation, Liquid sections and mobile-friendly product pages.\n\nExample: [Timecraft Shopify Theme Demo](https://mhussain-codes.github.io/timecraft-shopify-theme/demo-preview/) — clearly a demo. For a WooCommerce example, see [AT Brand](https://atbrand.store/).`,whatsapp:true};
  if(has(q,'wordpress','woocommerce','elementor')) return {text:`Hussain builds WordPress business websites and WooCommerce stores with Elementor, clear service or product pages and contact or booking routes.\n\nExamples: [AT Brand](https://atbrand.store/), [CherryFlows](https://cherryflows.com/) and [Aqua Life](https://paleturquoise-coyote-717141.hostingersite.com/).`,whatsapp:true};
  if(has(q,'seo','speed','performance','google ranking','rank')) return {text:`Hussain can help with basic technical SEO and performance checks: clear headings, titles, descriptions, internal links, structured data, image sizing and mobile layout.\n\nNo honest developer can guarantee a Google ranking, because rankings also depend on competition, content, links and search intent.`,whatsapp:true};
  if(romanUrdu&&has(q,'service','services','offer','skills','kya kaam','kya karte','website chahiye','bata dein','batao')) return {text:`Hussain Web Solutions ye services deta hai:\n\n1. **WordPress aur WooCommerce** websites aur stores.\n2. **Shopify** store setup aur theme customisation.\n3. **AI automation** WhatsApp enquiries, n8n workflows aur APIs ke liye.\n4. **React** landing pages aur web applications.\n5. **Performance aur technical SEO** basics.\n\nAap kya banana chahte hain: business website, online store, web app ya automation?`,action:'services'};
  if(has(q,'service','services','offer','skills','kya kaam','kya karte','which service','need a website','website chahiye')) return {text:`Hussain Web Solutions offers:\n\n1. **WordPress and WooCommerce** websites and stores.\n2. **Shopify** store setup and theme customisation.\n3. **AI automation** for WhatsApp enquiries, n8n workflows and APIs.\n4. **React** landing pages and web applications.\n5. **Performance and technical SEO** basics.\n\nWhat are you trying to build: a business website, online store, web app or automation?`,action:'services'};
  if(has(q,'project','projects','portfolio','show work','kaam dikhao','examples')) return {text:`Selected projects:\n\n${VERIFIED_PROJECTS.map((p,i)=>`${i+1}. [${p.name}](${p.url}) — ${p.type}`).join('\n')}\n\nYou can also [view all case studies](/work).`,action:'projects'};
  if(has(q,'about','who is','education','student','background','experience')) return {text:`Hussain Awan is a **WordPress + Shopify + AI Automation Developer** and BS Computer Science student at University of Haripur. He is building towards Agentic AI through Hussain Web Solutions, while delivering practical websites, stores and automation workflows.\n\n[Read more about Hussain](/about)`,whatsapp:true};
  if(has(q,'location','where','remote','country','pakistan')) return {text:`Hussain is based in Pakistan and works remotely with clients in Pakistan and worldwide. Clear written updates and scheduled calls can be arranged across time zones.`,whatsapp:true};
  if(has(q,'support','maintenance','revision','revisions','after launch')) return {text:`Support, maintenance and revisions should be agreed in the written project scope. Small content changes, updates and checks can be arranged after launch. Hussain will confirm what is included before work starts.`,whatsapp:true};
  if(has(q,'contact','whatsapp','phone','number','call','email','rabta','fiverr','linkedin')) return {text:contactText,action:'contact'};
  if(has(q,'hi','hello','hey','hlo','salam','assalam','assalamualaikum')) return {text:`Hello, Assalamualaikum. I am Hussain's portfolio assistant.\n\nAsk me about **services**, **projects**, **pricing guidance**, **process**, or how to **start a project**.`,action:'greeting'};
  return null;
}
