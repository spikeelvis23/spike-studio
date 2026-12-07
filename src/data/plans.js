// PRICING (3 tiers)
// Change a price, a line or a button label here and the pricing section updates.

// How many months are free when someone buys the full year.
// 2 means they pay for 10 months and get 12. Change this one number to change the deal.
export const MONTHS_FREE = 2

export const pricingIntro = {
  heading: ['Three ways', 'to get online.'], // each item is its own line
  line: 'Start monthly with $0 down, or have me build something bigger that you own outright.',
}

// TIER 1: the main offer. All three monthly prices show inside this one card.
export const monthlyTier = {
  name: 'Monthly Website',
  tag: 'Most popular',
  pitch: 'Live in 48 hours. One low monthly price, with hosting and updates handled.',
  options: [
    { name: 'Starter', monthly: 99, pitch: 'One page site. Get found and get calls.' },
    { name: 'Business', monthly: 179, pitch: 'Up to 5 pages, with pickup ordering or online booking.' },
    { name: 'Pro', monthly: 299, pitch: 'Business plus a specials page, social graphics and monthly reports.' },
  ],
  includes: ['Hosting, domain and SSL included', 'Your updates done for you', 'Free mockup before you pay'],
  fine: '$0 to start. First month billed when you approve your site. 6 month minimum, then month to month.',
  button: 'Start my site',
}

// TIER 2: one time builds. Only "from" prices, never a maximum.
export const buildTier = {
  name: 'Small Business',
  price: 'Starting at $2,000',
  pitch: 'A bigger site you own outright. One build price, no monthly plan needed.',
  examples: [
    { name: 'Multi-page site', detail: 'About, services, gallery and contact pages', from: 2000 },
    { name: 'Online ordering', detail: 'Menu, cart and pickup orders straight to you', from: 3000 },
    { name: 'Online booking', detail: 'Services, staff and open time slots', from: 3500 },
    { name: 'Ordering plus booking', detail: 'Both, plus specials and a promo page', from: 4500 },
  ],
  button: 'Get a quote',
}

// TIER 3: anything $5k and up goes to a free consultation. No price list.
export const customTier = {
  name: 'Custom / Growth',
  range: 'Projects $5k – $30k+',
  pitch: 'Online stores, member logins, custom tools and bigger builds. We start with a free call so the plan fits what you actually need.',
  points: ['Custom features and integrations', 'Online stores and member areas', 'A plan and quote made for you'],
  button: 'Book a free consultation',
}
