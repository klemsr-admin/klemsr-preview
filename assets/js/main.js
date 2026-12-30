(function () {
  "use strict";

  if (window.location.hash === "#team") {
    var mainScript = document.querySelector('script[src$="assets/js/main.js"]');
    if (mainScript) {
      window.location.replace(mainScript.getAttribute("src").replace(/assets\/js\/main\.js$/, "#about"));
    }
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var header = document.querySelector("#header");
  var mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

  function prefersReducedMotion() {
    return reduceMotion.matches;
  }

  function toggleScrolled() {
    if (!header) return;
    document.body.classList.toggle("scrolled", window.scrollY > 12);
  }

  function setMobileNav(open) {
    document.body.classList.toggle("mobile-nav-active", open);
    if (!mobileNavToggleBtn) return;
    mobileNavToggleBtn.classList.toggle("bi-list", !open);
    mobileNavToggleBtn.classList.toggle("bi-x", open);
    mobileNavToggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNavToggleBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function closeMobileNav() {
    if (document.body.classList.contains("mobile-nav-active")) {
      setMobileNav(false);
    }
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.setAttribute("role", "button");
    mobileNavToggleBtn.setAttribute("tabindex", "0");
    mobileNavToggleBtn.setAttribute("aria-expanded", "false");
    mobileNavToggleBtn.setAttribute("aria-label", "Open menu");
    mobileNavToggleBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      setMobileNav(!document.body.classList.contains("mobile-nav-active"));
    });
    mobileNavToggleBtn.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setMobileNav(!document.body.classList.contains("mobile-nav-active"));
      }
    });
  }

  document.querySelectorAll("#navmenu a").forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", function (event) {
    if (!document.body.classList.contains("mobile-nav-active")) return;
    if (mobileNavToggleBtn && mobileNavToggleBtn.contains(event.target)) return;
    var menu = document.querySelector("#navmenu ul");
    if (menu && menu.contains(event.target)) return;
    closeMobileNav();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMobileNav();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1200) closeMobileNav();
  });

  function hidePreloader() {
    var node = document.querySelector("#preloader");
    if (node) node.remove();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hidePreloader);
  } else {
    hidePreloader();
  }
  window.addEventListener("load", hidePreloader);
  window.setTimeout(hidePreloader, 1200);

  var scrollTop = document.querySelector(".scroll-top");
  function toggleScrollTop() {
    if (!scrollTop) return;
    scrollTop.classList.toggle("active", window.scrollY > 120);
  }
  if (scrollTop) {
    if (!scrollTop.getAttribute("aria-label")) {
      scrollTop.setAttribute("aria-label", "Back to top");
    }
    scrollTop.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  }

  function revealNow(node) {
    node.classList.add("is-revealed");
  }

  function initReveals() {
    var nodes = document.querySelectorAll("[data-aos], .reveal");
    if (!nodes.length) return;

    document.documentElement.classList.add("js-reveals");

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach(revealNow);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          revealNow(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  var navLinks = document.querySelectorAll(".navmenu a");
  function navmenuScrollspy() {
    navLinks.forEach(function (link) {
      if (!link.hash) return;
      var section = document.querySelector(link.hash);
      if (!section) return;
      var position = window.scrollY + 160;
      var inView =
        position >= section.offsetTop &&
        position <= section.offsetTop + section.offsetHeight;
      link.classList.toggle("active", inView);
    });
  }

  window.addEventListener(
    "load",
    function () {
      if (!window.location.hash) return;
      var section = document.querySelector(window.location.hash);
      if (!section) return;
      var scrollMarginTop = parseInt(getComputedStyle(section).scrollMarginTop, 10) || 0;
      window.scrollTo({
        top: section.offsetTop - scrollMarginTop,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    { once: true }
  );

  var HERO_TECH_WORDS = [
    "AI",
    "Machine Learning",
    "Cloud-Native",
    "DevOps",
    "Cloud Platforms",
    "Microservices",
    "Digital Transformation",
    "API-First",
    "Edge Computing",
    "IoT",
    "Cybersecurity",
    "Automation",
    "CI/CD",
    "Serverless",
    "Containers",
    "Open Source",
    "Agile",
    "Data Engineering",
    "MLOps",
    "Web3",
    "Blockchain",
    "API",
    "SaaS",
    "Platform Engineering",
    "Generative AI",
    "LLM",
    "Cloud",
    "Hybrid Cloud",
    "Zero Trust",
    "FinOps",
    "Observability",
  ];

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initHeroTechWords() {
    var container = document.getElementById("heroTechWords");
    if (!container) return;
    var count = window.innerWidth < 768 ? 6 : 10;
    for (var i = 0; i < count; i++) {
      var span = document.createElement("span");
      span.className = "hero-tech-word";
      span.setAttribute("aria-hidden", "true");
      span.textContent = HERO_TECH_WORDS[i % HERO_TECH_WORDS.length];
      container.appendChild(span);
    }
    if (prefersReducedMotion()) return;
    window.setInterval(function () {
      var shuffled = shuffle(HERO_TECH_WORDS);
      container.querySelectorAll(".hero-tech-word").forEach(function (el, index) {
        el.textContent = shuffled[index % shuffled.length];
      });
    }, 4200);
  }

  var WORKFLOW = [
    {
      label: "Listen",
      work: "We capture the business problem, users, and success conditions.",
      ai: "AI structures the brief from your notes, calls, and constraints.",
      artifact: "Written brief",
      benefit: "A clear brief before any build starts.",
    },
    {
      label: "Specify",
      work: "We turn the brief into scope, architecture, and delivery risks.",
      ai: "AI drafts options, edge cases, and a first architecture for engineers to judge.",
      artifact: "Delivery plan",
      benefit: "You see the plan, the risks, and the handover path before build.",
    },
    {
      label: "Build",
      work: "Engineers build on open-source stacks, with AI assisting the implementation.",
      ai: "AI helps write, review, and document the system while engineers stay accountable.",
      artifact: "Working software",
      benefit: "You get working software, and the code stays yours.",
    },
    {
      label: "Prove",
      work: "QA automation checks regression, APIs, and release quality.",
      ai: "AI helps generate cases, traces, and evaluation notes for the release.",
      artifact: "Quality evidence",
      benefit: "You see what passed, not a demo that hides defects.",
    },
    {
      label: "Run",
      work: "Cloud, CI/CD, and observability make the system operable.",
      ai: "AI helps watch releases, failures, and the signals that matter in production.",
      artifact: "Operable system",
      benefit: "The software is ready to run, not only to present.",
    },
    {
      label: "Handover",
      work: "We transfer source, documentation, and access.",
      ai: "AI helps assemble the handover pack so nothing important is left in someone’s head.",
      artifact: "Source, docs, access",
      benefit: "No vendor lock-in. You can run and extend the system.",
    },
  ];

  function fillWorkflowRail(rail, tagName) {
    if (!rail || rail.childElementCount) return;
    WORKFLOW.forEach(function (stage, index) {
      var item = document.createElement(tagName);
      var number = document.createElement("b");
      var label = document.createElement("span");
      if (tagName === "button") {
        item.type = "button";
        item.setAttribute("role", "tab");
      }
      item.dataset.step = String(index);
      number.textContent = String(index + 1).padStart(2, "0");
      label.textContent = stage.label;
      item.appendChild(number);
      item.appendChild(label);
      rail.appendChild(item);
    });
  }

  function fillPacket(index) {
    document.querySelectorAll("#heroPacketFill li").forEach(function (item) {
      item.classList.toggle("is-filled", Number(item.dataset.step) <= index);
    });
  }

  function setWorkflowStage(index, nodes) {
    var stage = WORKFLOW[index];
    if (!stage) return;
    Object.keys(nodes).forEach(function (key) {
      if (nodes[key]) nodes[key].textContent = stage[key] || nodes[key].textContent;
    });
  }

  var TECH_STAGES = [
    {
      kicker: "Discovery",
      label: "Listen",
      work: "Capture users, constraints, integrations, and success conditions.",
      ai: "AI drafts a structured brief from the conversation and existing notes.",
      engineer: "Engineers confirm users, constraints, integrations, and risks.",
      benefit: "A reviewed brief before architecture and build begin.",
      security: "We record who uses the system, what data is sensitive, and which access or compliance constraints the business already has.",
      points: ["Stakeholder and system inventory", "Non-functional needs: security, scale, compliance", "Risks that will shape architecture"],
    },
    {
      kicker: "Architecture",
      label: "Specify",
      work: "Turn the brief into scope, architecture, interfaces, and delivery risks.",
      ai: "AI proposes interface options, edge cases, and missing decisions.",
      engineer: "Engineers choose the architecture, stack, and handover path.",
      benefit: "A clear technical plan with reasons for each choice.",
      security: "The plan names roles, data boundaries, and where secrets and credentials will live before build starts.",
      points: ["Domain model and integration boundaries", "Access roles, data boundaries, and secret handling", "Handover path defined before build starts"],
    },
    {
      kicker: "Implementation",
      label: "Build",
      work: "Engineers implement on open-source stacks, with AI assisting drafts and review.",
      ai: "AI drafts code, tests, and documentation for engineer review.",
      engineer: "Engineers edit, review, and remain accountable for what ships.",
      benefit: "Working software with review notes, not unsupervised output.",
      security: "Secrets stay out of source code. Access follows the agreed roles. AI-drafted code is reviewed before it ships.",
      points: ["Application, API, and data layers", "Secrets kept out of the repository", "Engineers remain accountable for what ships"],
    },
    {
      kicker: "Quality",
      label: "Prove",
      work: "Automated checks cover regression, APIs, and release quality.",
      ai: "AI helps prepare test cases and summarise what the checks found.",
      engineer: "Engineers judge failures, coverage, and release readiness.",
      benefit: "Evidence of what passed before the business depends on it.",
      security: "Release checks include access rules and the cases that would expose data or break a permission.",
      points: ["Unit, API, and end-to-end coverage", "Access and permission checks before release", "Release evidence, not a hidden demo"],
    },
    {
      kicker: "Operations",
      label: "Run",
      work: "Cloud, CI/CD, and observability make the system operable.",
      ai: "AI helps draft runbooks and highlight release or health signals.",
      engineer: "Engineers own environments, pipelines, and production decisions.",
      benefit: "A system that can be released, watched, and improved.",
      security: "Environments, pipelines, and production access stay controlled. Health signals and backups are part of keeping the system safe to operate.",
      points: ["Cloud environments chosen for the business", "Controlled production access and backups", "Signals for release health and production issues"],
    },
    {
      kicker: "Ownership",
      label: "Handover",
      work: "Transfer source, documentation, and access.",
      ai: "AI helps assemble handover notes from the repository and runbooks.",
      engineer: "Engineers confirm the source, access, and operating instructions.",
      benefit: "You keep the repository, documentation, and credentials.",
      security: "Credentials, access, and security notes move with the repository and runbooks, so the business can operate what it owns.",
      points: ["Repository and build instructions", "Runbooks and architecture notes", "Credentials, access, and security notes transferred with the system"],
    },
  ];

  var TECH_ARCH = [
    "Channels are receiving the business request",
    "Application layers are shaping the product",
    "Services and data are holding the business rules",
    "Cloud operations are preparing a reliable release",
  ];

  function initCompanyJourney() {
    var list = document.getElementById("companyJourney");
    if (!list) return;
    var items = list.querySelectorAll("li");
    var current = 0;
    var timer = 0;

    function render(index) {
      current = index;
      items.forEach(function (item, itemIndex) {
        item.classList.toggle("is-active", itemIndex === index);
      });
    }

    function start() {
      if (prefersReducedMotion()) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        render((current + 1) % items.length);
      }, 2800);
    }

    items.forEach(function (item, index) {
      item.addEventListener("mouseenter", function () {
        render(index);
      });
      item.addEventListener("click", function () {
        render(index);
        start();
      });
    });

    render(0);
    start();
  }

  function initTechArchitecture() {
    var root = document.getElementById("techArchitecture");
    if (!root) return;
    var layers = root.querySelectorAll(".tech-arch-layer");
    var rails = root.querySelectorAll(".tech-arch-rails > div");
    var packet = document.getElementById("techArchPacket");
    var status = document.getElementById("techArchStatus");
    var current = 0;
    var timer = 0;

    function render(index) {
      current = index;
      layers.forEach(function (layer, layerIndex) {
        layer.classList.toggle("is-active", layerIndex === index);
      });
      rails.forEach(function (rail, railIndex) {
        rail.classList.toggle("is-active", railIndex === index % rails.length);
      });
      if (packet) packet.style.top = 8 + index * 28 + "%";
      if (status) status.textContent = TECH_ARCH[index];
    }

    function start() {
      if (prefersReducedMotion()) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        render((current + 1) % layers.length);
      }, 1800);
    }

    layers.forEach(function (layer, index) {
      layer.addEventListener("click", function () {
        render(index);
        start();
      });
    });

    render(0);
    start();
  }

  function initTechPipeline() {
    var tabs = document.getElementById("techPipelineTabs");
    if (!tabs) return;
    if (!tabs.querySelector("button")) {
      TECH_STAGES.forEach(function (stage, index) {
        var button = document.createElement("button");
        button.type = "button";
        button.setAttribute("role", "tab");
        button.textContent = stage.label;
        button.dataset.step = String(index);
        tabs.appendChild(button);
      });
    }
    var buttons = tabs.querySelectorAll("button");
    var packet = document.getElementById("techCircuitPacket");
    var glow = document.getElementById("techCircuitGlow");
    var kicker = document.getElementById("techStageKicker");
    var title = document.getElementById("techStageTitle");
    var work = document.getElementById("techStageWork");
    var ai = document.getElementById("techStageAi");
    var engineer = document.getElementById("techStageEngineer");
    var benefit = document.getElementById("techStageBenefit");
    var security = document.getElementById("techStageSecurity");
    var points = [
      document.getElementById("techStagePoint1"),
      document.getElementById("techStagePoint2"),
      document.getElementById("techStagePoint3"),
    ];
    var current = 0;
    var timer = 0;

    function render(index) {
      var stage = TECH_STAGES[index];
      current = index;
      buttons.forEach(function (button, buttonIndex) {
        var active = buttonIndex === index;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
      });
      var progress = TECH_STAGES.length > 1 ? (index / (TECH_STAGES.length - 1)) * 100 : 0;
      if (packet) packet.style.left = progress + "%";
      if (glow) {
        glow.style.left = "0";
        glow.style.width = progress + "%";
      }
      if (kicker) kicker.textContent = stage.kicker;
      if (title) title.textContent = stage.label;
      if (work) work.textContent = stage.work;
      if (ai) ai.textContent = stage.ai;
      if (engineer) engineer.textContent = stage.engineer;
      if (benefit) benefit.textContent = stage.benefit;
      if (security) security.textContent = stage.security;
      points.forEach(function (node, pointIndex) {
        if (node) node.textContent = stage.points[pointIndex];
      });
    }

    function start() {
      if (prefersReducedMotion()) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        render((current + 1) % TECH_STAGES.length);
      }, 3400);
    }

    buttons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        render(index);
        start();
      });
    });

    render(0);
    start();
  }

  function initHeroWorkflow() {
    var rail = document.getElementById("heroWorkflowRail");
    if (!rail) return;
    fillWorkflowRail(rail, "button");
    var items = rail.querySelectorAll("button");
    var nodes = {
      work: document.getElementById("heroStageWork"),
      artifact: document.getElementById("heroStageArtifact"),
      benefit: document.getElementById("heroStageBenefit"),
    };
    var title = document.getElementById("heroStageTitle");
    var count = document.getElementById("heroStageCount");
    var current = 0;
    var timer = 0;

    function render(index) {
      current = index;
      items.forEach(function (item, itemIndex) {
        item.classList.toggle("is-active", itemIndex === index);
      });
      if (title) title.textContent = WORKFLOW[index].label;
      if (count) count.textContent = String(index + 1).padStart(2, "0") + " / 06";
      setWorkflowStage(index, nodes);
      fillPacket(index);
    }

    function start() {
      if (prefersReducedMotion()) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        render((current + 1) % WORKFLOW.length);
      }, 2800);
    }

    items.forEach(function (item, index) {
      item.addEventListener("click", function () {
        render(index);
        start();
      });
    });

    render(0);
    start();
  }

  function initWorkflowBoard() {
    var tabs = document.getElementById("workflowTabs");
    if (!tabs) return;
    fillWorkflowRail(tabs, "button");
    var buttons = tabs.querySelectorAll("button");
    var nodes = {
      work: document.getElementById("workflowWork"),
      ai: document.getElementById("workflowAi"),
      artifact: document.getElementById("workflowArtifact"),
      benefit: document.getElementById("workflowBenefit"),
    };
    var title = document.getElementById("workflowTitle");
    var pulse = document.getElementById("workflowPulse");

    function render(index) {
      buttons.forEach(function (button, buttonIndex) {
        var active = buttonIndex === index;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (title) title.textContent = WORKFLOW[index].label;
      if (pulse) pulse.style.left = index * 16.6 + "%";
      setWorkflowStage(index, nodes);
    }

    buttons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        render(index);
      });
    });

    render(0);
  }

  function initDeliverySpine() {
    var spine = document.getElementById("deliverySpine");
    if (!spine) return;
    var marks = spine.querySelectorAll("[data-stage]");
    var stations = [
      { id: "hero", stage: 0 },
      { id: "workflow", stage: 1 },
      { id: "products", stage: 2 },
      { id: "services", stage: 2 },
      { id: "portfolio", stage: 3 },
      { id: "team", stage: 4 },
      { id: "about", stage: 4 },
      { id: "contact", stage: 5 },
    ];

    function setStage(stage) {
      marks.forEach(function (mark) {
        mark.classList.toggle("is-active", Number(mark.dataset.stage) <= stage);
      });
    }

    if (!("IntersectionObserver" in window)) {
      setStage(0);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var match = stations.find(function (station) {
            return station.id === entry.target.id;
          });
          if (match) setStage(match.stage);
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    stations.forEach(function (station) {
      var node = document.getElementById(station.id);
      if (node) observer.observe(node);
    });
    setStage(0);
  }

  function initContactFormExpand() {
    var contactSection = document.getElementById("contact");
    if (!contactSection) return;
    function expandForm() {
      contactSection.classList.add("contact-form-expanded");
    }
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      expandForm();
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) expandForm();
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );
    observer.observe(contactSection);
  }

  function initInsightsSlider() {
    var track = document.getElementById("insightsSliderTrack");
    var slider = document.getElementById("insightsSlider");
    if (!track || !slider) return;
    if (prefersReducedMotion()) return;

    var position = 0;
    var segmentWidth = 0;
    var paused = false;
    var speed = 0.6;

    function measure() {
      segmentWidth = track.scrollWidth / 2;
    }

    function tick() {
      if (!paused && segmentWidth > 0) {
        position += speed;
        if (position >= segmentWidth) position = 0;
        track.style.transform = "translateX(-" + position + "px)";
      }
      requestAnimationFrame(tick);
    }

    slider.addEventListener("mouseenter", function () {
      paused = true;
    });
    slider.addEventListener("mouseleave", function () {
      paused = false;
    });
    slider.addEventListener("focusin", function () {
      paused = true;
    });
    slider.addEventListener("focusout", function () {
      paused = false;
    });

    measure();
    window.addEventListener("resize", measure);
    requestAnimationFrame(tick);
  }

  function initVendors() {
    if (typeof GLightbox === "function") {
      GLightbox({ selector: ".glightbox" });
    }
    if (typeof PureCounter === "function") {
      new PureCounter();
    }
    if (typeof Swiper === "function") {
      document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
        var configNode = swiperElement.querySelector(".swiper-config");
        if (!configNode) return;
        new Swiper(swiperElement, JSON.parse(configNode.innerHTML.trim()));
      });
    }
  }

  document.addEventListener("scroll", function () {
    toggleScrolled();
    toggleScrollTop();
    navmenuScrollspy();
  });
  window.addEventListener("load", function () {
    toggleScrolled();
    toggleScrollTop();
    navmenuScrollspy();
    initHeroTechWords();
    initCompanyJourney();
    initTechArchitecture();
    initTechPipeline();
    initHeroWorkflow();
    initWorkflowBoard();
    initDeliverySpine();
    initContactFormExpand();
    initInsightsSlider();
    initVendors();
  });

  function loadNeuraWidget() {
    if (document.getElementById("klemsr-widget-root")) return;
    if (document.querySelector('script[src*="neura.klemsr.com/widget/embed.js"]')) return;
    var script = document.createElement("script");
    script.src = "https://neura.klemsr.com/widget/embed.js";
    script.async = true;
    script.setAttribute("data-api-key", "kn_live_6a3e35bfe27c4993b42504166b6c2113");
    script.setAttribute("data-api-url", "https://neura.klemsr.com");
    script.setAttribute("data-project-id", "0ea39d35-3f2a-4bef-ac75-87af820caabb");
    document.body.appendChild(script);
  }

  initReveals();
  toggleScrolled();
  loadNeuraWidget();
})();
