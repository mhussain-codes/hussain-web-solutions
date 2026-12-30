import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const SITE='https://hussain-web-solutions-gamma.vercel.app';
const SEO=({title,description,canonical,type='website',image,noindex=false,jsonLd})=>{
 const location=useLocation();
 useEffect(()=>{
  const finalCanonical=canonical||`${SITE}${location.pathname}`;
  const ogImage=image?(image.startsWith('http')?image:`${SITE}${image.startsWith('/')?image:`/${image}`}`):`${SITE}/og-image-20261216.jpg`;
  if(title) document.title=title;
  const set=(attr,key,content)=>{if(!content)return;let el=document.querySelector(`meta[${attr}="${key}"]`);if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.appendChild(el);}el.setAttribute('content',content);};
  set('name','description',description);
  set('name','robots',noindex?'noindex, follow':'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  set('property','og:title',title);set('property','og:description',description);set('property','og:url',finalCanonical);set('property','og:image',ogImage);set('property','og:type',type);set('property','og:site_name','Hussain Web Solutions');set('property','og:locale','en_US');set('property','og:image:alt',title);
  set('name','twitter:card','summary_large_image');set('name','twitter:title',title);set('name','twitter:description',description);set('name','twitter:image',ogImage);set('name','twitter:image:alt',title);
  let link=document.querySelector('link[rel="canonical"]');if(!link){link=document.createElement('link');link.setAttribute('rel','canonical');document.head.appendChild(link);}link.setAttribute('href',finalCanonical);
 },[title,description,canonical,type,image,noindex,jsonLd,location.pathname]);
 // Render JSON-LD in markup (not useEffect) so prerendered HTML carries page
 // schema and breadcrumbs for crawlers that do not run JavaScript.
 const schemas=[];
 if(jsonLd) schemas.push(jsonLd);
 if(location.pathname!=='/'){
  const segments=location.pathname.split('/').filter(Boolean);
  const label=(seg)=>seg.replace(/-/g,' ').replace(/\b\w/g,(c)=>c.toUpperCase());
  schemas.push({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:'Home',item:`${SITE}/`},
   ...segments.map((seg,i)=>({'@type':'ListItem',position:i+2,name:label(seg),item:`${SITE}/${segments.slice(0,i+1).join('/')}`}))
  ]});
 }
 return schemas.map((schema,i)=>(
  <script key={i} type="application/ld+json" data-page-jsonld="true"
   dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
 ));
};
export default SEO;
