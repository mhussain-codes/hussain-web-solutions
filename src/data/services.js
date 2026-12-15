import { Code, Globe, Workflow, ShoppingBag, Zap, Cpu } from 'lucide-react';

export const services = [
  {
    id: "web-development",
    title: "Custom Web Development",
    category: "Websites & Frontend",
    description: "Responsive websites built with clean semantic code, clear page structure, and structured content tailored to business objectives.",
    icon: Code,
    deliverables: ["Modern React & Vite architecture", "Mobile-first responsive design", "Custom interactive components", "Semantic HTML & accessible structure"]
  },
  {
    id: "shopify-ecommerce",
    title: "Shopify & E-Commerce",
    category: "Storefront Engineering",
    description: "Mobile-friendly Shopify and WooCommerce storefronts featuring clear product pages, cart setup and checkout configuration.",
    icon: ShoppingBag,
    deliverables: ["Custom Shopify Liquid sections", "Clear product page layouts", "Cart and checkout setup", "WooCommerce custom setups"]
  },
  {
    id: "wordpress-elementor",
    title: "WordPress & CMS Solutions",
    category: "Content Management",
    description: "Tailored WordPress and Elementor development giving you content control with clean layouts, reliable plugin architecture, and careful plugin choices.",
    icon: Globe,
    deliverables: ["Custom Elementor templates", "Lightweight plugin configuration", "Client-editable dynamic content", "Basic security and backup setup"]
  },
  {
    id: "automation-bots",
    title: "Workflow & Bot Automation",
    category: "Intelligent Systems",
    description: "Practical digital automation for repetitive business tasks, automated customer inquiry handling via WhatsApp, and live notification dashboards.",
    icon: Workflow,
    deliverables: ["WhatsApp business inquiry routing", "Custom API & webhook integrations", "Automated alert & notification systems", "Form lead dispatch to email & CRM"]
  },
  {
    id: "performance-optimization",
    title: "Performance & Technical SEO",
    category: "Speed & Visibility",
    description: "Speed checks, image compression, script review and structured data setup with basic technical SEO checks.",
    icon: Zap,
    deliverables: ["Core Web Vitals checks", "Performance and accessibility checks", "Structured JSON-LD schema", "Cross-browser regression testing"]
  },
  {
    id: "digital-products",
    title: "SaaS Management Systems & Dashboards",
    category: "SaaS and Dashboards",
    description: "SaaS management systems for school, hospital, shop and business teams with multi-user dashboard, reports, subscription and billing flows.",
    icon: Cpu,
    deliverables: ["School, hospital and shop systems", "Multi-user dashboard and roles", "Dashboard reports and exports", "Subscription and billing flows"]
  }
];
