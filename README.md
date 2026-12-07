# Spike Studio

Spike Kirumira's web studio site. Vite + React, plain CSS modules, Framer Motion.

Live at: https://spikeelvis23.github.io/spike-studio/

---

## Run it on your computer

```bash
cd ~/spike-studio
npm run dev
```

Open the link it prints (usually http://localhost:5173/spike-studio/). The page refreshes by itself every time you save a file. Press `Ctrl + C` in the terminal to stop it.

---

## Change any text

**Most of the words on the site live in `src/content.js`.** These have their own files:

- **Prices and plans:** `src/data/plans.js` (the 3 pricing tiers, button words, and `MONTHS_FREE` at the top for the full year deal)
- **Sample sites:** `src/data/samples.js` (the "View the live sample" cards)
- **FAQ questions:** `src/data/faq.js`

1. Open `src/content.js`.
2. Find the section you want (each one has a big number comment, like `// 7. PRICING`).
3. Change the words **between the quotes**. Leave the quotes `' '` and the commas `,` where they are.
4. Save. The page updates.

Examples:

```js
// Change the hero line
line: 'A custom site built in 48 hours...',
```

**Apostrophes:** the text uses curly ones (`’`) so they don't break the quotes. If you type a normal `'` inside a line, the file breaks. Either copy a `’` from somewhere else in the file, or put a backslash in front: `don\'t`.

### Add an FAQ question

Open `src/data/faq.js`. Copy one block in the `faq` list, paste it under the last one, and change the words:

```js
  {
    q: 'Your question here?',
    a: 'Your answer here.',
  },
```

### Fill in your social links (ball pit + footer)

Each social account is a ball in the ball pit **and** a link in the footer. They live in the `socials` list near the bottom of `content.js`. Paste the link between the empty quotes:

```js
{ label: 'in', name: 'LinkedIn', color: '#0A66C2', url: 'https://www.linkedin.com/in/your-name' },
```

While `url` is `''`, it shows "coming soon" and can't be clicked.

- `label` is the short text printed on the ball (1 to 3 characters).
- `color` is the ball color. `ink` is the label color (white if you leave it out).
- To add a new ball, copy a line, paste it under the others, and change it.

---

## Add a new project card

1. **Take screenshots** of the site:
   - a desktop one (wide, about 1600 × 1000)
   - a phone one (tall, about 390 × 820), only needed if it goes in the big work reel
2. **Save them** in `public/work/`, using lowercase names with dashes, like `river-road-tacos-desktop.jpg` and `river-road-tacos-phone.jpg`.
3. **Open `src/content.js`**, find `export const projects = [`, and paste this block right before the `]` that closes the list:

```js
  {
    name: 'River Road Tacos',
    kind: 'Restaurant site',
    blurb: 'One short sentence about what the site does for the business.',
    url: 'https://link-to-the-site.com',
    cta: 'Visit the site',
    desktop: 'river-road-tacos-desktop.jpg',
    phone: 'river-road-tacos-phone.jpg',
    color: '#2348D1',
    reel: false,
  },
```

**Sample sites go in `src/data/samples.js` instead.** They open in the pop-up preview window (Desktop / Phone toggle). The pop-up can't show claude.ai pages directly (claude.ai blocks that), so each sample needs a copy saved at `public/samples/<folder>/index.html`. Set `preview: copy('<folder>')` to show that copy, and `url` to the claude.ai link for the "Open in new tab" button.

What each line means:

| Line | What it does |
|---|---|
| `name` | Big title on the card |
| `kind` | Small label above the title |
| `blurb` | One sentence under the title |
| `url` | Where the card links. Use `''` for "Link coming soon". |
| `cta` | The link text, like "Visit the site" |
| `desktop` / `phone` | Screenshot file names in `public/work/` |
| `color` | Placeholder color shown until the screenshot exists |
| `reel` | `true` = also shows in the big work reel with phone + laptop mockups |
| `sample` | Add `sample: true,` for made-up businesses. It shows a "Sample concept" tag. |
| `preview` | (samples only) the copy in `public/samples/` that the pop-up shows |

4. Save. The card shows up in the grid. The "Your business here" card always stays last.

---

## Add your photo and hero video

- **Headshot:** save it as `public/spike.jpg` (a tall photo works best, about 4:5). Until then a blue "SK" box shows.
- **Hero video:** save it as `public/hero-loop.mp4`. Keep it short (5 to 10 seconds), silent, and under about 4 MB so the page stays fast. Until then the cobalt gradient shows. People who turn on "reduce motion" always see the gradient.

---

## Publish your changes

```bash
git add .
git commit -m "Update pricing"
git push
```

GitHub rebuilds and republishes the site by itself in about a minute. You can watch it under the **Actions** tab of the repo.

---

## Where things are

```
src/content.js          ← hero, ticker, about, project cards, 23VM band, footer words
src/data/samples.js     ← sample sites (pop-up preview + claude.ai link)
src/data/plans.js       ← the 3 pricing tiers + MONTHS_FREE
src/data/faq.js         ← FAQ questions and the "Ask me anything" box words
src/styles/global.css   ← brand colors and fonts (top of the file)
src/components/         ← one file per section, plus its .module.css styles
src/App.jsx             ← the order of the sections
public/                 ← photo, video, screenshots, favicon
public/samples/         ← copies of the sample sites, shown in the preview window
```

## Good to know

- **Reduced motion:** if someone's phone or computer asks for less motion, the ticker stops, the tilt and slide animations turn off, and the hero video doesn't play.
- **Keyboard:** everything works with Tab, Enter and Esc. The contact overlay keeps focus inside it and Esc closes it.
- **Fonts** (Archivo Black, Inter) are bundled with the site, so there are no Google Fonts requests.
