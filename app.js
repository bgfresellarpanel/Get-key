(() => {
  "use strict";

  const config = window.APP_CONFIG || {};

  async function createAndOpenLink() {
    const apiToken = String(config.VPLINK_API_TOKEN || "").trim();

    if (!apiToken || apiToken === "PASTE_VPLINK_API_TOKEN_HERE") {
      document.title = "API token missing";
      console.error("VPLINK API token is missing. Add an active token in config.js.");
      return;
    }

    const destination = String(config.FINAL_DESTINATION_URL || "").trim();
    if (!destination) {
      document.title = "Destination missing";
      console.error("Final destination URL is missing in config.js.");
      return;
    }

    try {
      const parsedDestination = new URL(destination);
      if (parsedDestination.protocol !== "https:" && parsedDestination.protocol !== "http:") {
        throw new Error("Unsupported destination URL protocol.");
      }
    } catch (_) {
      document.title = "Invalid destination";
      console.error("Final destination URL in config.js is invalid.");
      return;
    }

    document.title = "Creating secure link...";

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
      const parsedShortUrl = new URL(shortUrl);

      if (parsedShortUrl.protocol !== "https:" && parsedShortUrl.protocol !== "http:") {
        throw new Error("VPLINK returned an unsupported URL.");
      }

      // Navigate directly to the API-generated short URL.
      window.location.replace(parsedShortUrl.href);
    } catch (error) {
      console.error("VPLINK request failed:", error);
      document.title = "Could not open secure link";
      document.body.textContent =
        error instanceof TypeError
          ? "Link generation failed. Check internet access and whether VPLINK allows browser API requests (CORS)."
          : (error && error.message ? error.message : "Could not create the link. Please try again.");
    }
  }

  createAndOpenLink();
})();
