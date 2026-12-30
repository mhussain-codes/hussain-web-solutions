import React from 'react';
import SEO from '../components/SEO';
const PrivacyPolicy=()=>(
 <div className="py-20 md:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
  <SEO title="Privacy Policy | Hussain Web Solutions" description="How Hussain Web Solutions handles contact form and portfolio assistant information." canonical="https://hussain-web-solutions-gamma.vercel.app/privacy-policy" />
  <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-8 tracking-tight">Privacy Policy</h1>
  <div className="cosmic-card p-8 md:p-10 space-y-6 text-slate-300 text-sm leading-relaxed">
   <p className="text-xs text-slate-400">Last updated: 10 December 2026</p>
   <p>This policy explains what information Hussain Web Solutions receives through this website and why.</p>
   <h2 className="text-lg font-bold text-white pt-2">1. Contact form</h2>
   <p>If you submit the project form, your name, email, optional WhatsApp number, company and project details are sent through FormSubmit to Hussain Web Solutions so your enquiry can be reviewed and answered. Do not send passwords or payment card details through the form.</p>
   <h2 className="text-lg font-bold text-white pt-2">2. Portfolio assistant</h2>
   <p>Messages sent to the portfolio assistant may be processed by Google Gemini to generate an answer. Please do not share passwords, payment details or sensitive personal information in chat. Clearing the chat removes it from your screen; it may not delete records held by service providers under their own policies.</p>
   <h2 className="text-lg font-bold text-white pt-2">3. How information is used</h2>
   <p>Enquiry information is used to reply, prepare a scoped quote and deliver agreed work. It is not sold. It may be shared with service providers only where needed to operate the website, email, hosting or agreed project tools.</p>
   <h2 className="text-lg font-bold text-white pt-2">4. Your choices</h2>
   <p>You can ask what enquiry information is held or request deletion by emailing <a className="text-violet-300 underline" href="mailto:hussainxwebsolutions@gmail.com">hussainxwebsolutions@gmail.com</a>. Some records may need to be kept for legal, tax or project reasons.</p>
   <h2 className="text-lg font-bold text-white pt-2">5. Security</h2>
   <p>Reasonable technical safeguards are used, but no internet transmission can be guaranteed completely secure.</p>
  </div>
 </div>
);
export default PrivacyPolicy;
