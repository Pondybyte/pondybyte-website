# PondyByte Website

**Build Smarter. Grow Faster.**

The official public-facing website for PondyByte, an independent digital solutions initiative based in Puducherry, India.

## Overview

PondyByte helps small businesses build a clearer online presence and adopt practical digital workflows. This repository contains a responsive, single-page marketing website designed to introduce the studio, explain its services, present indicative packages and make it easy for prospective clients to get in touch.

### Website sections

- **Hero:** Brand positioning and primary project enquiry call to action.
- **Services:** Web experiences, business systems and digital care.
- **Our Work:** A featured Coastal Haven Guesthouse concept with a link to its live demo.
- **Method:** A four-step, transparent delivery approach.
- **Pricing:** Indicative Starter, Business and Growth packages.
- **Studio:** Background, approach and location.
- **Contact:** Direct email, telephone and WhatsApp links.

## Technology

| Layer | Implementation |
|---|---|
| Structure | HTML5 |
| Styling | CSS3, responsive layout and media queries |
| Interactions | Vanilla JavaScript |
| Typography | Google Fonts: Manrope, DM Sans and DM Mono |
| Brand asset | Custom SVG logo |
| Hosting | Cloudflare Workers static asset deployment / compatible static host |

No framework, package manager, build pipeline or runtime dependency is required.

## Project structure

```text
pondybyte-website/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── plogo.png
```

## Run locally

1. Clone or download this repository.
2. Open `index.html` directly in a modern browser.
3. For a local HTTP server, run one of the following from the project directory:

   ```bash
   # Python
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

## Brand assets and logo placement

The PondyByte logo mark is stored at:

```text
assets/plogo.png
```

It is used in the browser tab, header, footer and studio graphic.

To replace the mark, update `assets/plogo.png` or change its references in `index.html`.

## Contact configuration

The current public contact links are configured in `index.html`:

- Email: `pondybyte@gmail.com`
- Phone: `+91 82704 05433`
- WhatsApp: `+91 82704 05433`

Update the corresponding `mailto:`, `tel:` and `https://wa.me/` links if these details change. The WhatsApp URL includes a prefilled introductory message.

## Pricing and scope notice

The displayed package prices are **starting estimates**. They are not a substitute for a written project quotation. Before accepting a project:

- Confirm the requested pages, functionality, delivery timeline and revision scope.
- Verify domain, hosting, database, email and other third-party costs.
- State any included allowance and usage limit clearly.
- Obtain client approval for paid services or out-of-scope work before purchase.
- Confirm renewal and maintenance terms in writing.

Do not promise a booking engine, payment processing, database, dashboard, automated email delivery or other backend capability unless it is included in the agreed scope and has been tested for that client.

## Deployment

This is a static website and can be deployed to Cloudflare Pages, Cloudflare Workers Static Assets or another compatible static host.

For a Git-connected deployment:

1. Push the project files to the production branch of the GitHub repository.
2. Connect the repository to the hosting provider.
3. Configure the project as a static site with no framework build command.
4. Set the output directory to the repository root (`/`) if the provider requires one.
5. Deploy and test the published URL.

Check the hosting provider's current plan limits, commercial-use terms and custom-domain requirements before using the service for client work.

## Pre-launch checklist

- [ ] Verify email, phone and WhatsApp links on desktop and mobile.
- [ ] Confirm package prices and infrastructure allowances.
- [ ] Test navigation, section links and all calls to action.
- [ ] Check the layout at common mobile, tablet and desktop widths.
- [ ] Confirm the favicon and logo render correctly.
- [ ] Review page title, description and social preview metadata.
- [ ] Test the live deployment over HTTPS.
- [ ] Keep repository free of passwords, API keys, `.env` files and customer data.

## Maintenance

Keep the site lightweight and dependency-free. Make content changes in `index.html`, visual changes in `styles.css`, and interaction changes in `script.js`. Keep reusable brand artwork in `assets/`.

---

© PondyByte. All rights reserved.
