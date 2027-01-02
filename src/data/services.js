import { Code, Globe, Workflow, ShoppingBag, Zap, Cpu } from 'lucide-react';

export const services = [
  {
    id: "web-development",
    title: "Custom Web Development",
    category: "Websites and Dashboards",
    description: "A custom website or dashboard made for your business. It works well on phones and computers and is easy for customers to understand.",
    icon: Code,
    deliverables: ["Works on phone, tablet and computer", "Fast and easy to use", "Clear pages and buttons", "Easy for everyone to read and use"]
  },
  {
    id: "shopify-ecommerce",
    title: "Shopify Store Ready To Sell",
    category: "Online Stores",
    description: "A Shopify or WooCommerce online store that is easy to shop from on a phone, with clear product pages and simple checkout.",
    icon: ShoppingBag,
    deliverables: ["Shopify store setup and design", "Clear product pages with prices", "Cart and checkout setup", "WooCommerce store setup"]
  },
  {
    id: "wordpress-elementor",
    title: "WordPress & WooCommerce",
    category: "WordPress Websites",
    description: "A WordPress website you can update yourself, with a clean design and only the tools you really need.",
    icon: Globe,
    deliverables: ["Design made for your business", "You can edit text and photos yourself", "Only needed tools, nothing extra", "Basic security and backup setup"]
  },
  {
    id: "automation-bots",
    title: "AI, WhatsApp & n8n Automation",
    category: "Automation for Daily Work",
    description: "Simple n8n and WhatsApp automation for work you repeat every day, like replying to customer messages and sending order updates.",
    icon: Workflow,
    deliverables: ["WhatsApp replies sent to the right person", "Your apps connected to each other", "Automatic alerts and updates", "Website enquiries sent to your email"]
  },
  {
    id: "performance-optimization",
    title: "Technical SEO & Speed",
    category: "Technical SEO & Speed",
    description: "Titles and metadata, sitemap, schema, internal linking, speed and AEO/GEO work so Google and AI assistants can find and cite your pages. No ranking guarantee.",
    icon: Zap,
    deliverables: ["Technical SEO audit and fix list", "Sitemap, schema and internal links", "Speed and Core Web Vitals fixes", "AEO and GEO answer content"]
  },
  {
    id: "digital-products",
    title: "SaaS Development & Dashboards",
    category: "SaaS and Dashboards",
    description: "SaaS development for school, hospital, shop and business teams: one simple system for your users, records, payments and reports.",
    icon: Cpu,
    deliverables: ["School, hospital and shop systems", "Separate logins for your team", "Reports you can download", "Monthly plans and payments"]
  }
];
