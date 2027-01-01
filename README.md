# vaibhavpanchal.cv

The source of my resume website. It is plain HTML with no build step: a push to `main` is a new version of the site.

| To change | Do this |
|---|---|
| Text on the home page | Edit `index.html`. Each section starts with a comment such as `Projects` or `Background`. |
| A project's own page | Edit `pune-aqi.html`, `breakrank.html` or `github-issues.html`. They share `story.css` and `story.js`. |
| A new project | In `index.html`, copy a card, add a button above the periodic table and mark the tools it uses. Copy a project page, link it from "Next project", and add it to `sitemap.xml`. There is room for five. |
| The resume PDF | Replace `Vaibhav-Panchal-Resume.pdf` and keep the same file name. |
| The picture shown when the link is shared | Replace `og.png` (1200 × 630). |
| The icon in the browser tab | Replace `icon.svg`, `favicon.ico` (16, 32 and 48 px) and `apple-touch-icon.png` (180 px). |

To see it on your own computer, run `python3 -m http.server --bind 127.0.0.1` in this folder and open http://localhost:8000.

## The hills on the first screen

They are the live forecast of [pune-aqi](https://github.com/vaibhavpanchal9/pune-aqi). The far hill is the top of the 80% range, the middle one the forecast, and the near one the bottom of the range. The sky follows the real height of the sun over Pune at each hour. The page draws a saved copy first and swaps in the live forecast when the API answers. If the API is asleep or down, the saved copy stays and says its date.

The typeface is Anek Latin by Ek Type, under the SIL Open Font License (`fonts/OFL.txt`).
