# PackSize Tools

Free packaging calculators (static HTML/CSS/JS, no backend).

## Tools
- Magnetic Rigid Box Wrap Calculator
- Paper Shopping Bag Sheet Calculator
- Box Lid and Base Calculator
- Envelope Paper Cutting Calculator
- Table Tent Card Fold Calculator
- Packaging Material Estimator

## Deploy on GitHub Pages
1. Create a repository named `packsize-tools`.
2. Upload the contents of `site/` to the repository root (or upload `packsize-tools.zip` and extract it with your extract workflow).
3. Settings → Pages → Deploy from branch → `main` / root.
4. Replace the GSC/Bing verification placeholders in each page head with your real codes, then submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
5. Ad containers are empty `data-ad-slot` divs — insert only approved ad scripts.

## Test
`node test.js` checks calculator formulas against sample dimensions.
