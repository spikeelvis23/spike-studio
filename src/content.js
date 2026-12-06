// ─────────────────────────────────────────────────────────────
//  ALL THE WORDS ON THE SITE LIVE IN THIS FILE.
//  Change text here, save, and the page updates.
//  Keep the quotes "" and commas , exactly where they are.
//  See README.md for step-by-step help.
// ─────────────────────────────────────────────────────────────

export const email = 'spikebusinessdev@gmail.com'

// 1. HERO (top of the page)
export const hero = {
  headline: ['Sites that sell.', 'Built in 48 hours.'], // each item is its own line
  line: 'Websites for Eugene businesses that work on every phone. You see a free mockup before you spend a dime.',
  button: 'Get a free mockup',
  video: 'hero-loop.mp4', // file in /public. Until it exists, a cobalt gradient shows.
}

// 2. TICKER (the scrolling band)
export const ticker = ['Eugene built', '48-hour sites', 'Free mockup first']

// 3. ABOUT
export const about = {
  heading: 'Hey, I’m Spike.',
  photo: 'spike.jpg', // file in /public
  lines: [
    'I build websites for Eugene businesses. Pizza shops, barbers, ice cream windows, you name it.',
    'You talk to the person actually building your site. That’s me. No call center, no “account manager.”',
    'Self taught and building in public, so you always see the work before you pay for it.',
  ],
}

// 4 + 5. WORK
// "reel: true" puts a project in the big work reel with phone + laptop mockups.
// Every project shows in the grid.
// Screenshots go in /public/work/. Name them like the "desktop" and "phone" values below.
// Leave url as '' if there is no link yet. It shows "Link coming soon".
// sample: true adds a "Sample concept" tag (for made-up businesses).
export const projects = [
  {
    name: 'Ferry Street Pizza',
    kind: 'Restaurant ordering',
    blurb: 'Tabbed menu, live pickup order tray, and an “open now” badge that knows what day it is.',
    url: `${import.meta.env.BASE_URL}samples/ferry-street-pizza/index.html`,
    cta: 'View the live sample',
    desktop: 'ferry-street-pizza-desktop.jpg',
    phone: 'ferry-street-pizza-phone.jpg',
    color: '#1F4D3A',
    sample: true,
    reel: true,
  },
  {
    name: 'Whiteaker Fade Co.',
    kind: 'Barber booking',
    blurb: 'Pick a service, barber and time slot in under a minute, plus a chalkboard price list.',
    url: `${import.meta.env.BASE_URL}samples/whiteaker-fade/index.html`,
    cta: 'View the live sample',
    desktop: 'whiteaker-fade-desktop.jpg',
    phone: 'whiteaker-fade-phone.jpg',
    color: '#5B1420',
    sample: true,
    reel: true,
  },
  {
    name: 'Skinner Scoop',
    kind: 'Ice cream ordering',
    blurb: 'Build your own cone that stacks live on screen, with flavor filters and pickup ordering.',
    url: `${import.meta.env.BASE_URL}samples/skinner-scoop/index.html`,
    cta: 'View the live sample',
    desktop: 'skinner-scoop-desktop.jpg',
    phone: 'skinner-scoop-phone.jpg',
    color: '#E0577F',
    sample: true,
    reel: true,
  },
  {
    name: 'SweepGuard',
    kind: 'Chrome extension',
    blurb: 'A speed and security checkup for your laptop, with its own dashboard.',
    url: '',
    cta: '',
    desktop: 'sweepguard.jpg',
    color: '#2348D1',
  },
]

// The last card in the grid. Clicking it opens the contact overlay.
export const yourBusinessCard = {
  name: 'Your business here',
  kind: 'Next build',
  blurb: 'Get a free homepage mockup and see your site before you pay a dime.',
  cta: 'Claim a free mockup',
}

// 6. SERVICES
export const services = [
  { title: 'One page sites', text: 'Menu or services, hours, map, click to call. Everything a customer needs, nothing they scroll past.' },
  { title: 'Pickup ordering', text: 'Customers order straight from you. No delivery app skimming off the top.' },
  { title: 'Online booking', text: 'Pick a service, pick a time, done. Fewer phone calls while your hands are busy.' },
  { title: 'Redesigns', text: 'Got a site from 2009 that zooms weird on phones? We can fix that.' },
  { title: 'Google Business setup', text: 'So you show up when somebody nearby searches “pizza near me” at 9pm.' },
  { title: 'Site care', text: 'I host it, update it, and swap your holiday hours so you never think about it.' },
]

// 7. PRICING
export const pricing = [
  {
    name: 'Starter',
    price: '$600',
    per: 'one time',
    pitch: 'A one page site that gets you found and gets you calls.',
    features: ['Services or menu, hours, location', 'Click to call and directions', 'Built for phones first', 'Ready in 48 hours'],
  },
  {
    name: 'Business',
    price: '$1,200',
    per: 'one time',
    pitch: 'For shops that want orders and bookings coming in.',
    features: ['Everything in Starter', 'Up to 5 pages', 'Pickup ordering or booking', 'Google Business Profile setup'],
    highlight: 'The sweet spot',
  },
  {
    name: 'Site care',
    price: '$50',
    per: 'per month',
    pitch: 'I host it and keep it fresh so you never think about it.',
    features: ['Hosting and domain handled', 'Menu, price and hours changes', 'Holiday hours and specials', 'Cancel any time'],
  },
]
export const pricingNote = 'Free mockup first. Half to start, half when you love it.'

// 8. FAQ
export const faq = [
  {
    q: 'Do I need to know anything technical?',
    a: 'Nope. If you can send a text with some photos, you’re overqualified. I handle the rest, domain included.',
  },
  {
    q: '48 hours? For real?',
    a: 'For real. The clock starts once I have your photos, menu or services, and hours. Still waiting on a logo from your cousin? The clock waits too.',
  },
  {
    q: 'What if I hate the mockup?',
    a: 'Then you say “no thanks” and we’re still cool. The mockup is free. You owe nothing.',
  },
  {
    q: 'What do I pay up front?',
    a: 'Zero for the mockup. If you go ahead, half to start and half when the site is done and you love it.',
  },
  {
    q: 'Do I own the website?',
    a: 'Yes. It’s yours. If you ever leave Site care, I hand over every file. No hostage situations.',
  },
  {
    q: 'I already have a website. Can you help?',
    a: 'Yep. I’ll rebuild it so it’s faster and actually works on phones. The mockup shows you the difference before you decide.',
  },
  {
    q: 'Can customers order food or book appointments?',
    a: 'Yes, on the Business plan. Orders and bookings come straight to you, without a delivery app taking a cut.',
  },
]

// 9. CONTACT OVERLAY
export const contact = {
  heading: 'Let’s talk.',
  line: 'Tell me what you sell and I’ll send a free homepage mockup within 2 days. You don’t pay a thing unless you want the full site.',
}

// 10. SOCIAL BALL PIT (just above the footer) + FOOTER LINKS
// Each one is a ball in the pit AND a link in the footer.
// Paste a profile link between the quotes in url: ''. Empty = "coming soon".
//   label: the short text printed on the ball (keep it 1 to 3 characters)
//   color: the ball's color.  ink: the label color (white if left out)
export const socialPit = {
  heading: 'Come hang out online.',
  line: 'Grab a ball and throw it, or wave your mouse through them. Tap one to follow that account.',
  hint: 'Drag, fling, tap',
}

export const socials = [
  { label: 'IG', name: 'Instagram', color: '#E1306C', url: '' }, // TODO: paste your Instagram link
  { label: 'TT', name: 'TikTok', color: '#111111', url: '' }, // TODO: paste your TikTok link
  { label: 'YT', name: 'YouTube', color: '#FF0000', url: '' }, // TODO: paste your YouTube link
  { label: 'in', name: 'LinkedIn', color: '#0A66C2', url: '' }, // TODO: paste your LinkedIn link
  { label: '23', name: '23 Ventures Media', color: '#FF6A3D', url: '' }, // TODO: paste the 23 Ventures Media link
  { label: '</>', name: 'Developer portfolio', color: '#FFFFFF', ink: '#2348D1', url: 'https://spikeelvis23.github.io' },
  { label: '@', name: 'Email Spike', color: '#14182B', url: '', email }, // uses the email at the top of this file
]

export const footerTagline = 'A Two Three Ventures company'
