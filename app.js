(() => {
  "use strict";

  const config = window.APP_CONFIG || {};
  const button = document.getElementById("getKeyBtn");
  const status = document.getElementById("status");
  const telegram = document.getElementById("telegramLink");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();
  if (telegram && config.TELEGRAM_CHANNEL_URL) {
    telegram.href = config.TELEGRAM_CHANNEL_URL;
  }

  if (!button || !status) {
    console.error("Get Key button or status element was not found in index.html.");
    return;
  }

  button.addEventListener("click", async () => {
    const apiToken = String(config.VPLINK_API_TOKEN || "").trim();

    if (!apiToken || apiToken === "PASTE_VPLINK_API_TOKEN_HERE") {
      status.textContent = "VPLINK API token is missing. Add your active token in config.js.";
      return;
    }

    const destination = String(config.FINAL_DESTINATION_URL || "").trim();
    if (!destination) {
      status.textContent = "Final destination URL is missing in config.js.";
      return;
    }

    try {
      new URL(destination);
    } catch (_) {
      status.textContent = "Final destination URL in config.js is invalid.";
      return;
    }

    button.disabled = true;
    status.textContent = "Connecting to VPLINK. Please wait...";

    try {
      const apiUrl = "https://vplink.in/api?api=" +
        encodeURIComponent(apiToken) +
        "&url=" + encodeURIComponent(destination);

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Accept": "application/json" },
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("VPLINK returned HTTP " + response.status + ".");
      }

      const result = await response.json();

      if (!result || result.status === "error") {
        throw new Error((result && result.message) || "VPLINK API returned an error.");
      }

      const shortUrl = String(result.shortenedUrl || "").trim();
      let parsedShortUrl;
      try {
        parsedShortUrl = new URL(shortUrl);
      } catch (_) {
        throw new Error("VPLINK did not return a valid shortened URL.");
      }

      if (parsedShortUrl.protocol !== "https:" && parsedShortUrl.protocol !== "http:") {
        throw new Error("VPLINK returned an unsupported URL.");
      }

      status.textContent = "Short link created. Redirecting...";
      window.location.assign(parsedShortUrl.href);
    } catch (error) {
      console.error("VPLINK request failed:", error);
      if (error instanceof TypeError) {
        status.textContent = "VPLINK request blocked or network error. If CORS is blocked by VPLINK, GitHub Pages cannot call this API directly.";
      } else {
        status.textContent = error && error.message
          ? error.message
          : "Could not create the link. Please try again.";
      }
      button.disabled = false;
    }
  });
})();