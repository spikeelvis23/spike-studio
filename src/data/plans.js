// PRICING PLANS
// Change a price, a feature or a button label here and the pricing section updates.
//   monthly:        price per month on the Monthly toggle
//   yearly:         price for the whole year on the Yearly toggle (2 months free)
//   yearlyPerMonth: what the yearly price works out to per month
//   button:         the words on the plan's button
//   highlight:      a little tag on top of the card (leave it out for no tag)

export const pricingIntro = {
  heading: ['One monthly price.', 'Everything handled.'], // each item is its own line
  line: '$0 to start. Your first month is billed when you approve your site. 6 month minimum, then month to month.',
  oneTime: 'Rather own it outright? One time builds start at $900.',
  oneTimeButton: 'Ask me.',
}

export const plans = [
  {
    name: 'Starter',
    monthly: 99,
    yearly: 990,
    yearlyPerMonth: 82.5,
    pitch: 'Get found and get calls.',
    features: [
      'One page site',
      'Menu or services, hours, map',
      'Click to call and directions',
      'Hosting, domain and SSL included',
      '2 updates a month',
    ],
    button: 'Start with Starter',
  },
  {
    name: 'Business',
    monthly: 179,
    yearly: 1790,
    yearlyPerMonth: 149,
    pitch: 'Take orders and bookings online.',
    features: [
      'Everything in Starter',
      'Up to 5 pages',
      'Pickup ordering or online booking',
      'Google Business Profile setup',
      'Unlimited small updates',
      '24 hour update turnaround',
    ],
    button: 'Get my free mockup',
    highlight: 'Most popular',
  },
  {
    name: 'Growth',
    monthly: 299,
    yearly: 2990,
    yearlyPerMonth: 249,
    pitch: 'Keep customers coming back.',
    features: [
      'Everything in Business',
      'Monthly specials or promo page',
      '4 Canva social graphics a month',
      'Review request QR code and setup',
      'Monthly Google post',
      'Monthly traffic report',
    ],
    button: 'Let’s talk Growth',
  },
]
