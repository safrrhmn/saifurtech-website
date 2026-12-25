(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  // -----------------------------------------------------------------------
  // 1. Apply site-config.js values (social links, optional phone, schema)
  // -----------------------------------------------------------------------
  function setSocialLink(id, url) {
    const el = document.getElementById(id);
    if (!el || !url) return;
    el.href = url;
    el.hidden = false;
  }

  setSocialLink("hero-linkedin", cfg.linkedinUrl);
  setSocialLink("hero-github", cfg.githubUrl);
  setSocialLink("contact-linkedin", cfg.linkedinUrl);
  setSocialLink("contact-github", cfg.githubUrl);

  const sameAs = [cfg.linkedinUrl, cfg.githubUrl].filter(Boolean);
  const schemaEl = document.getElementById("person-schema");
  if (schemaEl && sameAs.length) {
    try {
      const schema = JSON.parse(schemaEl.textContent);
      schema.sameAs = sameAs;
      schemaEl.textContent = JSON.stringify(schema);
    } catch (_) {}
  }

  if (cfg.showPhone && cfg.phone) {
    const tel = "tel:" + cfg.phone.replace(/[^+\d]/g, "");
    const cWrap = document.getElementById("contact-phone-wrap");
    const cLink = document.getElementById("contact-phone-link");
    if (cWrap && cLink) {
      cLink.textContent = cfg.phone;
      cLink.href = tel;
      cWrap.hidden = false;
    }
    const pWrap = document.getElementById("print-phone-wrap");
    const pPhone = document.getElementById("print-phone");
    if (pWrap && pPhone) {
      pPhone.textContent = cfg.phone;
      pWrap.hidden = false;
    }
  }

  const printLinksEl = document.getElementById("print-links");
  const printLinksList = [cfg.companyUrl, ...sameAs].filter(Boolean);
  if (printLinksEl && printLinksList.length) {
    printLinksEl.textContent = printLinksList.join(" · ");
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // -----------------------------------------------------------------------
  // 2. Theme Toggle (persisted in localStorage)
  // -----------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (_) {}
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", next === "dark" ? "#03060c" : "#f8fafc");
      }
    });
  }

  // -----------------------------------------------------------------------
  // 3. Mobile Drawer
  // -----------------------------------------------------------------------
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    const header = menuBtn.closest(".site-header");
    const setMenu = (open) => {
      drawer.hidden = !open;
      header.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    const closeMenu = () => setMenu(false);
    menuBtn.addEventListener("click", () => setMenu(drawer.hidden));
    document.addEventListener("click", (e) => {
      if (!drawer.hidden && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", closeMenu);
    drawer.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", closeMenu);
    });
  }

  // -----------------------------------------------------------------------
  // 4. Print / Save PDF Resume triggers
  // -----------------------------------------------------------------------
  document.querySelectorAll(".print-trigger").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  // -----------------------------------------------------------------------
  // 5. Copy Email + Toast
  // -----------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || cfg.email || "";
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied " + email + " to clipboard");
      } catch (_) {
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        showToast("Copied " + email + " to clipboard");
      }
    });
  });

  // -----------------------------------------------------------------------
  // 6. Hero Terminal Tabs
  // -----------------------------------------------------------------------
  const termTabs = document.querySelectorAll(".terminal-tab");
  termTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("aria-controls");
      termTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".code-panel").forEach((panel) => {
        panel.hidden = panel.id !== targetId;
        panel.classList.toggle("is-active", panel.id === targetId);
      });
    });
  });

  // -----------------------------------------------------------------------
  // 7. Interactive Architecture Inspector
  // -----------------------------------------------------------------------
  const archData = {
    ingress: {
      tag: "INGRESS",
      title: "REST & SOAP Clients",
      desc: "High-concurrency inbound and outbound RESTful and SOAP payloads require strict contract compatibility, thorough impact analysis, and resilient request handling across internal and external consumers.",
      items: [
        "Spring Web Services, Spring MVC & Spring Security",
        "Impact analysis across internal & external interfaces",
        "Backward-compatible change request delivery",
        "API regression verification with Rest Assured & Postman",
      ],
    },
    compute: {
      tag: "COMPUTE · AWS EKS",
      title: "18 Spring Boot Services on Kubernetes",
      desc: "Led architecture, runbooks, containerization, and production cutover from legacy systems to Spring Boot microservices on Kubernetes and AWS—balancing steady latency with cost efficiency.",
      items: [
        "Helm charts, ConfigMaps/Secrets, CronJobs & NFS volumes",
        "HPA autoscaling & pod CPU/memory right-sizing",
        "Thread pool sizing to avoid contention and idle waste",
        "AWS EC2, EKS, IAM & cost optimization practices",
      ],
    },
    messaging: {
      tag: "MESSAGING",
      title: "Event & Queue Backbone",
      desc: "Reliable, asynchronous processing of millions of messages a day across enterprise queues and streaming topics—tuned for throughput, backpressure, and resilient recovery.",
      items: [
        "IBM MQ, ActiveMQ & Apache Kafka producers/consumers",
        "Connection, listener & concurrency pool tuning",
        "Fault-tolerant retries and high-volume message flows",
        "End-to-end transaction tracing across async boundaries",
      ],
    },
    data: {
      tag: "DATA LAYER",
      title: "Persistent Storage & Migration",
      desc: "Migrated high-traffic workloads from Oracle to PostgreSQL on AWS RDS with minimal downtime, decoupling the database layer and tuning connection pools for peak traffic.",
      items: [
        "PostgreSQL (AWS RDS), Oracle & MongoDB",
        "MyBatis, Hibernate & Spring Data JPA",
        "Minimal-downtime database migration execution",
        "DB connection pool tuning & Amazon S3 integration",
      ],
    },
    observability: {
      tag: "OBSERVABILITY",
      title: "Monitoring & Incident Response",
      desc: "Actionable telemetry and rapid root-cause analysis on EOC calls keep high-volume production services stable through deployments, patches, and traffic spikes.",
      items: [
        "Splunk, Kibana, Dynatrace, Grafana & CloudWatch",
        "Production incident triage & root-cause remediation",
        "Pre- and post-deployment verification & patching checks",
        "Log enrichment and latency/throughput dashboards",
      ],
    },
    cicd: {
      tag: "CI/CD & QUALITY",
      title: "Automated Delivery & Testing",
      desc: "Every release is backed by automated builds, regression suites, load testing, vulnerability remediation, and formal sign-off before reaching production.",
      items: [
        "Harness, Jenkins, Argo CD, Maven & Gradle pipelines",
        "JUnit, Mockito, PowerMock, MockMvc & Cucumber/Gherkin",
        "Selenium Grid (45+ VMs, 4,000+ parallel scenarios)",
        "JMeter & SmartBear LoadUI performance validation",
      ],
    },
  };

  const inspTag = document.getElementById("insp-tag");
  const inspTitle = document.getElementById("insp-title");
  const inspDesc = document.getElementById("insp-desc");
  const inspList = document.getElementById("insp-list");
  const archNodes = document.querySelectorAll(".arch-node");

  const inspector = document.getElementById("arch-inspector");
  const archLayout = document.querySelector(".arch-layout");
  const stacked = window.matchMedia("(max-width: 1024px)");

  function selectNode(node) {
    archNodes.forEach((n) => {
      n.classList.toggle("is-selected", n === node);
      if (stacked.matches) n.setAttribute("aria-expanded", String(n === node));
      else n.removeAttribute("aria-expanded");
    });
    const data = node && archData[node.getAttribute("data-node")];
    if (!data) return;
    if (inspTag) inspTag.textContent = data.tag;
    if (inspTitle) inspTitle.textContent = data.title;
    if (inspDesc) inspDesc.textContent = data.desc;
    if (inspList) {
      inspList.innerHTML = "";
      data.items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        inspList.appendChild(li);
      });
    }
  }

  // One-column layouts: the panel opens under the tapped layer instead of
  // updating somewhere below the fold.
  function placeInspector() {
    if (!inspector || !archLayout) return;
    if (inspector.classList.contains("is-inline") === stacked.matches) return;
    inspector.classList.toggle("is-inline", stacked.matches);
    inspector.hidden = stacked.matches;
    if (stacked.matches) {
      selectNode(null);
    } else {
      archLayout.appendChild(inspector);
      selectNode(archNodes[0]);
    }
  }

  archNodes.forEach((node) => {
    node.addEventListener("click", () => {
      if (!stacked.matches || !inspector) return selectNode(node);
      const top = node.getBoundingClientRect().top;
      const closing = node.classList.contains("is-selected");
      selectNode(closing ? null : node);
      inspector.hidden = closing;
      if (!closing) node.after(inspector);
      // closing a panel above would otherwise yank the tapped layer off screen
      window.scrollBy({
        top: node.getBoundingClientRect().top - top,
        behavior: "instant",
      });
    });
  });

  if (stacked.matches) placeInspector();
  stacked.addEventListener("change", placeInspector);

  // -----------------------------------------------------------------------
  // 8. Experience Accordion + Expand/Collapse All
  // -----------------------------------------------------------------------
  const timelineItems = document.querySelectorAll(".timeline-item");
  const toggleAllBtn = document.getElementById("toggle-all-roles");

  function syncToggleAllLabel() {
    if (!toggleAllBtn) return;
    const anyClosed = Array.from(timelineItems).some(
      (item) => !item.classList.contains("is-open")
    );
    toggleAllBtn.textContent = anyClosed ? "Expand all" : "Collapse all";
    toggleAllBtn.setAttribute("aria-pressed", String(!anyClosed));
  }

  timelineItems.forEach((item) => {
    const header = item.querySelector(".timeline-header");
    if (!header) return;
    header.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      header.setAttribute("aria-expanded", String(open));
      syncToggleAllLabel();
    });
  });

  // Five open roles is ~7 screens on a phone, so start with just the current one
  if (window.matchMedia("(max-width: 780px)").matches) {
    timelineItems.forEach((item, i) => {
      item.classList.toggle("is-open", i === 0);
      item
        .querySelector(".timeline-header")
        ?.setAttribute("aria-expanded", String(i === 0));
    });
    syncToggleAllLabel();
  }

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const shouldOpen = Array.from(timelineItems).some(
        (item) => !item.classList.contains("is-open")
      );
      timelineItems.forEach((item) => {
        item.classList.toggle("is-open", shouldOpen);
        const header = item.querySelector(".timeline-header");
        if (header) header.setAttribute("aria-expanded", String(shouldOpen));
      });
      syncToggleAllLabel();
    });
  }

  // -----------------------------------------------------------------------
  // 9. Skills Filter + Live Search
  // -----------------------------------------------------------------------
  const filterPills = document.querySelectorAll(".filter-pills .pill");
  const skillGroups = document.querySelectorAll(".skill-group");
  const skillSearch = document.getElementById("skill-search");
  const skillsEmpty = document.getElementById("skills-empty");
  let activeCategory = "all";

  function applySkillFilters() {
    const query = (skillSearch ? skillSearch.value : "").trim().toLowerCase();
    let visibleCount = 0;

    skillGroups.forEach((group) => {
      const category = group.getAttribute("data-category");
      const categoryMatch =
        activeCategory === "all" || category === activeCategory;
      const chips = group.querySelectorAll(".skill-chips span");
      const groupTitle = (
        group.querySelector("h3")?.textContent || ""
      ).toLowerCase();

      let chipMatch = false;
      chips.forEach((chip) => {
        const text = chip.textContent.toLowerCase();
        const isHit = Boolean(query) && text.includes(query);
        chip.classList.toggle("is-match", isHit);
        if (!query || text.includes(query) || groupTitle.includes(query)) {
          chipMatch = true;
        }
      });

      const show = categoryMatch && chipMatch;
      group.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (skillsEmpty) {
      skillsEmpty.hidden = visibleCount > 0;
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.getAttribute("data-filter") || "all";
      filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      const strip = pill.parentElement;
      strip.scrollTo({
        left: pill.offsetLeft - strip.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2,
        behavior: "smooth",
      });
      applySkillFilters();
    });
  });

  if (skillSearch) {
    skillSearch.addEventListener("input", applySkillFilters);
  }

  // -----------------------------------------------------------------------
  // 10. Scroll Reveal & Active Nav Spy
  // -----------------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  const navLinks = document.querySelectorAll("#primary-nav a");
  const spyLinks = document.querySelectorAll("#primary-nav a, .mobile-nav a");
  const observedSections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            spyLinks.forEach((link) => {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === id
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    observedSections.forEach((sec) => spyObs.observe(sec));
  }
})();
