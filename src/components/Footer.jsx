import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import {
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
} from 'react-icons/rx';
import { FaFacebook, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

const Footer = () => {
  const { siteInfo } = useContent();
  const currentYear = new Date().getFullYear();

  const footerData = [
    {
      title: 'Official Profiles',
      data: [
        { name: 'GitHub', icon: RxGithubLogo, link: siteInfo?.contact?.github || 'https://github.com/mhussain-codes' },
        { name: 'Fiverr', icon: SiFiverr, link: siteInfo?.contact?.fiverr || 'https://www.fiverr.com/hussain5447' },
        { name: 'LinkedIn', icon: RxLinkedinLogo, link: siteInfo?.contact?.linkedin || 'https://www.linkedin.com/in/m-hussain-masood/' },
      ],
    },
    {
      title: 'Social Media',
      data: [
        { name: 'Instagram', icon: RxInstagramLogo, link: siteInfo?.contact?.instagram || 'https://www.instagram.com/hussainxwebsolutions/' },
        { name: 'Facebook', icon: FaFacebook, link: siteInfo?.contact?.facebook || 'https://www.facebook.com/share/19oD9ePT1J/' },
        { name: 'WhatsApp', icon: FaWhatsapp, link: 'https://wa.me/923255269507' },
        { name: 'Email', icon: FaEnvelope, link: 'mailto:hussainxwebsolutions@gmail.com' },
      ],
    },
    {
      title: 'Services',
      data: [
        { name: 'Web Development', icon: null, link: '/services/web-development' },
        { name: 'Shopify & WooCommerce', icon: null, link: '/services/shopify-ecommerce' },
        { name: 'WordPress & Elementor', icon: null, link: '/services/wordpress-elementor' },
        { name: 'AI, WhatsApp & n8n Automation', icon: null, link: '/services/automation-bots' },
        { name: 'Technical SEO & Speed', icon: null, link: '/services/performance-optimization' },
        { name: 'SaaS Development', icon: null, link: '/services/digital-products' },
      ],
    },
    {
      title: 'Selected Work',
      data: [
        { name: 'AT Brand Store', icon: null, link: '/work/at-brand' },
        { name: 'CherryFlows', icon: null, link: '/work/cherryflows' },
        { name: 'GarbTogs Industry', icon: null, link: '/work/garbtogs-industry' },
        { name: 'Rainbow Factory', icon: null, link: '/work/rainbow-factory' },
        { name: 'Unique Match Maker', icon: null, link: '/work/unique-match-maker' },
        { name: 'CopyPaste Chat', icon: null, link: '/work/copypaste-chat' },
        { name: 'TimeCraft Shopify Demo', icon: null, link: '/work/timecraft-shopify-theme' },
        { name: 'Aleeza Designer Demo', icon: null, link: '/work/aleeza-designer-demo' },
      ],
    },
    {
      title: 'Explore',
      data: [
        { name: 'Services', icon: null, link: '/services' },
        { name: 'Projects', icon: null, link: '/work' },
        { name: 'Markets', icon: null, link: '/markets' },
        { name: 'About the Agency', icon: null, link: '/about' },
        { name: 'FAQ', icon: null, link: '/faq' },
        { name: 'Blog', icon: null, link: '/blog' },
        { name: 'Contact Us', icon: null, link: '/contact' },
        { name: 'Book a Meeting', icon: null, link: '/book-meeting' },
        { name: 'Privacy Policy', icon: null, link: '/privacy-policy' },
        { name: 'Terms', icon: null, link: '/terms' },
      ],
    },
  ];

  return (
    <footer className="w-full h-full bg-transparent text-gray-200 border-t border-white/5 py-12 px-6 z-[20] relative">
      <div className="w-full flex flex-col items-center justify-center m-auto max-w-7xl">
        <Link to="/" aria-label="Hussain Web Solutions, go to home page" className="mb-10 flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-xl px-2 py-1">
          <img src="/logo-footer-20261216.webp" alt="HWS Hussain Web Solutions Digital Agency, Build. Automate. Grow." width={700} height={565} loading="lazy" className="w-52 sm:w-60 h-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" />
        </Link>
        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap gap-10 mb-12">
          {footerData.map((column) => (
            <div
              key={column.title}
              className="min-w-[180px] h-auto flex flex-col items-center sm:items-start justify-start"
            >
              <h3 className="font-bold text-base text-white mb-4 tracking-wide border-b border-purple-500/30 pb-1 w-full text-center sm:text-left">
                {column.title}
              </h3>
              {column.data.map(({ icon: Icon, name, link }) => {
                const cls = "flex flex-row items-center my-2 text-sm text-gray-400 hover:text-purple-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded";
                const inner = <>{Icon && <Icon className="mr-2 h-4 w-4 text-purple-400" aria-hidden="true" />}<span>{name}</span></>;
                return link.startsWith('/') ? (
                  <Link key={`${column.title}-${name}`} to={link} className={cls}>{inner}</Link>
                ) : (
                  <a key={`${column.title}-${name}`} href={link} target="_blank" rel="me noreferrer noopener" className={cls}>{inner}</a>
                );
              })}
            </div>
          ))}
        </div>

        <div className="text-sm text-gray-400 text-center border-t border-white/5 pt-6 w-full">
          &copy; {currentYear} Hussain Web Solutions. WordPress, Shopify, web development, SaaS development and n8n automation. Build. Automate. Grow.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
