# MJ Traders website

## Project overview
- This is a static, multi-page website for MJ Traders, part of Bin Khalid Group of Companies in Jalal Pur Jattan, Pakistan.
- Use only HTML, CSS and vanilla JavaScript. Do not add a framework, build step, server requirement or payment/database integration.
- Main pages are `index.html`, `products.html`, `about.html` and `contact.html`. Shared presentation and behavior live in `style.css` and `script.js`.

## Implementation conventions
- Keep paths relative so the site works from the root of a GitHub Pages project site.
- Preserve semantic HTML, keyboard access, visible focus states, useful image alt text, responsive layouts and reduced-motion support.
- Product catalog data is maintained in `script.js`; cart state uses browser `localStorage`.
- Product prices and availability are illustrative and must be confirmed by MJ Traders. Do not imply online payment or confirmed inventory.
- The contact form uses native browser validation, then opens WhatsApp with the enquiry prefilled for the customer to review and send. It does not send messages automatically or require a backend/API integration.
- Keep the business WhatsApp number and email consistent throughout the pages and JavaScript.
- External product imagery should have a fallback; do not make the pages depend on external image availability.

## Verification
- Check all four pages by opening them in a browser, including mobile-width layouts.
- Verify catalog search, category filtering, sorting, quick view, cart quantity/removal, cart persistence and WhatsApp order link.
- Verify native contact-form validation and that submission opens WhatsApp with the form details prefilled.
- Keep JavaScript free of console errors and ensure all page links use the static relative page paths.
