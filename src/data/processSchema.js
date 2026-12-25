// HowTo structured data for the visible project-process steps.
// Steps come from the same processSteps the pages render, so schema text
// always matches visible page content exactly (no separate copy to drift).
export const buildProcessHowTo = (processSteps, url, name) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name,
  description:
    'How a WordPress, Shopify, web development, SaaS or n8n automation project works with Hussain Web Solutions, from first talk to launch.',
  url,
  step: (processSteps || []).map((step, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: step.title,
    text: step.desc,
    url: `${url}`,
  })),
});
