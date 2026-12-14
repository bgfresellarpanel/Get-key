NEON BILAL GAMING FF — GitHub Pages static website

FILES
- index.html: Get Key page
- key.html: Final page; reads token and dh from URL query parameters
- style.css: responsive design
- app.js: panel selection and VPLINK API request
- key.js: displays URL parameters and provides copy buttons
- config.js: public configuration placeholders

GITHUB PAGES SETUP
1. Create a new GitHub repository.
2. Upload all six files to the repository root (same folder).
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch "main" and folder "/ (root)", then Save.
6. Open the published GitHub Pages URL.

CONFIGURATION
Edit config.js:
- VPLINK_API_TOKEN: add your VPLINK API token.
- FINAL_DESTINATION_URL: change to the published key.html URL if needed.
- TELEGRAM_CHANNEL_URL: add your Telegram channel URL.

IMPORTANT SECURITY / FUNCTIONAL LIMITS
- GitHub Pages serves static files only; it does not run PHP.
- Any API token placed in config.js or JavaScript is public and can be read by visitors. Do not use a valuable/private token in a public repository. Prefer a server-side API proxy to protect it.
- The JavaScript calls https://vplink.in/api using fetch(). This works only if VPLINK allows browser-origin requests (CORS) and returns JSON to the browser. If the browser blocks it, the static-only GitHub Pages version cannot bypass that restriction; a backend proxy is required.
- key.html only displays token and dh supplied in its URL. It does not generate, validate, authenticate, or secure a license.
- A client-side page cannot securely generate or validate license keys or protect secret Firebase credentials.
- The VPLINK API sample provided uses a destination URL. This project sends the GitHub Pages key.html URL as that destination. If your actual token-generation flow creates token/dh elsewhere, that existing process must supply those query parameters.
- Replace the Telegram URL placeholder before publishing.


FINAL UPDATE
- Removed the visible panel dropdown and its label. BILAL GAMING FF is fixed as the selected panel.
- Removed the old token-comparison condition that incorrectly rejected the configured API token.
- The VPLINK API request still depends on VPLINK allowing browser CORS requests.
- VPLINK's URL-shortening API only shortens the destination URL. It does not create license token/device hash values.
- key.html/key.js display token and dh only if another system sends those parameters in the destination URL. This static site does not generate or validate them.
- The API token in config.js is exposed to every visitor because GitHub Pages is public static hosting.
