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


CORRECTIONS IN THIS BUILD
- Fixed the VPLINK token check: a configured token is no longer rejected by a hard-coded comparison.
- Corrected FINAL_DESTINATION_URL to this GitHub Pages site's key.html page, not the Telegram channel.
- Panel remains fixed to BILAL GAMING FF; the user does not need to select it.
- Added clearer handling for invalid/non-JSON VPLINK responses and invalid shortened URLs.

IMPORTANT
- Your VPLINK API token is present in config.js because it was present in the ZIP you supplied. On GitHub Pages, this token is public and can be copied by anyone. Regenerate/rotate it in VPLINK and understand that any replacement placed in public config.js will also be public.
- The browser fetch request will work only if VPLINK permits cross-origin browser requests (CORS). If VPLINK blocks CORS, GitHub Pages alone cannot fix it; a backend/proxy is required.
- VPLINK URL shortening does not generate a license token or device hash. key.html only displays token and dh if another trusted system supplies them in its URL. This static project does not generate or validate licenses.


BUTTON FIX
- The previous app.js contained an invalid JavaScript regular expression. That syntax error prevented the entire script from loading, so the click handler was never registered. It is replaced with safe URL parsing.
- Added checks for missing button/status elements, missing token, missing/invalid destination, HTTP errors, invalid JSON, API errors, and invalid shortened URLs.
- Visible status text is updated for each failure case.

TOKEN SECURITY
- The previously embedded VPLINK API token has been replaced with a placeholder in this ZIP. It was exposed in a public client-side file and should be rotated in the VPLINK account.
- Add the newly generated token to config.js before publishing. Any token placed in a public GitHub Pages JavaScript file is visible to visitors.

LIMIT
- The browser request still requires VPLINK to permit CORS. If VPLINK blocks browser-origin requests, a static GitHub Pages site cannot bypass that; a backend proxy is required.
- This project shortens the destination URL. It does not independently generate or verify license token/device hash values.

FIREBASE ACCOUNT GENERATION UPDATE
- firebase-config.js connects this page to Firebase project developer-70f89.
- When key.html opens, key.js generates a unique username and password.
- The account is saved under Realtime Database path: firebase/{username}.
- Saved fields: username, password, status, createdBy, creditUsed, access, device.
- Username and password are then displayed with separate COPY buttons.
- Firebase Realtime Database rules must permit this page to read/check and write under /firebase. Do not enable unrestricted public database access for production.
- This browser-side implementation is not a secure credential-issuing backend: the Firebase web config is public, and database rules must protect writes. For strong anti-abuse/security, credential creation should be moved to a trusted server/Cloud Function.
- If your Android login app expects additional required fields (for example rgtime or validity), those must match the exact format used by that app before relying on these generated accounts.


ADMIN PANEL METHOD MATCH
- key.js now uses the same Realtime Database path as admin.html:
  AllUserInformation/{username}
- It checks the generated username with get(userRef) before writing.
- It uses set(userRef, {...}) only when the username does not already exist.
- The record fields follow admin.html: username, password, status, validity,
  access, device, rgtime, creditUsed, createdBy, createdByEmail, contactLink.
- The gateway advertises 24 HOURS, so creditUsed is set to 1 day, matching
  admin.html's hours-to-days calculation (24 hours / 24 = 1).
- createdBy, createdByEmail and contactLink are website defaults because
  admin.html normally obtains those values from an authenticated Admin/Reseller
  session and BgfUpdateInformation/Reseller_Profiles/{email_with_dots_replaced}.
  The public gateway has no such signed-in Admin session.
- Credentials are displayed only after Firebase set() completes successfully.
- The page still requires Firebase Realtime Database Rules that permit the
  required read/check and write operations. Do not make the entire database
  publicly readable/writable for production use.


UPDATED ENTRY FLOW
- The old index.html gateway UI has been removed.
- Open start.html as the entry page.
- start.html silently loads config.js and app.js.
- app.js automatically requests a short URL from VPLINK and redirects to it.
- config.js currently points the final destination to key.html.
- GitHub Pages root URLs normally expect index.html. Since index.html is intentionally absent,
  configure the Android app/link to open /start.html explicitly.
- Browser CORS restrictions may prevent the VPLINK API request from succeeding.
- The VPLINK API token in config.js is visible to visitors; use a restricted/disposable token
  or a server-side proxy for production.
