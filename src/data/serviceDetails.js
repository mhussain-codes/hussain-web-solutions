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
      { title: "Discovery and page plan", desc: "We list the pages, features, content and deadline before we start, so the price and the work are clear from day one." },
      { title: "Mobile-first responsive design", desc: "Designed for phones first, then tablet and computer, with easy-to-read text and one clear button on each screen." },
      { title: "Clean, simple code", desc: "We build in a clean and simple way, so your website stays easy to update after handover." },
      { title: "Ready for Google search", desc: "Clear page titles and descriptions, a sitemap for Google, and links between your pages, so customers can find you in search." },
      { title: "Forms and integrations", desc: "Contact and booking forms, WhatsApp buttons, maps, and the other tools your business already uses." },
      { title: "Testing and handover", desc: "We test on phone and computer, check every link and form, then hand over the live link, accounts, costs and a short guide." }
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
    relatedProjects: ["garbtogs-industry", "cherryflows", "aleeza-designer-demo"]
  },
  {
    id: "shopify-ecommerce",
    metaTitle: "Shopify & WooCommerce Stores | Hussain Web Solutions",
    metaDescription: "Shopify and WooCommerce development by Hussain Web Solutions: clear product pages, cart and checkout setup, Liquid sections and mobile-first stores.",
    heading: "Shopify and WooCommerce stores that are easy to buy from",
    intro: [
      "Hussain Web Solutions builds and improves Shopify and WooCommerce stores where product pages are easy to scan, delivery and returns information is easy to find, and checkout has no surprises. Custom Liquid sections and theme work are done on an unpublished copy first, so your live store keeps selling while changes are tested.",
      "Store structure matters for search as much as design: collection and product titles, descriptions, internal links, structured data and image handling are set up so Google and AI shopping answers can understand what you sell, where you deliver and how ordering works."
    ],
    includes: [
      { title: "Store setup and structure", desc: "Product groups, menus and page links planned around how your customers actually shop." },
      { title: "Product page layouts", desc: "Clear price, size and colour options, delivery and return notes, placed where buyers look for them." },
      { title: "Cart and checkout setup", desc: "Cart, checkout, payment and delivery options set up and tested with a real test order before launch." },
      { title: "Shopify design changes", desc: "New sections and design changes are made on a safe copy first, tested on mobile, then published." },
      { title: "WooCommerce builds", desc: "WordPress and WooCommerce stores with only the tools you need, backups before changes, and speed checks." },
      { title: "COD, Easypaisa and JazzCash routes", desc: "For Pakistan stores, cash on delivery, Easypaisa and JazzCash ordering routes are set up clearly on product and cart pages, with delivery charges and payment instructions shown before the customer confirms. The exact payment method depends on your platform and gateway account, and that is agreed before build." },
      { title: "Delivery zones and courier clarity", desc: "Delivery areas, charges and timing written in simple words, so customers know the full cost before they order." }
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
      { title: "Custom Elementor templates", desc: "Ready designs for your header, footer and pages, so every new page looks like your brand." },
      { title: "Client-editable content", desc: "Simple editing areas, so you can update text and photos yourself without a developer." },
      { title: "Only the tools you need", desc: "Few, trusted tools chosen for the job. Extra tools are removed and updates are planned." },
      { title: "Booking and enquiry pages", desc: "Booking and enquiry pages connected to your calendar, email or WhatsApp." },
      { title: "Speed and technical SEO", desc: "Faster images, clear page titles, a sitemap for Google, and links between your pages." },
      { title: "Security and backup basics", desc: "Backups before changes, safe logins for your team, and simple security steps explained at handover." }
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
    metaTitle: "AI, WhatsApp & n8n Automation | Hussain Web Solutions",
    metaDescription: "n8n automation by Hussain Web Solutions: WhatsApp replies, follow-up messages and document work done automatically, with a person checking important steps.",
    heading: "Simple AI and n8n automation for messages, follow up and daily work",
    intro: [
      "We build simple n8n and AI automation for work you repeat every day: WhatsApp customer messages, follow-up messages, invoices and documents, and weekly reports. A real person always takes over for money, promises and complaints.",
      "We keep it safe and low cost. Your passwords and keys stay private, and we test every automatic message with real examples before it goes live."
    ],
    includes: [
      { title: "WhatsApp chatbots and routing", desc: "Simple menus, service information and booking options, with a real person taking over when needed, in your customers language." },
      { title: "Website chat and voice assistants", desc: "A small assistant on the side that answers questions and guides visitors to booking. Easy to close on phone and computer." },
      { title: "New customer follow up", desc: "Simple questions for new customers, their details saved in a sheet, and follow-up messages sent on time." },
      { title: "n8n automation", desc: "Website forms, order and payment updates, and alerts sent automatically between your apps." },
      { title: "Document and invoice automation", desc: "Invoices, emails and documents read, summarised and filed for you, with a person checking where accuracy matters." },
      { title: "Reporting automation", desc: "Weekly summaries from your tools arrive automatically, without copying numbers by hand." }
    ],
    bestFor: [
      "Businesses that miss customer messages after working hours",
      "Teams copying customer details between WhatsApp, email and sheets by hand",
      "Owners who want automatic help, but a person still approves money and promises"
    ],
    faqs: [
      { q: "Will a chatbot replace my staff?", a: "No. It only replies faster and sends the chat to the right person. Your staff still decide prices, promises and complaints." },
      { q: "What does AI automation cost to run each month?", a: "It depends on how many messages you send each month. We estimate the monthly cost before building, so there are no surprises." },
      { q: "Can automation connect to tools I already use?", a: "Usually yes, with n8n automation. We check your tools and your current plans first, and tell you honestly if a connection is not possible." }
    ],
    relatedProjects: ["copypaste-chat", "cherryflows"]
  },
  {
    id: "performance-optimization",
    metaTitle: "Technical SEO & Speed Services | Hussain Web Solutions",
    metaDescription: "Technical SEO, AEO, GEO and speed optimisation: Core Web Vitals, structured data, sitemap, indexing and internal links, without ranking guarantees.",
    heading: "Google search and speed work, so customers can find you",
    intro: [
      "Hussain Web Solutions audits and fixes the technical layer that decides whether search engines and AI answer engines can crawl, understand and cite your pages: titles and metadata, canonical URLs, sitemap and robots rules, structured data, internal linking, page speed and mobile usability.",
      "AEO and GEO work makes your business answerable: clear service pages, direct-answer content, consistent entity information across your website and profiles, and llms.txt guidance for AI crawlers. No honest agency can guarantee rankings, and Hussain Web Solutions does not; the work is research-first, measurable and reported with evidence."
    ],
    includes: [
      { title: "Technical SEO audit", desc: "We check that Google can find and read your pages, then give a simple fix list, most important first." },
      { title: "Website speed", desc: "Smaller images, fewer heavy files, and fixes for pages that jump while loading, so your site feels fast." },
      { title: "Structured data", desc: "Extra information for Google and AI search that matches exactly what visitors see on the page." },
      { title: "AEO answer content", desc: "Short, direct answers to real customer questions, written so Google and AI assistants can use them." },
      { title: "Same name everywhere", desc: "The same business name, description and profile links on your website, LinkedIn, Instagram and Facebook, so search engines know it is one business." },
      { title: "Search Console setup and reporting", desc: "We connect Google Search Console, send your sitemap, check your pages in Google, and report results in simple words." }
    ],
    bestFor: [
      "Websites with good services that search engines barely show",
      "Businesses targeting customers in Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia or Europe",
      "Owners who want AI assistants to name their business correctly with the right links"
    ],
    faqs: [
      { q: "Can you guarantee first position on Google?", a: "No, and you should be careful with anyone who does. Hussain Web Solutions aims for top positions through technical quality, useful content and consistent entity signals, and reports progress with Search Console evidence." },
      { q: "What is AEO and GEO in simple words?", a: "SEO helps you show in Google search. AEO and GEO help AI assistants, like ChatGPT, name your business correctly when people ask. All three need clear, honest content on your website." },
      { q: "How soon will I see results?", a: "Technical fixes can be indexed within days to weeks. Competitive rankings take longer and depend on your market and content. Hussain Web Solutions sets expectations from your actual Search Console data, not promises." }
    ],
    relatedProjects: ["cherryflows", "at-brand"]
  },
  {
    id: "digital-products",
    metaTitle: "SaaS & Dashboard Development | Hussain Web Solutions",
    metaDescription: "SaaS development by Hussain Web Solutions: simple dashboards and business systems for records, payments and reports, tested before launch.",
    heading: "SaaS development and dashboards for your daily business work",
    intro: [
      "Hussain Web Solutions builds custom web applications when spreadsheets and off-the-shelf tools stop fitting: admin dashboards, CRM and ERP modules, booking and order systems, customer portals and calculators. Scope is agreed module by module, and a module counts as complete only when it is implemented and tested, not when a screen exists.",
      "Applications are built with separate development and production data, role-based access, input validation and documented database schema. Releases are tested before deployment, and handover includes accounts, monthly costs, backup steps and a short operating guide."
    ],
    includes: [
      { title: "Dashboards and admin panels", desc: "Orders, customers, products, payments and reports in one place, designed for daily use on mobile and desktop." },
      { title: "CRM and ERP modules", desc: "Money, staff, stock, sales and approvals in one system, with a record of who changed what. We agree each part clearly before building." },
      { title: "Booking and order systems", desc: "Services, booking times, payment checking and customer accounts, with clear order status." },
      { title: "Customer and staff portals", desc: "Logins for customers and staff, so they can check things themselves instead of calling or messaging." },
      { title: "Connecting your other tools", desc: "Payments, messages, maps and other apps connected safely, with clear messages if something fails." },
      { title: "Testing, deployment and support", desc: "Tested before launch, backups before every update, and a simple care plan after launch." }
    ],
    bestFor: [
      "Businesses running operations across spreadsheets and chat threads",
      "Founders who need a focused first version they can actually sell and support",
      "Teams that need role-based access, approvals and an audit trail"
    ],
    faqs: [
      { q: "Can you build a complete ERP like SAP or Oracle?", a: "We build practical business systems for the parts you need and your budget, and we are honest about size: a simple dashboard is not a complete ERP like SAP or Oracle." },
      { q: "What will hosting and database cost each month?", a: "It depends on users, data and features. Hussain Web Solutions chooses the stack by your monthly cost and free-plan limits, and documents expected hosting, database and API costs before building." },
      { q: "Is my business data safe during development?", a: "Test data and real data are kept separate, real customer data is never used for testing, each person only sees what they should, and backups are part of handover." }
    ],
    relatedProjects: ["unique-match-maker", "rainbow-factory", "at-brand"]
  }
];
