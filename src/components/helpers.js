// Builds the right path to a file in /public, so it works on GitHub Pages.
export const asset = (file) => `${import.meta.env.BASE_URL}${file}`

// Shared animation settings
export const ease = [0.22, 1, 0.36, 1]

// Fade + rise when a section scrolls into view (plays once)
export const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.7, ease },
}
