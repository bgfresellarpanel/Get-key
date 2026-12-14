(() => {
  const config = window.APP_CONFIG || {};
  const button = document.getElementById("getKeyBtn");
  const status = document.getElementById("status");
  const telegram = document.getElementById("telegramLink");
  document.getElementById("year").textContent = new Date().getFullYear();
  if (telegram && config.TELEGRAM_CHANNEL_URL) telegram.href = config.TELEGRAM_CHANNEL_URL;

  button.addEventListener("click", async () => {
    const apiToken = (config.VPLINK_API_TOKEN || "").trim();
    if (!apiToken || apiToken === "dbd2445fae6fc4e0ea1c4c10d963a78eed06e03d") {
      status.textContent = "VPLINK API token is not configured.";
      return;
    }
    button.disabled = true;
    status.textContent = "Creating your access link...";
    try {
      const destination = config.FINAL_DESTINATION_URL;
      const apiUrl = "https://vplink.in/api?api=" + encodeURIComponent(apiToken) +
        "&url=" + encodeURIComponent(destination);
      const response = await fetch(apiUrl, { method: "GET" });
      if (!response.ok) throw new Error("VPLINK HTTP " + response.status);
      let result;
      try {
        result = await response.json();
      } catch (_) {
        throw new Error("VPLINK returned an invalid response. Check the API endpoint and response format.");
      }
      if (result.status === "error") throw new Error(result.message || "VPLINK API error");
      const shortUrl = result.shortenedUrl;
      if (!shortUrl || !/^https?:\\/\\//i.test(shortUrl)) {
        throw new Error("VPLINK did not return a valid shortened URL.");
      }
      window.location.href = shortUrl;
    } catch (error) {
      console.error(error);
      const isCors = error instanceof TypeError;
      status.textContent = isCors
        ? "The browser could not access VPLINK API (possibly CORS). A server-side proxy is required if VPLINK blocks browser requests."
        : (error.message || "Could not create the link. Please try again.");
    } finally {
      button.disabled = false;
    }
  });
})();