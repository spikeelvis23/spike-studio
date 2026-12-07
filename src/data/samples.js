// SAMPLE SITES ("View the live sample →" cards)
// To add one, copy a { ... } block, paste it under the last one, and change the words.
//   name:    the card title
//   kind:    small blue label above the title
//   blurb:   one line about the site
//   url:     the live link ("Open in new tab" in the preview window)
//   preview: a copy of the site inside this site (/public/samples/<folder>/index.html).
//            The pop-up preview shows this copy, because claude.ai pages refuse
//            to show inside another website's window.
//   desktop / phone: screenshots in /public/work/ (leave out to show a colored box)
//   color:   the colored box shown when there's no screenshot
//   sample:  true = shows a "Sample concept" tag (for made-up businesses)
//   reel:    true = also show it big in "The work" with laptop + phone mockups
//            (only for samples that have both screenshots)

// Builds the path to a copy in /public/samples/, so it works on GitHub Pages.
const copy = (folder) => `${import.meta.env.BASE_URL}samples/${folder}/index.html`

export const samples = [
  {
    name: 'Ferry St Pizza',
    kind: 'Restaurant ordering',
    blurb: 'Tabbed menu, live pickup order tray, and an “open now” badge that knows what day it is.',
    url: 'https://claude.ai/artifact/KmeHnzxsSWuNtMsUU7qu55',
    preview: copy('ferry-street-pizza'),
    desktop: 'ferry-street-pizza-desktop.jpg',
    phone: 'ferry-street-pizza-phone.jpg',
    color: '#1F4D3A',
    sample: true, // shows a "Sample concept" tag (made-up business)
    reel: true,
  },
  {
    name: 'Skinner Scoop',
    kind: 'Ice cream shop',
    blurb: 'Build your own cone that stacks live on screen, with flavor filters and pickup ordering.',
    url: 'https://claude.ai/artifact/2siZ6KS379ytZ2yrfKsarY',
    preview: copy('skinner-scoop'),
    desktop: 'skinner-scoop-desktop.jpg',
    phone: 'skinner-scoop-phone.jpg',
    color: '#E0577F',
    sample: true, // shows a "Sample concept" tag (made-up business)
    reel: true,
  },
  {
    name: 'Spike Kirumira Websites',
    kind: 'Studio page',
    blurb: 'My own studio page: monthly plans, live samples and a free mockup offer.',
    url: 'https://claude.ai/artifact/8LFo3V35wcVoB2qQDpr4Yb',
    preview: copy('spike-kirumira-websites'),
    color: '#2348D1',
  },
].map((sample) => ({ ...sample, cta: 'View the live sample' }))
