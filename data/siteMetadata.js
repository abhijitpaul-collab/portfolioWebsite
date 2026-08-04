/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Abhijit Paul',
  author: 'Abhijit Paul',
  headerTitle: 'Abhijit Paul',
  description:
    'Research and writing on agentic AI for software engineering, enterprise AI governance, digital commerce transformation, and cloud-native engineering leadership.',
  language: 'en-us',
  theme: 'dark', // system, dark or light — defaults to dark; readers can still switch via the toggle
  // TODO: point this at your custom domain once it is registered (e.g. https://abhijitpaul.com)
  siteUrl: 'https://abhijitpaul-collab.github.io/portfolioWebsite',
  siteRepo: 'https://github.com/abhijitpaul-collab/portfolioWebsite',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: 'emailabhijitpaul@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhijitpaul-aem',
  // TODO: add GitHub / other profile URLs here if you want them in the footer, e.g.:
  // github: 'https://github.com/your-handle',
  locale: 'en-US',
  // set to true if you want a navbar fixed to the top
  stickyNav: true,
  analytics: {
    // Add an analytics provider (Umami, Plausible, Google Analytics, etc.) once the site is live.
    // umamiAnalytics: {
    //   umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    // },
  },
  newsletter: {
    // Configure a provider (buttondown, mailchimp, convertkit, etc.) if you want readers to
    // subscribe for weekly article updates. Disabled until a provider is chosen.
    // provider: 'buttondown',
  },
  // comments: {
  //   provider: 'giscus',
  // },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
