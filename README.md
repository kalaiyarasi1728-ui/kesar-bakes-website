# Kesar Bakes — Home Bakery Website

A warm, responsive, frontend-only website created for **Kesar Bakes**, a fictional mother-and-daughter home bakery in **Indore, India** (Web Development Internship Task).

Built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready for direct hosting on **GitHub Pages** with zero build steps or backend dependencies.

---

## Project Overview

Kesar Bakes currently receives most customer orders through WhatsApp. This website showcases the bakery's menu, shares the family story behind the brand, highlights special offers and sample customer testimonials, and lets visitors submit order enquiries or prepare a pre-filled WhatsApp enquiry message.

- **Client:** Kesar Bakes (fictional home bakery)
- **Location:** Indore, India
- **Opening Days & Hours:** Tuesday to Sunday, 10:00 AM – 8:00 PM
- **First-Order Offer:** 10% OFF with promo code `FIRSTBITE`
- **Free Delivery:** Within 5 km on orders above ₹800
- **Custom Cakes:** Require 24 hours' advance notice
- **Dietary Note:** All products are eggless unless the customer requests otherwise

---

## Objective

- Showcase the complete Kesar Bakes menu (8 products across 4 categories) with clean photography and exact pricing.
- Provide smooth category filtering, mobile-friendly navigation, and accessible contrast (WCAG AA ≥ 4.5:1 for body and button text).
- Collect structured order enquiries through a validated frontend form clearly labelled as an **enquiry** (not a confirmed order or payment checkout).
- Prepare ready-to-send WhatsApp enquiry messages using a configurable placeholder phone number in `js/config.js`.

---

## Technologies Used

- **HTML5** — Semantic markup, accessible labels, landmarks, and SEO metadata
- **CSS3** — CSS Custom Properties, Flexbox, CSS Grid, responsive breakpoints down to `360px`
- **Vanilla JavaScript (ES6+)** — Dynamic menu rendering, category filtering, form validation, WhatsApp message builder, safe placeholder preview modal, and optional `localStorage` enquiry logging
- **Google Fonts** — `Playfair Display` (headings) and `DM Sans` (body/UI)

> No React, Vue, Node.js, PHP, backend server, or payment gateway is used.

---

## Brand Color Palette

| Role | Color | Hex |
| :--- | :--- | :--- |
| Saffron (accent / primary CTA) | Warm saffron gold | `#E8A33D` |
| Cream (page background) | Soft warm cream | `#FFF6E9` |
| Cocoa (primary text / footer / offers) | Deep cocoa brown | `#4A2C21` |
| Leaf Green (eggless indicator / accents) | Natural leaf green | `#5C8D4F` |
| White (card & elevated surfaces) | Pure white | `#FFFFFF` |

*(For WCAG AA ≥ 4.5:1 text contrast, dark cocoa `#4A2C21` text is paired on saffron `#E8A33D`, and a darkened leaf green `#3E6A34` is used behind white WhatsApp button labels.)*

---

## Main Features

1. **Sticky Responsive Navigation** — Smooth scrolling to Home, Our Menu, About Us, Why Choose Us, Reviews, and Contact, with a slide-in mobile drawer menu.
2. **Hero Section** — Brand headline (*"Freshly Baked. Lovingly Crafted."*), welcome offer badge (`Use FIRSTBITE for 10% OFF`), *Shop Our Menu* and *Order on WhatsApp* CTAs, and key bakery highlights.
3. **Interactive Menu & Category Filters** — Displays all 8 supplied Kesar Bakes products with consistent `4:3` imagery, eggless indicators, *Enquire Now* (auto-fills the enquiry form), and *WhatsApp* buttons:
   - **Cakes:** Kesar Pista Cake (500 g) – ₹650, Chocolate Truffle Cake (500 g) – ₹600, Custom Birthday Cake – From ₹1,200 per kg
   - **Cookies:** Atta Jaggery Cookies (250 g) – ₹220, Millet Crackers (200 g) – ₹180
   - **Brownies and Cupcakes:** Eggless Brownies (Box of 6) – ₹360, Rose Milk Cupcakes (Box of 4) – ₹320
   - **Healthy Bakes:** Whole-Wheat Banana Bread – ₹280
4. **Why Choose Us** — Four concise cards highlighting Freshly Baked, Homemade Goodness, Eggless Options, and Made with Love.
5. **Special Offers Banner** — Highlights `FIRSTBITE` (10% OFF first order with one-click copy button), free delivery within 5 km above ₹800, and 24-hour advance notice for custom cakes.
6. **Customer Reviews** — Three supplied fictional sample testimonials, clearly labelled as sample demonstration feedback.
7. **About Us** — *"A Little Story Behind Every Bake"* telling the story of the mother-and-daughter team since 2021.
8. **Validated Enquiry Form** — Fields for Full Name, Email Address, Mobile Number, Product Category, Product Selection (synced with category), Quantity, Preferred Delivery Date (enforces 24h notice for Custom Birthday Cakes), and Message / Special Requirements. Submissions are clearly marked as **demo enquiries** (never confirmed orders) and optionally stored in `localStorage`.
9. **Configurable WhatsApp Integration** — Controlled via `whatsappNumber` in `js/config.js`. While set to the placeholder (`91XXXXXXXXXX`), clicking any WhatsApp button opens a clean preview modal with the prepared message and a **Copy Message** button. Once replaced with real digits (e.g. `919876543210`), it opens `https://wa.me/...` directly.
10. **Footer & Contact Placeholders** — Displays opening days/hours, Indore, India location, email placeholder, social link placeholders, and copyright notice without inventing real contact information.

---

## Project Folder Structure

```text
kesar-bakes/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── config.js
│   └── script.js
├── assets/
│   ├── icons/
│   │   └── logo.svg
│   └── images/
│       ├── hero-bakery.jpg
│       ├── about-baking.jpg
│       ├── kesar-pista-cake.jpg
│       ├── chocolate-truffle-cake.jpg
│       ├── custom-birthday-cake.jpg
│       ├── atta-jaggery-cookies.jpg
│       ├── millet-crackers.jpg
│       ├── eggless-brownies.jpg
│       ├── rose-milk-cupcakes.jpg
│       └── banana-bread.jpg
└── screenshots/
    ├── desktop-home.png
    └── mobile-home.png
```

---

## Running Locally

1. Clone or download this repository and extract it if zipped.
2. Open the `kesar-bakes/` folder in VS Code (or any editor).
3. Either:
   - Open `index.html` directly in a web browser, **or**
   - Run a lightweight local HTTP server from inside `kesar-bakes/`:
     ```bash
     python3 -m http.server 8000
     ```
     and visit `http://localhost:8000` in your browser.

---

## Configuration Before Going Live

Edit **`js/config.js`** to replace the placeholder values with real business details:

- `whatsappNumber`: Replace `'91XXXXXXXXXX'` with the bakery's WhatsApp number (country code + digits only, no `+` or spaces).
- `emailPlaceholder`: Replace `'hello@yourbakery-placeholder.example'` with the live business email.
- `socialLinks`: Add real Instagram and Facebook URLs.

---

## Deployment Links (Placeholders)

- **Live Website URL (GitHub Pages):** `[Add live GitHub Pages URL here after deploying]`
- **GitHub Repository URL:** `[Add public GitHub repository URL here]`

---

## Screenshots

### Desktop View (`1440 × 900`, Full Page)
![Kesar Bakes Desktop Home Screenshot](screenshots/desktop-home.png)

### Mobile View (`360 × 800`)
![Kesar Bakes Mobile Home Screenshot](screenshots/mobile-home.png)

### How to Capture Updated Screenshots
1. Open the deployed site or local server (`http://localhost:8000`) in Chrome or Edge.
2. Press `F12` (or `Ctrl+Shift+I` / `Cmd+Option+I`) to open DevTools.
3. For **Desktop (`desktop-home.png`)**: Set viewport width to `1440px` (or laptop `1280px`), open the Command Menu (`Ctrl+Shift+P` / `Cmd+Shift+P`), type **Capture full size screenshot**, and save into `screenshots/desktop-home.png`.
4. For **Mobile (`mobile-home.png`)**: Toggle the Device Toolbar (`Ctrl+Shift+M`), select **Responsive** with width `360` and height `800`, press `Ctrl+Shift+P`, select **Capture screenshot**, and save into `screenshots/mobile-home.png`.

---

## Lighthouse Performance Scores (Placeholder)

*(Run Chrome DevTools → Lighthouse on the live deployed URL and replace the placeholders below with the actual measured scores.)*

| Metric | Desktop | Mobile |
| :--- | :---: | :---: |
| Performance | `[TBD]` | `[TBD]` |
| Accessibility | `[TBD]` | `[TBD]` |
| Best Practices | `[TBD]` | `[TBD]` |
| SEO | `[TBD]` | `[TBD]` |

---

## Image Attribution

All food and kitchen photographs are downloaded locally in `assets/images/` from [Pexels](https://www.pexels.com/) (free to use under the Pexels License).

---

## Disclaimer

This website is created as a **Web Development Internship Task** for a fictional home bakery (**Kesar Bakes**). All testimonials are sample fictional reviews, contact details are clearly marked placeholders, and enquiry submissions are simulated on the client side only (no backend processing, order confirmation, or online payment).
