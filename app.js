"use strict";
const form = document.getElementById("proxyForm");
const address = document.getElementById("address");
const errorBox = document.getElementById("error");
const goButton = document.getElementById("goButton");
const statusText = document.getElementById("statusText");

function normalizeInput(value) {
  const input = value.trim();
  if (!input) throw new Error("Enter a website or search phrase first.");
  if (/^(javascript|data|file|chrome|about):/i.test(input)) {
    throw new Error("That address type is not supported.");
  }
  if (/\s/.test(input) || !input.includes(".")) {
    return `https://duckduckgo.com/?q=${encodeURIComponent(input)}`;
  }
  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(input) ? input : `https://${input}`;
  const url = new URL(candidate);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Only HTTP and HTTPS websites are supported.");
  return url.href;
}

async function launch(value) {
  errorBox.hidden = true;
  goButton.disabled = true;
  statusText.textContent = "STARTING PROXY";
  try {
    const target = normalizeInput(value);
    await registerSW();
    const destination = window.__uv$config.prefix + window.__uv$config.encodeUrl(target);
    statusText.textContent = "CONNECTING";
    window.location.assign(destination);
  } catch (error) {
    errorBox.textContent = error?.message || "Something went wrong while starting the proxy.";
    errorBox.hidden = false;
    statusText.textContent = "CHECK SETUP";
    goButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  launch(address.value);
});

document.querySelectorAll(".quick-link").forEach((button) => {
  button.addEventListener("click", () => launch(button.dataset.url));
});

if (location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname)) {
  statusText.textContent = "SECURE CONTEXT READY";
} else {
  statusText.textContent = "HTTPS REQUIRED";
}
