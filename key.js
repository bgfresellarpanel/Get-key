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

  // Generate credentials using the browser's cryptographically secure RNG.
  function randomText(length, chars) {
    const values = new Uint32Array(length);
    crypto.getRandomValues(values);

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars[values[i] % chars.length];
    }
    return result;
  }

  function generateUsername() {
    return "BGF" + randomText(8, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789");
  }

  function generatePassword() {
    return randomText(
      14,
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789/&$"
    );
  }

  async function createUserLikeAdminPanel() {
    try {
      if (!window.crypto || typeof crypto.getRandomValues !== "function") {
        throw new Error("Secure random generation is not supported in this browser.");
      }

      let username;
      let password;
      let userSaved = false;

      // Same database location and duplicate-check flow as admin.html.
      for (let attempt = 0; attempt < 10; attempt++) {
        username = generateUsername();
        password = generatePassword();

        const userRef = ref(db, `AllUserInformation/${username}`);

        // Same check used by Admin Panel before set().
        const existingUser = await get(userRef);

        if (existingUser.exists()) {
          continue;
        }

        // Match the Admin Panel's record fields and types.
        // 24 hours = 1 day in the Admin Panel's creditUsed calculation.
        await set(userRef, {
          username,
          password,
          status: "active",
          validity: "null",
          access: "1",
          device: "null",
          rgtime: "null",
          creditUsed: 1,
          createdBy: "Owner Bilal",
          createdByEmail: "null",
          contactLink: "https://t.me/BilalGamingff"
        });

        userSaved = true;
        break;
      }

      if (!userSaved) {
        throw new Error("Could not create a unique username. Please reload and try again.");
      }

      // Show credentials only after Firebase confirms the write.
      usernameValue.textContent = username;
      passwordValue.textContent = password;
      loadingState.hidden = true;
      credentialBox.hidden = false;
    } catch (error) {
      console.error("Firebase user creation failed:", error);

      loadingState.hidden = true;
      errorState.hidden = false;

      const permissionError =
        error?.code === "PERMISSION_DENIED" ||
        error?.code === "permission-denied";

      errorState.textContent = permissionError
        ? "Firebase permission denied. Check Realtime Database Rules for AllUserInformation."
        : "Account creation failed: " +
          (error?.message || "Check Firebase connection and Database Rules.");
    }
  }

  // Copy buttons.
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copy);
      const value = target ? target.textContent.trim() : "";

      if (!value || value === "Loading...") return;

      try {
        await navigator.clipboard.writeText(value);
        if (copyStatus) {
          copyStatus.textContent =
            button.dataset.copy === "usernameValue"
              ? "Username copied successfully."
              : "Password copied successfully.";
        }
      } catch (error) {
        if (copyStatus) {
          copyStatus.textContent = "Copy was blocked. Select and copy the text manually.";
        }
      }
    });
  });

  createUserLikeAdminPanel();
})();
