// =========================================================
// CONFIG: Replace this URL with your Telegram channel link
// Example: "https://t.me/my_support_channel"
// =========================================================
const TELEGRAM_CHANNEL_URL = "https://t.me/+H06hSyW_nyE5ZmQ1";

document.addEventListener("DOMContentLoaded", () => {
  // Apply the configured Telegram channel URL to every link
  document.querySelectorAll("[data-telegram-link]").forEach((link) => {
    link.setAttribute("href", TELEGRAM_CHANNEL_URL);
  });

  // Optional: if opened with a hash like #deposit, scroll to that topic
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (hash) {
    const target = document.querySelector(`[data-topic="${hash}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
