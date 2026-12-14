import { db } from "./firebase-config.js";
import { ref, get, set } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

(() => {
  "use strict";

  const year = document.getElementById("year");
  const loadingState = document.getElementById("loadingState");
  const errorState = document.getElementById("errorState");
  const credentialBox = document.getElementById("credentialBox");
  const usernameValue = document.getElementById("usernameValue");
  const passwordValue = document.getElementById("passwordValue");
  const copyStatus = document.getElementById("copyStatus");

  if (year) year.textContent = new Date().getFullYear();

  function randomText(length, chars) {
    const values = new Uint32Array(length);
    crypto.getRandomValues(values);
    let output = "";
    for (let i = 0; i < length; i++) output += chars[values[i] % chars.length];
    return output;
  }

  function createUsername() {
    return "BGF" + randomText(8, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789");
  }

  function createPassword() {
    return randomText(14, "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$%");
  }

  async function generateAndSaveAccount() {
    try {
      if (!window.crypto || !crypto.getRandomValues) {
        throw new Error("Secure random generator is not supported by this browser.");
      }

      let username = "";
      let password = "";
      let saved = false;

      // Retry if a randomly generated username already exists.
      for (let attempt = 0; attempt < 8; attempt++) {
        username = createUsername();
        password = createPassword();
        const accountRef = ref(db, "firebase/" + username);
        const existing = await get(accountRef);
        if (!existing.exists()) {
          await set(accountRef, {
            username: username,
            password: password,
            status: "active",
            createdBy: "Owner Bellal",
            creditUsed: 0,
            access: "1",
            device: ""
          });
          saved = true;
          break;
        }
      }

      if (!saved) throw new Error("Could not create a unique username. Please reload the page.");

      usernameValue.textContent = username;
      passwordValue.textContent = password;
      loadingState.hidden = true;
      credentialBox.hidden = false;
    } catch (error) {
      console.error("Firebase account creation failed:", error);
      loadingState.hidden = true;
      errorState.hidden = false;
      errorState.textContent = "Account creation failed: " +
        (error && error.message ? error.message : "Firebase connection or database permission error.");
    }
  }

  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const element = document.getElementById(button.dataset.copy);
      const value = element ? element.textContent : "";
      if (!value || value === "Loading...") return;
      try {
        await navigator.clipboard.writeText(value);
        copyStatus.textContent = button.dataset.copy === "usernameValue"
          ? "Username copied successfully."
          : "Password copied successfully.";
      } catch (_) {
        copyStatus.textContent = "Copy was blocked. Select and copy the text manually.";
      }
    });
  });

  generateAndSaveAccount();
})();
