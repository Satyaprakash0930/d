# KINZORA ACADEMY website

Static site (HTML, CSS, JavaScript). No build step.

## Run
Open `index.html`, or serve the folder: `npx serve .` or `python3 -m http.server`.

## Structure
- `index.html` : all sections (hero, about + founder, programs, why, experience, schools, gallery, FAQ, final CTA, contact)
- `css/style.css` : design tokens and styles (light theme, orange #E87932)
- `js/main.js` : nav, scroll reveal, form validation, hero video loader
- `assets/images/founder.jpg` : founder photograph
- `assets/video/` : put hero footage here (see README.txt inside)

## Before launch
- Add real hero video and poster; set `HERO` in `js/main.js`.
- Replace gallery and school placeholders with real photographs.
- Enquiry form currently opens the visitor's email app (mailto: kinzora.academy@gmail.com). Replace with a form service or server endpoint for real submissions.
- Add Privacy Policy and Terms pages, founder name if wanted, verified FAQ answers, program details, sitemap.xml, robots.txt, canonical URL and social preview image.
