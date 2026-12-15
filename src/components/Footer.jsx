import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import {
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
} from 'react-icons/rx';
import { FaFacebook } from 'react-icons/fa';

const Footer = () => {
  const { siteInfo } = useContent();
  const currentYear = new Date().getFullYear();

  const footerData = [
    {
      title: 'Official Profiles',
      data: [
        { name: 'GitHub', icon: RxGithubLogo, link: siteInfo?.contact?.github || 'https://github.com/mhussain-codes' },
        { name: 'Fiverr', icon: null, link: siteInfo?.contact?.fiverr || 'https://www.fiverr.com/hussain5447' },
        { name: 'LinkedIn', icon: RxLinkedinLogo, link: siteInfo?.contact?.linkedin || 'https://www.linkedin.com/in/hussain-awan-b64314282/' },
      ],
    },
    {
      title: 'Social Media',
      data: [
        { name: 'Instagram', icon: RxInstagramLogo, link: siteInfo?.contact?.instagram || 'https://www.instagram.com/hussainxwebsolutions/' },
        { name: 'Facebook', icon: FaFacebook, link: siteInfo?.contact?.facebook || 'https://www.facebook.com/share/19oD9ePT1J/' },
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
        { name: 'Contact Us', icon: null, link: '/contact' },
        { name: 'Privacy Policy', icon: null, link: '/privacy-policy' },
        { name: 'Terms', icon: null, link: '/terms' },
      ],
    },
  ];

  return (
    <footer className="w-full h-full bg-transparent text-gray-200 border-t border-white/5 py-12 px-6 z-[20] relative">
      <div className="w-full flex flex-col items-center justify-center m-auto max-w-7xl">
        <Link to="/" aria-label="Hussain Web Solutions, go to home page" className="mb-10 flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-xl px-2 py-1">
          <img src="/logo.png" alt="Hussain Web Solutions logo" width={44} height={44} loading="lazy" className="w-11 h-11 object-contain transition-transform group-hover:scale-110" />
          <span className="flex flex-col text-left">
            <span className="font-extrabold text-white tracking-tight group-hover:text-purple-300 transition-colors">Hussain Web Solutions</span>
            <span className="text-[10px] text-purple-400 font-medium tracking-wide uppercase">Build. Automate. Grow.</span>
          </span>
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
                  <a key={`${column.title}-${name}`} href={link} target="_blank" rel="noreferrer noopener" className={cls}>{inner}</a>
                );
              })}
            </div>
          ))}
        </div>

        <div className="text-sm text-gray-400 text-center border-t border-white/5 pt-6 w-full">
          &copy; {currentYear} Hussain Web Solutions. Founder-led WordPress, Shopify, WooCommerce, SaaS and AI Automation. Build. Automate. Grow.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
