// ─────────────────────────────────────────────────────────────
//  ALL THE WORDS ON THE SITE LIVE IN THIS FILE.
//  Change text here, save, and the page updates.
//  Keep the quotes "" and commas , exactly where they are.
//  See README.md for step-by-step help.
// ─────────────────────────────────────────────────────────────

import { samples } from './data/samples.js'

export const email = 'spikebusinessdev@gmail.com'

// 1. HERO (top of the page)
export const hero = {
  headline: ['Your website, handled.', 'One monthly price.'], // each item is its own line
  line: 'A custom site built in 48 hours, with hosting, updates and Google setup included. No big upfront bill. See a free mockup before you pay a dime.',
  button: 'Get my free mockup',
  secondary: 'See pricing', // text link that jumps down to the pricing section
  video: 'hero-loop.mp4', // file in /public. Until it exists, a cobalt gradient shows.
}

// 2. TICKER (the scrolling band)
export const ticker = ['$0 to start', 'Live in 48 hours', 'Updates included', 'Free mockup first', 'Built by a real person']

// 3. ABOUT
export const about = {
  heading: 'Hey, I’m Spike.',
  photo: 'spike.jpg', // file in /public
  lines: [
    'I build websites for small businesses, wherever you are. Pizza shops, barbers, ice cream windows, you name it.',
    'You talk to the person actually building your site. That’s me. No call center, no “account manager.”',
    'Self taught and building in public, so you always see the work before you pay for it.',
  ],
}

// 4 + 5. WORK
// The sample sites live in src/data/samples.js. Add new ones there.
// Every project shows in the "More builds" grid. "reel: true" also puts it in the
// big work reel with phone + laptop mockups.
// Screenshots go in /public/work/. Name them like the "desktop" and "phone" values.
// Leave url as '' if there is no link yet. It shows "Link coming soon".
export const projects = [
  ...samples,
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
  { title: 'Updates included', text: 'Hosting, security and your changes are part of the monthly price. New hours, new menu, done. You never think about it.' },
]

// 7. PRICING  → lives in src/data/plans.js
// 8. FAQ      → lives in src/data/faq.js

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

export const footerLine = 'Got a business? Get it online for $0 down.'
export const footerTagline = 'A 23 Ventures Media company'

// 23 VENTURES MEDIA band (right after pricing)
export const mediaBand = {
  kicker: 'Powered by 23 Ventures Media',
  heading: 'Launch loud.',
  line: 'Every site can launch with promo content from 23 Ventures Media: social posts, a launch video and a media mix made for your new site.',
  button: 'See 23VM Media Mixer',
  url: 'https://claude.ai/artifact/Lb4U139xqGEysxnK2ZZ4SA',
}
