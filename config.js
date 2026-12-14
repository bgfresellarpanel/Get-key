/*
  PUBLIC FRONTEND CONFIGURATION
  Do not put a private API key in a public GitHub repository.
  VPLINK's sample API requires an API token. A token placed here is visible
  to every visitor. Use only a disposable/restricted token, or a backend
  proxy that keeps the secret private.
*/
window.APP_CONFIG = {
  // Paste a VPLINK API token only if you accept that it will be public.
  VPLINK_API_TOKEN: "dbd2445fae6fc4e0ea1c4c10d963a78eed06e03d",

  // Replace with your final license destination page on GitHub Pages.
  // Example: https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/key.html
  FINAL_DESTINATION_URL: new URL("https://t.me/BilalGamingff", window.location.href).href,

  TELEGRAM_CHANNEL_URL: "https://t.me/BilalGamingff"
};
