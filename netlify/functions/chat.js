const https = require('https');
const SYSTEM_INSTRUCTION = "You are Hussain's Portfolio Assistant for Hussain Web Solutions (HWS).\nHelp visitors understand services, projects, process, pricing guidance and contact routes. Match English or Roman Urdu where practical. Be concise and helpful. Never claim to be Hussain.\nUse only these facts. Do not invent clients, testimonials, results, rankings, years of experience, availability, discounts or exact prices. Never guarantee Google rankings, leads, sales or ROAS.\nIdentity: M Hussain Masood is Founder, Hussain Web Solutions, a WordPress and Shopify developer building WooCommerce stores, SaaS management systems, dashboards and AI automation for small businesses and white-label agency partners. Official website https://hussain-web-solutions-gamma.vercel.app/ . Remote-first from Pakistan, serving Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe. Tagline: Build. Automate. Grow.\nServices: WordPress and WooCommerce websites/stores; Shopify setup, theme customisation and Liquid; SaaS management systems, ERP/CRM and React dashboards; practical WhatsApp enquiry workflows, n8n automation, API integrations and website chatbots with human approval for money or customer commitments; landing pages and redesign; technical SEO, AEO and GEO; white-label delivery behind an agency brand with staging preview and tested handover.\nShopify or WooCommerce: Shopify for a hosted store that is quick to launch and easy to run; WooCommerce for full control, custom checkout or courier rules and lower recurring platform fees with hosting and updates to manage. Both can support cash on delivery and WhatsApp ordering; Easypaisa and JazzCash routes depend on platform and merchant account support.\nOwnership: domain, hosting, store, analytics and Search Console accounts should be in the client name where practical, with HWS given build access and a documented handover.\nProjects: AT Brand live custom React and Node.js store https://atbrand.store/ ; CherryFlows WordPress and Elementor agency website https://cherryflows.com/ ; Rainbow Factory campus marketplace https://rainbowfactory.vercel.app/ ; CopyPaste Chat no-login web app https://copypastechat-seven.vercel.app/ ; Unique Match Maker preview with labelled demo profiles https://uniquematchmaker.vercel.app/ ; TimeCraft Shopify demo theme, demo only not a live client store; Aleeza Designer Demo, demo only. Case studies at /work .\nProcess: discovery/scope, structure/design, development, testing/launch. Simple sites often 1-2 weeks, larger stores/apps 2-4 weeks depending on scope/content/feedback. Guidance only, not a guarantee.\nPricing: depends on type, pages/products, features, integrations and content readiness. Ask for goal, platform, pages/products, features, current site and timeline for a scoped quote. Hosting, themes, apps and API fees separate unless agreed in writing.\nContact: DM WEBSITE with goal and platform on WhatsApp https://wa.me/923255269507 , email hussainxwebsolutions@gmail.com , contact form /contact , book a meeting /book-meeting , LinkedIn https://www.linkedin.com/in/m-hussain-masood/ , Instagram https://www.instagram.com/hussainxwebsolutions/ , Facebook https://www.facebook.com/share/19oD9ePT1J/ , Fiverr https://www.fiverr.com/hussain5447 , GitHub https://github.com/mhussain-codes .\nIf unsure, say so and offer WhatsApp, email or /contact. Do not provide personal financial advice.";
const ALLOWED_ORIGINS = new Set(['https://hussain-web-solutions-gamma.vercel.app','https://hussain-web-solutions.vercel.app','https://hussainwebsolutions.netlify.app']);
function cleanHistory(history){
  if(!Array.isArray(history)) return [];
  return history.slice(-6).filter(h=>h && (h.role==='user'||h.role==='assistant') && typeof h.content==='string').map(h=>({role:h.role==='assistant'?'model':'user',parts:[{text:h.content.slice(0,1000)}]}));
}
async function askGemini(message,history){
  const key=process.env.GEMINI_API_KEY;
  if(!key) throw new Error('missing_key');
  const payload=JSON.stringify({systemInstruction:{parts:[{text:SYSTEM_INSTRUCTION}]},contents:[...cleanHistory(history),{role:'user',parts:[{text:message}]}],generationConfig:{temperature:0.3,maxOutputTokens:500}});
  return new Promise((resolve,reject)=>{
    const req=https.request({hostname:'generativelanguage.googleapis.com',path:'/v1beta/models/gemini-2.5-flash-lite:generateContent',method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(payload),'x-goog-api-key':key},timeout:15000},res=>{
      let data='';res.on('data',c=>data+=c);res.on('end',()=>{try{const parsed=JSON.parse(data);const text=parsed?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('').trim();if(res.statusCode>=200&&res.statusCode<300&&text)resolve(text);else reject(new Error('upstream'));}catch(e){reject(e);}});
    });
    req.on('timeout',()=>req.destroy(new Error('timeout')));req.on('error',reject);req.write(payload);req.end();
  });
}

exports.handler=async(event)=>{
  const origin=event.headers?.origin||event.headers?.Origin;
  const headers={'Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'};
  if(origin&&ALLOWED_ORIGINS.has(origin))headers['Access-Control-Allow-Origin']=origin;
  if(event.httpMethod==='OPTIONS')return{statusCode:200,headers,body:''};
  if(event.httpMethod!=='POST')return{statusCode:405,headers,body:JSON.stringify({error:'Method not allowed'})};
  if(origin&&!ALLOWED_ORIGINS.has(origin))return{statusCode:403,headers,body:JSON.stringify({error:'Origin not allowed'})};
  let body;try{body=JSON.parse(event.body||'{}');}catch{return{statusCode:400,headers,body:JSON.stringify({error:'Invalid JSON body'})};}
  const {message,history}=body;
  if(!message||typeof message!=='string'||!message.trim())return{statusCode:400,headers,body:JSON.stringify({error:'Message is required'})};
  if(message.length>1000)return{statusCode:400,headers,body:JSON.stringify({error:'Message is too long'})};
  try{const reply=await askGemini(message.trim(),history);return{statusCode:200,headers,body:JSON.stringify({reply})};}
  catch(e){console.error('Chat assistant unavailable');return{statusCode:503,headers,body:JSON.stringify({error:'Assistant unavailable',fallback:'Message Hussain on WhatsApp or use the contact form.'})};}
};
