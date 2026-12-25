(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  // Links and phone from site-config.js; blank ones stay hidden
  document.querySelectorAll("[data-social]").forEach((a) => {
    const url = cfg[a.dataset.social];
    if (!url) return;
    a.href = url;
    a.hidden = false;
  });

  const sameAs = [cfg.linkedinUrl, cfg.githubUrl].filter(Boolean);
  if (sameAs.length) {
    const el = $("person-schema");
    el.textContent = JSON.stringify({ ...JSON.parse(el.textContent), sameAs });
  }
  $("print-links").textContent = [cfg.companyUrl, ...sameAs].filter(Boolean).join(" · ");

  if (cfg.showPhone && cfg.phone) {
    const a = $("phone-link");
    a.href = "tel:" + cfg.phone.replace(/[^+\d]/g, "");
    a.textContent = cfg.phone;
    a.hidden = false;
    $("print-phone").textContent = " · " + cfg.phone;
  }

  $("year").textContent = new Date().getFullYear();

  // Theme
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function setTheme(t) {
    root.dataset.theme = t;
    metaTheme.content = t === "light" ? "#ffffff" : "#15191f";
  }
  setTheme(root.dataset.theme);
  $("theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (_) {}
  });

  // Role details: everything is open without JS, only the current role with it.
  // A class rather than [hidden] so the print styles can force them all open.
  document.querySelectorAll(".role").forEach((role, i) => {
    const btn = role.querySelector(".role-toggle");
    const name = btn.getAttribute("aria-label").split(": ")[1];
    const set = (open) => {
      role.classList.toggle("is-closed", !open);
      btn.textContent = open ? "Hide details" : "Show details";
      btn.setAttribute("aria-label", btn.textContent + ": " + name);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.hidden = false;
    btn.addEventListener("click", () => set(role.classList.contains("is-closed")));
    set(i === 0);
  });

  document.querySelectorAll(".print-trigger").forEach((b) =>
    b.addEventListener("click", () => window.print())
  );

  const copyBtn = $("copy-email");
  let timer;
  copyBtn.addEventListener("click", async () => {
    let msg = "Copied";
    try {
      await navigator.clipboard.writeText(cfg.email);
    } catch (_) {
      msg = "Couldn't copy, select the address instead";
    }
    copyBtn.textContent = msg;
    clearTimeout(timer);
    timer = setTimeout(() => (copyBtn.textContent = "Copy email"), 2500);
  });
})();
