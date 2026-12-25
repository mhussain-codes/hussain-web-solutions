// Long-form content for the dedicated service detail pages (/services/:id).
// Ids match src/data/services.js. Copy stays honest: no invented prices,
// rankings, results or testimonials. scripts/prerender.mjs parses id,
// metaTitle and metaDescription from this file, so keep them as plain
// double-quoted strings on their own lines.
export const serviceDetails = [
  {
    id: "web-development",
    metaTitle: "Custom Web Development Services | Hussain Web Solutions",
    metaDescription: "Custom web development by Hussain Web Solutions: fast, mobile-first React and Next.js websites with clear structure, technical SEO and easy handover.",
    heading: "Custom web development that loads fast and explains your business clearly",
    intro: [
      "Hussain Web Solutions builds custom business websites with React, Next.js and modern frontend tooling when a template or page builder would limit speed, structure or future features. Every build starts with the pages, content and actions your visitors actually need, then a mobile-first layout that makes the next step obvious on any screen size.",
      "Pages are prerendered to static HTML where possible, so search engines and AI answer engines can read your full content without running JavaScript. Titles, descriptions, canonical URLs, structured data, sitemap and internal links are set up as part of the build, not added as an afterthought."
    ],
    includes: [
      { title: "Discovery and page plan", desc: "Required pages, features, content, integrations and deadline are listed before development, with open questions answered up front so the scope and quote stay honest." },
      { title: "Mobile-first responsive design", desc: "Layouts designed for phones first, then tablet and desktop, with readable type, clear hierarchy and one main action per screen." },
      { title: "Clean semantic code", desc: "Accessible HTML structure, reusable components and careful dependencies, so the site stays maintainable after handover." },
      { title: "Technical SEO foundation", desc: "Per-page titles and descriptions, canonical URLs, Open Graph tags, JSON-LD schema, sitemap, robots rules and internal linking between services, work and contact pages." },
      { title: "Forms and integrations", desc: "Contact and booking forms, WhatsApp enquiry routes, maps, analytics and other integrations your business already uses." },
      { title: "Testing and handover", desc: "Build checks, mobile and desktop review, link and form testing, then a handover with live URL, accounts, costs and a short guide." }
    ],
    bestFor: [
      "Businesses that outgrew a template and need a faster, clearer website",
      "Agencies and service firms that need service pages built to rank and convert",
      "Founders who want a site that can grow into dashboards or web applications later"
    ],
    faqs: [
      { q: "How long does a custom business website take?", a: "It depends on page count, content readiness and integrations. A focused business website is usually a matter of weeks, not months. Hussain Web Solutions agrees the scope, milestones and deadline in writing before development starts." },
      { q: "Will I be able to update the website myself?", a: "Yes. Where you need regular content changes, the build includes an editable content route or CMS, plus a short handover guide. Where content rarely changes, a fast static site with agency support can be the cheaper option, and we explain the tradeoff before you choose." },
      { q: "Do you work with clients outside Pakistan?", a: "Yes. Hussain Web Solutions is remote-first and serves clients in Pakistan, the UAE, Saudi Arabia, the UK, USA, Canada, Australia and Europe, with meetings booked in your timezone." }
    ],
    relatedProjects: ["cherryflows", "aleeza-designer-demo", "copypaste-chat"]
  },
  {
    id: "shopify-ecommerce",
    metaTitle: "Shopify & WooCommerce Stores | Hussain Web Solutions",
    metaDescription: "Shopify and WooCommerce development by Hussain Web Solutions: clear product pages, cart and checkout setup, Liquid sections and mobile-first stores.",
    heading: "Shopify and WooCommerce stores built for clear buying journeys",
    intro: [
      "Hussain Web Solutions builds and improves Shopify and WooCommerce stores where product pages are easy to scan, delivery and returns information is easy to find, and checkout has no surprises. Custom Liquid sections and theme work are done on an unpublished copy first, so your live store keeps selling while changes are tested.",
      "Store structure matters for search as much as design: collection and product titles, descriptions, internal links, structured data and image handling are set up so Google and AI shopping answers can understand what you sell, where you deliver and how ordering works."
    ],
    includes: [
      { title: "Store setup and structure", desc: "Collections, product organisation, navigation and search-friendly URLs planned around how customers actually shop." },
      { title: "Product page layouts", desc: "Clear pricing, variants, size or option selectors, delivery and returns notes, and trust information placed where buyers look for it." },
      { title: "Cart and checkout configuration", desc: "Cart behaviour, checkout settings, payment and delivery options configured and test-ordered before launch." },
      { title: "Custom Liquid and theme work", desc: "Custom sections and theme edits on an unpublished theme copy, checked with Theme Check and tested on mobile before publishing." },
      { title: "WooCommerce builds", desc: "WordPress and WooCommerce stores with careful plugin choices, backups before edits and performance checks." },
      { title: "COD, Easypaisa and JazzCash routes", desc: "For Pakistan stores, cash on delivery, Easypaisa and JazzCash ordering routes are set up clearly on product and cart pages, with delivery charges and payment instructions shown before the customer confirms. The exact payment method depends on your platform and gateway account, and that is agreed before build." },
      { title: "Delivery zones and courier clarity", desc: "Delivery areas, charges, free-delivery thresholds and dispatch timing are configured and written plainly, so customers in Pakistan, the Gulf or abroad know the full cost before checkout." }
    ],
    bestFor: [
      "Sellers launching a first Shopify or WooCommerce store",
      "Existing stores with slow product pages or confusing checkout",
      "Brands selling in Pakistan, the Gulf, UK, USA, Canada, Australia or Europe who need local payment and delivery clarity"
    ],
    faqs: [
      { q: "Shopify or WooCommerce, which should I choose?", a: "Shopify suits sellers who want hosted reliability and fast setup. WooCommerce suits sellers who want full control and lower platform fees but accept hosting and update responsibility. Hussain Web Solutions compares total monthly cost, features and maintenance for your case before recommending." },
      { q: "Can you improve my existing store without downtime?", a: "Yes. Shopify changes are built on an unpublished theme copy and WooCommerce changes are backed up first, so the live store keeps running while work is tested." },
      { q: "Do you write product descriptions and prices?", a: "Prices and product facts must come from you so nothing invented reaches your customers. Hussain Web Solutions structures and formats your real product information for clarity and search." },
      { q: "Can you set up COD, Easypaisa and JazzCash for a Pakistan store?", a: "Yes, where your platform and accounts support it. Hussain Web Solutions has built a live Pakistan store with cash on delivery, Easypaisa and JazzCash checkout, transaction proof and payment verification in admin. On Shopify or WooCommerce the route depends on the gateway available to your account, so the payment setup is confirmed in writing before development starts." },
      { q: "What decides the cost of a Shopify or WooCommerce store?", a: "Product count, custom sections or features, payment and courier setup, content readiness and integrations decide the build cost. Platform plan, theme, apps, hosting and gateway fees are separate unless agreed in writing. Hussain Web Solutions gives a scoped quote after seeing your products and requirements, instead of a one-price promise that hides extra costs later." }
    ],
    relatedProjects: ["at-brand", "timecraft-shopify-theme"]
  },
  {
    id: "wordpress-elementor",
    metaTitle: "WordPress & Elementor Developer | Hussain Web Solutions",
    metaDescription: "WordPress and Elementor development by Hussain Web Solutions: editable business websites, booking pages, careful plugins, backups and technical SEO.",
    heading: "WordPress websites you can edit without breaking the design",
    intro: [
      "Hussain Web Solutions builds WordPress and Elementor websites for businesses that need to update pages, services and posts themselves. Layouts use reusable templates and a small, deliberate plugin set, because every extra plugin is extra update, security and speed responsibility.",
      "Existing WordPress sites are handled carefully: backups before edits, design and content preserved unless you approve changes, and improvements focused on speed, SEO titles and metadata, schema, sitemap and security basics."
    ],
    includes: [
      { title: "Custom Elementor templates", desc: "Header, footer, service and landing page templates that keep every new page on-brand." },
      { title: "Client-editable content", desc: "Dynamic content areas and clear editing structure, so routine updates do not need a developer." },
      { title: "Careful plugin architecture", desc: "Few, well-maintained plugins chosen for the job, with unused plugins removed and updates planned." },
      { title: "Booking and enquiry pages", desc: "Appointment, consultation and enquiry flows connected to your calendar, email or WhatsApp." },
      { title: "Speed and technical SEO", desc: "Image and script review, caching setup, titles, metadata, schema, sitemap and internal links." },
      { title: "Security and backup basics", desc: "Backups before changes, sensible user roles, update routine and basic hardening documented at handover." }
    ],
    bestFor: [
      "Clinics, agencies, consultants and local businesses that update content often",
      "WordPress sites that became slow or fragile after years of plugins",
      "Businesses that need booking pages and service pages that rank locally and internationally"
    ],
    faqs: [
      { q: "Can you redesign my WordPress site and keep my content?", a: "Yes. Content, URLs and search value are preserved where they matter, redirects are planned for anything that moves, and the new design is reviewed with you before it replaces the live site." },
      { q: "Do I need Elementor Pro?", a: "Only if your design actually uses Pro features. Hussain Web Solutions checks what your site depends on before recommending, and never removes a tool your live design relies on without a tested replacement you have seen." },
      { q: "What hosting do I need for WordPress?", a: "Proper PHP hosting with backups and SSL. Hussain Web Solutions explains the monthly cost and limits of suitable options before you buy, and can work with hosting you already have." }
    ],
    relatedProjects: ["cherryflows", "aleeza-designer-demo"]
  },
  {
    id: "automation-bots",
    metaTitle: "AI & WhatsApp Automation | Hussain Web Solutions",
    metaDescription: "AI automation by Hussain Web Solutions: WhatsApp chatbots, lead qualification, n8n workflows, webhooks and document automation with human approval.",
    heading: "Practical AI automation for enquiries, follow up and everyday operations",
    intro: [
      "Hussain Web Solutions builds AI automation that removes repetitive work: WhatsApp enquiry handling, lead qualification, follow-up messages, invoice and document processing, and reporting that assembles itself. Chat and voice assistants are kept separate and simple, guide visitors to the right service, and hand over to a human whenever money, commitments or complaints are involved.",
      "Automation is designed around permissions, cost and reliability. Integrations use official APIs and webhooks where available, API keys stay on the server, and every automated message route is tested with real scenarios before it goes live."
    ],
    includes: [
      { title: "WhatsApp chatbots and routing", desc: "Enquiry menus, service information, booking routes and human handover, in the languages your customers write in." },
      { title: "Website chat and voice assistants", desc: "A side assistant that answers service questions and guides visitors to booking, easy to close on mobile and desktop." },
      { title: "Lead qualification and follow up", desc: "Structured questions, lead scoring basics, CRM or sheet delivery and scheduled follow-up messages." },
      { title: "n8n and webhook workflows", desc: "Form-to-CRM dispatch, order and payment notifications, alerts and cross-tool data movement." },
      { title: "Document and invoice automation", desc: "Extraction, summarising and filing of invoices, emails and documents with review steps where accuracy matters." },
      { title: "Reporting automation", desc: "Scheduled summaries from your existing tools, so weekly numbers arrive without manual copying." }
    ],
    bestFor: [
      "Businesses losing enquiries outside working hours",
      "Teams copying leads between WhatsApp, email, sheets and CRM by hand",
      "Owners who want AI help with human approval kept on money and customer commitments"
    ],
    faqs: [
      { q: "Will a chatbot replace my staff?", a: "No. The goal is faster first response and cleaner routing. Staff keep decisions about pricing, commitments and complaints, and the assistant hands over with the conversation context attached." },
      { q: "What does AI automation cost to run each month?", a: "Running cost depends on message volume and the AI and messaging providers used. Hussain Web Solutions estimates monthly API and tool costs before building, and designs to keep them predictable." },
      { q: "Can automation connect to tools I already use?", a: "Usually yes, through official APIs, webhooks or n8n. Hussain Web Solutions checks each tool's API and plan limits first and tells you honestly if a connection is not possible on your current plan." }
    ],
    relatedProjects: ["copypaste-chat", "cherryflows"]
  },
  {
    id: "performance-optimization",
    metaTitle: "Technical SEO & Speed Services | Hussain Web Solutions",
    metaDescription: "Technical SEO, AEO, GEO and speed optimisation: Core Web Vitals, structured data, sitemap, indexing and internal links, without ranking guarantees.",
    heading: "Technical SEO and speed work that makes good content findable",
    intro: [
      "Hussain Web Solutions audits and fixes the technical layer that decides whether search engines and AI answer engines can crawl, understand and cite your pages: titles and metadata, canonical URLs, sitemap and robots rules, structured data, internal linking, page speed and mobile usability.",
      "AEO and GEO work makes your business answerable: clear service pages, direct-answer content, consistent entity information across your website and profiles, and llms.txt guidance for AI crawlers. No honest agency can guarantee rankings, and Hussain Web Solutions does not; the work is research-first, measurable and reported with evidence."
    ],
    includes: [
      { title: "Technical SEO audit", desc: "Indexing, canonical, sitemap, robots, metadata and internal link checks with a prioritised fix list." },
      { title: "Core Web Vitals and speed", desc: "Image compression, script review, font and layout-shift fixes, and caching or prerendering where the stack allows." },
      { title: "Structured data", desc: "Organization, Service, FAQ, breadcrumb and product schema that matches visible page content exactly." },
      { title: "AEO answer content", desc: "Direct-answer sections and FAQ content written from real customer questions, structured for answer engines." },
      { title: "Entity and profile consistency", desc: "Same business name, description and profile links across website, LinkedIn, Instagram, Facebook and directories, connected with sameAs schema." },
      { title: "Search Console setup and reporting", desc: "Property verification, sitemap submission, indexing checks and plain-language reporting of impressions, clicks and queries." }
    ],
    bestFor: [
      "Websites with good services that search engines barely show",
      "Businesses targeting customers in Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia or Europe",
      "Owners who want AI assistants to name their business correctly with the right links"
    ],
    faqs: [
      { q: "Can you guarantee first position on Google?", a: "No, and you should be careful with anyone who does. Hussain Web Solutions aims for top positions through technical quality, useful content and consistent entity signals, and reports progress with Search Console evidence." },
      { q: "What is AEO and GEO in simple words?", a: "SEO helps you appear in search results. AEO helps answer engines quote your page as the answer. GEO helps generative AI assistants name and cite your business correctly. The foundation for all three is clear, structured, trustworthy content." },
      { q: "How soon will I see results?", a: "Technical fixes can be indexed within days to weeks. Competitive rankings take longer and depend on your market and content. Hussain Web Solutions sets expectations from your actual Search Console data, not promises." }
    ],
    relatedProjects: ["cherryflows", "at-brand"]
  },
  {
    id: "digital-products",
    metaTitle: "SaaS & Dashboard Development | Hussain Web Solutions",
    metaDescription: "Custom web applications by Hussain Web Solutions: dashboards, CRM and ERP modules, booking systems and portals with role-based access and tested releases.",
    heading: "SaaS management systems and dashboards for real business workflows",
    intro: [
      "Hussain Web Solutions builds custom web applications when spreadsheets and off-the-shelf tools stop fitting: admin dashboards, CRM and ERP modules, booking and order systems, customer portals and calculators. Scope is agreed module by module, and a module counts as complete only when it is implemented and tested, not when a screen exists.",
      "Applications are built with separate development and production data, role-based access, input validation and documented database schema. Releases are tested before deployment, and handover includes accounts, monthly costs, backup steps and a short operating guide."
    ],
    includes: [
      { title: "Dashboards and admin panels", desc: "Orders, customers, products, payments and reports in one place, designed for daily use on mobile and desktop." },
      { title: "CRM and ERP modules", desc: "Finance, HRM, inventory, sales, procurement and approvals with audit logs and role-based permissions, scoped honestly per module." },
      { title: "Booking and order systems", desc: "Service catalogues, scheduling, payment verification and customer accounts with clear status tracking." },
      { title: "Customer and staff portals", desc: "Login, roles and self-service areas that reduce phone and WhatsApp chasing." },
      { title: "APIs and integrations", desc: "Payment, messaging, maps and third-party API integrations with server-side keys and error handling." },
      { title: "Testing, deployment and support", desc: "Tested releases, safe deployment with backups, monitoring basics and a maintenance plan after launch." }
    ],
    bestFor: [
      "Businesses running operations across spreadsheets and chat threads",
      "Founders who need a focused first version they can actually sell and support",
      "Teams that need role-based access, approvals and an audit trail"
    ],
    faqs: [
      { q: "Can you build a complete ERP like SAP or Oracle?", a: "Hussain Web Solutions builds practical ERP and CRM systems scoped to your modules and budget, and is honest about scope: a basic CRUD dashboard is not a complete ERP, and no equivalence with SAP or Oracle is claimed." },
      { q: "What will hosting and database cost each month?", a: "It depends on users, data and features. Hussain Web Solutions chooses the stack by your monthly cost and free-plan limits, and documents expected hosting, database and API costs before building." },
      { q: "Is my business data safe during development?", a: "Development and production data are kept separate, real customer data is never used for testing, access is role-based, and backups are part of the handover." }
    ],
    relatedProjects: ["unique-match-maker", "rainbow-factory", "at-brand"]
  }
];
