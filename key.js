(() => {
  document.getElementById("year").textContent = new Date().getFullYear();
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token") || "";
  const dh = params.get("dh") || "";
  document.getElementById("tokenValue").textContent = token || "Not provided";
  document.getElementById("dhValue").textContent = dh || "Not provided";
  if (!token && !dh) document.getElementById("missing").hidden = false;

  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const value = document.getElementById(button.dataset.copy).textContent;
      if (!value || value === "Not provided") return;
      try {
        await navigator.clipboard.writeText(value);
        document.getElementById("copyStatus").textContent = "Copied successfully.";
      } catch (_) {
        document.getElementById("copyStatus").textContent = "Copy was blocked by the browser. Select and copy the text manually.";
      }
    });
  });
})();