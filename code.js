    /* =========================================================================
       CENTRALIZED PORTFOLIO DATA — POPULATED FROM RESUME
       ========================================================================= */
    const PORTFOLIO_DATA = {
      profile: {
        name: "Aryan Talan",
        intro:
          "B.Tech student in Cloud Computing at VIT Bhopal with strong programming skills and hands-on experience building scalable, full-stack web applications.",
        wit: "I build systems that scale. My sleep schedule, regrettably, does not.",
        resumeUrl: "#resume-modal",
        portraitImage: "IMG_1298.jpeg",
        asciiPortrait: [
          "+--------------------------------------+",
          "|   ::  ARYAN_TALAN  //  BHOPAL  ::    |",
          "|                                      |",
          "|              .--------.              |",
          "|            .'  _    _  '.            |",
          "|           /   (_)  (_)   \\           |",
          "|          |       __       |          |",
          "|           \\    '----'    /           |",
          "|            '.          .'            |",
          "|          .---'--------'---.          |",
          "|        .'   /  |    |  \\   '.        |",
          "|       /    /   |    |   \\    \\       |",
          "|      |    |    '----'    |    |      |",
          "|                                      |",
          "|   ID: ARYAN_TALAN  //  CSE :: 2028   |",
          "+--------------------------------------+"
        ].join("\n")
      },

      about: {
        paragraphs: [
          "I am an undergraduate pursuing a B.Tech in Computer Science and Engineering (Cloud Computing and Automation) at VIT Bhopal University. My focus sits at the intersection of scalable cloud architectures, automation pipelines, and applied artificial intelligence.",
          "I enjoy engineering resilient systems where infrastructure behaves predictably under load and repetitive workflows are automated cleanly. If a manual task occurs twice, it is already scheduled for a script."
        ],
        sysInfo: [
          { key: "user", value: "aryan_talan" },
          { key: "location", value: "Bhopal, India" },
          { key: "focus", value: "cloud & full-stack" },
          { key: "interest", value: "AI/ML + open source" },
          { key: "languages", value: "EN (fluent), HI (native)" }
        ]
      },

      education: {
        cgpaValue: 8.9,
        cgpaMax: 10,
        graduationYear: 2028,
        fields: [
          { label: "University", value: "VIT Bhopal University" },
          { label: "Degree", value: "B.Tech in Cloud Computing (CSE — Cloud & Automation)" },
          { label: "CGPA", value: "8.9 / 10" },
          { label: "Expected Graduation", value: "2028" }
        ]
      },

      skills: [
        {
          category: "Languages",
          items: [
            { name: "C++", known: true },
            { name: "Python", known: true },
            { name: "Java", known: true },
            { name: "JavaScript", known: true },
            { name: "HTML", known: true },
            { name: "CSS", known: true }
          ]
        },
        {
          category: "Cloud",
          items: [
            { name: "Amazon Web Services [AWS]", known: false },
            { name: "[CLOUD_SERVICE_2]", known: false },
            { name: "[CLOUD_SERVICE_3]", known: false }
          ]
        },
        {
          category: "DevOps",
          items: [
            { name: "[DEVOPS_TOOL_1]", known: false },
            { name: "[DEVOPS_TOOL_2]", known: false },
            { name: "[DEVOPS_TOOL_3]", known: false }
          ]
        },
        {
          category: "AI / ML",
          items: [
            { name: "[AI_ML_FRAMEWORK_1]", known: false },
            { name: "[AI_ML_TOPIC_2]", known: false },
            { name: "[AI_ML_TOOL_3]", known: false }
          ]
        },
        {
          category: "Tools",
          items: [
            { name: "[TOOL_1]", known: false },
            { name: "[TOOL_2]", known: false },
            { name: "[TOOL_3]", known: false }
          ]
        }
      ],

      projects: [
        {
          id: "01",
          animType: "cloud",
          title: "FoodAt — Campus Food Ordering",
          description:
            "Full-stack SPA for VIT Bhopal students with separate student and restaurant/admin roles. Features Google OAuth 2.0 restricted to @vitbhopal.ac.in accounts, cart/checkout, a 5-stage real-time order tracker with ETA input, menu management dashboard, persistent localStorage fallback, and light/dark theming.",
          stack: ["Vanilla JS", "HTML/CSS", "Google OAuth 2.0", "localStorage"],
          githubUrl: "https://github.com/4ryanTalan",
          liveUrl: "[LIVE_DEMO_URL_1]"
        },
        {
          id: "02",
          animType: "telemetry",
          title: "Snack Buy & Sell Website",
          description:
            "Full-stack marketplace web app for buying and selling snacks with login authentication, built-in messaging service, and dark/light mode. Includes dedicated admin and buyer views for product uploads and user data management.",
          stack: ["HTML", "CSS", "JavaScript", "Messaging"],
          githubUrl: "https://github.com/4ryanTalan",
          liveUrl: "[LIVE_DEMO_URL_2]"
        },
        {
          id: "03",
          animType: "neural",
          title: "Open Source & AI/ML Lab",
          description:
            "Ongoing builds combining Python, NumPy, Matplotlib, and web technologies—actively preparing for Google Summer of Code (GSoC) while exploring data-driven cloud-native applications.",
          stack: ["Python", "NumPy", "Matplotlib", "GSoC Prep"],
          githubUrl: "https://github.com/4ryanTalan",
          liveUrl: "[LIVE_DEMO_URL_3]"
        }
      ],

      achievements: [
        {
          title: "NPTEL — Top 2%, Elite Certification & Silver Medal",
          meta: "National Programme on Technology Enhanced Learning — Ranked in the Top 2%",
          badge: "TOP 2% • SILVER MEDAL",
          ascii: [
            "  +---------+",
            "  |  \\   /  |",
            "  |   \\ /   |",
            "  |  (***)  |",
            "  |  (*2*)  |",
            "  +---------+"
          ].join("\n")
        },
        {
          title: "AI/ML & Python Fundamentals",
          meta: "Vityarthi — Verified Course Certification",
          badge: "CERTIFICATION",
          ascii: [
            "  +---------+",
            "  | [=====] |",
            "  | | OK  | |",
            "  | [=====] |",
            "  |  SEAL   |",
            "  +---------+"
          ].join("\n")
        },
        {
          title: "Machine Learning Course",
          meta: "University of Michigan — Course Completion",
          badge: "CERTIFICATION",
          ascii: [
            "  +---------+",
            "  |  [ML]   |",
            "  |  /  \\   |",
            "  | [====]  |",
            "  |  SEAL   |",
            "  +---------+"
          ].join("\n")
        }
      ],

      experience: [
        {
          role: "Event Organizer & Manager",
          organization: "Techno Mech Club & CloudZone Club — VIT Bhopal",
          period: "2024 — Present",
          bullets: [
            "Successfully organized and managed technical events across both student clubs.",
            "Hosted a combined audience of 300+ attendees with coordinated logistics and execution.",
            "Collaborated across teams using clear, concise communication and rapid planning."
          ]
        },
        {
          role: "Full-Stack Builder & Hackathon Participant",
          organization: "Independent Projects & University Hackathons",
          period: "2024 — Present",
          bullets: [
            "Maintained an 8.9 CGPA while actively balancing full-stack side projects and hackathons.",
            "Shipped campus-focused applications such as FoodAt and Snack Buy & Sell from idea to demo."
          ]
        }
      ],

      exploring: [
        {
          topic: "Cloud-Native Architecture",
          note: "Designing resilient, scalable application architectures for the cloud."
        },
        {
          topic: "Open-Source Contribution (GSoC)",
          note: "Actively preparing for Google Summer of Code and contributing to public repos."
        },
        {
          topic: "AI/ML + Web Technologies",
          note: "Combining machine learning techniques with web apps for smart, data-driven tools."
        }
      ],

      contact: [
        { cmd: "$ mail", key: "Email", value: "4ryantalan@gmail.com", type: "copy" },
        { cmd: "$ github", key: "GitHub", value: "https://github.com/4ryanTalan", type: "link" },
        { cmd: "$ linkedin", key: "LinkedIn", value: "https://www.linkedin.com/in/aryantalan", type: "link" },
        { cmd: "$ resume", key: "Resume", value: "#resume-modal", type: "link" }
      ]
    };

    /* =========================================================================
       GLOBAL STATE & UTILITIES
       ========================================================================= */
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SCRAMBLE_CHARS = "01#@$%&*+=<>/?[]{}|;:-~^";
    const BRAILLE_SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
    const LINE_SPINNER = ["|", "/", "-", "\\"];

    function isPlaceholder(val) {
      return typeof val === "string" && /^\[.*\]$/.test(val.trim());
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById("toast");
      if (!el) return;
      el.textContent = msg;
      el.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
    }

    function copyText(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("[COPIED ✓] " + text);
      } catch (e) {
        showToast("Clipboard unavailable in this context.");
      }
      document.body.removeChild(ta);
    }

    function handleLinkClick(e, url, label) {
      if (url === "#resume-modal") return;
      if (isPlaceholder(url) || !url || url === "#") {
        e.preventDefault();
        showToast(`${label} is a placeholder (${url}). Edit PORTFOLIO_DATA to activate.`);
      }
    }

    function scrambleElementText(el, finalText, durationFrames = 12) {
      if (prefersReducedMotion || !el) return;
      if (el._scrambleTimer) clearInterval(el._scrambleTimer);
      let frame = 0;
      el._scrambleTimer = setInterval(() => {
        frame++;
        const reveal = Math.floor((frame / durationFrames) * finalText.length);
        let out = "";
        for (let i = 0; i < finalText.length; i++) {
          if (finalText[i] === " ") out += " ";
          else if (i < reveal) out += finalText[i];
          else out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
        el.textContent = out;
        if (frame >= durationFrames) {
          clearInterval(el._scrambleTimer);
          el.textContent = finalText;
        }
      }, 28);
    }

    /* =========================================================================
       RENDER ALL SECTIONS FROM PORTFOLIO_DATA
       ========================================================================= */
    function renderPortfolio() {
      // Hero
      document.getElementById("hero-intro").textContent = PORTFOLIO_DATA.profile.intro;
      document.getElementById("hero-wit").textContent = `"${PORTFOLIO_DATA.profile.wit}"`;
      document.getElementById("hero-ascii-portrait").textContent = PORTFOLIO_DATA.profile.asciiPortrait;

      // About
      document.getElementById("about-bio").innerHTML = PORTFOLIO_DATA.about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");

      document.getElementById("sysinfo-rows").innerHTML = PORTFOLIO_DATA.about.sysInfo
        .map(
          (row) => `
          <li>
            <span class="sysinfo-key">${escapeHtml(row.key)}:</span>
            <span class="sysinfo-val">${escapeHtml(row.value)}</span>
          </li>`
        )
        .join("");

      // Education
      document.getElementById("education-content").innerHTML = PORTFOLIO_DATA.education.fields
        .map(
          (f) => `
          <div>
            <div class="edu-field-label">${escapeHtml(f.label)}</div>
            <div class="edu-field-value">${escapeHtml(f.value)}</div>
          </div>`
        )
        .join("");

      // Skills
      document.getElementById("skills-content").innerHTML = PORTFOLIO_DATA.skills
        .map(
          (group, idx) => `
          <div class="mono-card skill-card reveal-item" style="transition-delay: ${idx * 60}ms">
            <span class="corner-mark tl" aria-hidden="true">+</span>
            <span class="corner-mark tr" aria-hidden="true">+</span>
            <span class="corner-mark bl" aria-hidden="true">+</span>
            <span class="corner-mark br" aria-hidden="true">+</span>
            <div class="skill-group-title">
              <strong>${escapeHtml(group.category)}</strong>
              <span class="skill-spinner" data-spin-idx="${idx}">|</span>
            </div>
            <ul class="skill-tags">
              ${group.items
              .map(
                (it) =>
                  `<li class="skill-tag ${it.known ? "is-known" : ""}" data-text="${escapeHtml(it.name)}">${escapeHtml(it.name)}</li>`
              )
              .join("")}
            </ul>
          </div>`
        )
        .join("");

      // Projects
      document.getElementById("projects-content").innerHTML = PORTFOLIO_DATA.projects
        .map(
          (proj, idx) => `
          <article class="mono-card project-card reveal-item" data-anim="${proj.animType}" style="transition-delay: ${idx * 80}ms">
            <span class="corner-mark tl" aria-hidden="true">+</span>
            <span class="corner-mark tr" aria-hidden="true">+</span>
            <span class="corner-mark bl" aria-hidden="true">+</span>
            <span class="corner-mark br" aria-hidden="true">+</span>
            <div>
              <div class="project-ascii-box" aria-hidden="true">
                <pre id="proj-ascii-${proj.id}"></pre>
              </div>
              <div class="project-header">
                <h3 class="project-title" data-text="${escapeHtml(proj.title)}">${escapeHtml(proj.title)}</h3>
                <span class="project-index">#${escapeHtml(proj.id)}</span>
              </div>
              <p class="project-desc">${escapeHtml(proj.description)}</p>
            </div>
            <div>
              <ul class="project-stack">
                ${proj.stack.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
              <div class="project-links">
                <a href="${isPlaceholder(proj.githubUrl) ? "#" : escapeHtml(proj.githubUrl)}"
                   data-url="${escapeHtml(proj.githubUrl)}"
                   data-label="${escapeHtml(proj.title)} GitHub"
                   ${isPlaceholder(proj.githubUrl) ? "" : 'target="_blank" rel="noopener noreferrer"'}>[GitHub]</a>
                <a href="${isPlaceholder(proj.liveUrl) ? "#" : escapeHtml(proj.liveUrl)}"
                   data-url="${escapeHtml(proj.liveUrl)}"
                   data-label="${escapeHtml(proj.title)} Live Demo"
                   ${isPlaceholder(proj.liveUrl) ? "" : 'target="_blank" rel="noopener noreferrer"'}>[Live Demo]</a>
              </div>
            </div>
          </article>`
        )
        .join("");

      document.querySelectorAll("#projects-content a[data-url]").forEach((a) => {
        a.addEventListener("click", (e) => handleLinkClick(e, a.dataset.url, a.dataset.label));
      });

      // Certifications & Achievements
      document.getElementById("achievements-content").innerHTML = PORTFOLIO_DATA.achievements
        .map(
          (item, idx) => `
          <li class="mono-card achievement-item reveal-item" style="transition-delay: ${idx * 80}ms">
            <div class="ascii-medal-box" aria-hidden="true">
              <div class="medal-glint"></div>
              <pre>${escapeHtml(item.ascii)}</pre>
            </div>
            <div>
              <div class="achievement-title">${escapeHtml(item.title)}</div>
              <div class="achievement-meta">${escapeHtml(item.meta)}</div>
            </div>
            <span class="achievement-badge">[ ${escapeHtml(item.badge)} ]</span>
          </li>`
        )
        .join("");

      // Experience
      document.getElementById("experience-content").innerHTML = PORTFOLIO_DATA.experience
        .map(
          (exp, idx) => `
          <li class="timeline-entry reveal-item" style="transition-delay: ${idx * 90}ms">
            <div class="timeline-rail" aria-hidden="true">
              <span class="timeline-node">[*]</span>
              <div class="timeline-connector"></div>
              <span>v</span>
            </div>
            <div class="timeline-card-wrap">
              <div class="mono-card">
                <div class="exp-header">
                  <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
                  <span class="exp-period">${escapeHtml(exp.period)}</span>
                </div>
                <div class="exp-org">${escapeHtml(exp.organization)}</div>
                <ul class="exp-bullets">
                  ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </li>`
        )
        .join("");

      // Currently Exploring
      document.getElementById("exploring-content").innerHTML = PORTFOLIO_DATA.exploring
        .map(
          (item, idx) => `
          <li class="mono-card exploring-item reveal-item" style="transition-delay: ${idx * 70}ms">
            <div class="exploring-top">
              <span class="exploring-spinner" data-exp-spin="${idx}">⠋</span>
              <span class="exploring-topic">${escapeHtml(item.topic)}</span>
            </div>
            <div class="exploring-note">${escapeHtml(item.note)}</div>
            <div class="exploring-scanbar" data-exp-bar="${idx}">[====      ]</div>
          </li>`
        )
        .join("");

      // Contact
      const contactEl = document.getElementById("contact-content");
      contactEl.innerHTML = PORTFOLIO_DATA.contact
        .map((row) => {
          if (row.type === "copy") {
            return `
              <div class="contact-row">
                <span class="contact-cmd">${escapeHtml(row.cmd)}</span>
                <span class="contact-val">${escapeHtml(row.value)}</span>
                <button type="button" class="contact-action" data-copy="${escapeHtml(row.value)}">[copy]</button>
              </div>`;
          }
          const isModal = row.value === "#resume-modal";
          const ph = isPlaceholder(row.value);
          return `
            <div class="contact-row">
              <span class="contact-cmd">${escapeHtml(row.cmd)}</span>
              <span class="contact-val">${isModal ? "Aryan_Talan_Resume.pdf (integrated viewer)" : escapeHtml(row.value)}</span>
              <a href="${ph ? "#" : escapeHtml(row.value)}"
                 class="contact-action"
                 data-url="${escapeHtml(row.value)}"
                 data-label="${escapeHtml(row.key)}"
                 ${ph || isModal ? "" : 'target="_blank" rel="noopener noreferrer"'}>${isModal ? "[view]" : "[open]"}</a>
            </div>`;
        })
        .join("");

      contactEl.querySelectorAll("button[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.dataset.copy));
      });
      contactEl.querySelectorAll("a[data-url]").forEach((a) => {
        a.addEventListener("click", (e) => handleLinkClick(e, a.dataset.url, a.dataset.label));
      });

      document.getElementById("footer-year").textContent = new Date().getFullYear();
    }

    /* =========================================================================
       COLOR THEME MANAGER (WHITE / GREEN / BLUE) & DEFAULT RAIN MODE
       ========================================================================= */
    const COLOR_THEMES = ["white", "green", "blue"];
    const THEME_META = {
      white: {
        modeLabel: "MONOCHROME_ASCII",
        hintLabel: "ascii-matrix :: monochrome",
        bootKernel: "Booting monochrome ASCII kernel v2.0...",
        rgb: [255, 255, 255],
        headRgb: [255, 255, 255]
      },
      green: {
        modeLabel: "GREEN_ASCII",
        hintLabel: "ascii-matrix :: green",
        bootKernel: "Booting green phosphor ASCII kernel v2.0...",
        rgb: [57, 255, 120],
        headRgb: [180, 255, 205]
      },
      blue: {
        modeLabel: "BLUE_ASCII",
        hintLabel: "ascii-matrix :: blue",
        bootKernel: "Booting blue terminal ASCII kernel v2.0...",
        rgb: [77, 166, 255],
        headRgb: [190, 226, 255]
      }
    };
    let colorThemeIndex = 0;

    function getActiveTheme() {
      return COLOR_THEMES[colorThemeIndex];
    }

    function applyColorTheme(theme, notify = false) {
      const idx = COLOR_THEMES.indexOf(theme);
      colorThemeIndex = idx >= 0 ? idx : 0;
      const active = COLOR_THEMES[colorThemeIndex];
      const meta = THEME_META[active];

      document.documentElement.setAttribute("data-theme", active);

      try {
        localStorage.setItem("aryan_portfolio_theme", active);
      } catch (e) { }

      const labelText = `[color: ${active}]`;
      document.querySelectorAll(".color-label").forEach((el) => {
        el.textContent = labelText;
      });

      const modeEl = document.getElementById("telemetry-mode");
      if (modeEl) modeEl.textContent = meta.modeLabel;

      const hintEl = document.getElementById("boot-mode-hint");
      if (hintEl) hintEl.textContent = meta.hintLabel;

      if (typeof window.__redrawStaticMatrix === "function") {
        window.__redrawStaticMatrix();
      }

      if (notify) {
        showToast(`[THEME :: ${active.toUpperCase()}]`);
      }
    }

    function initColorTheme() {
      let saved = "white";
      try {
        const stored = localStorage.getItem("aryan_portfolio_theme");
        if (COLOR_THEMES.includes(stored)) saved = stored;
      } catch (e) { }
      applyColorTheme(saved, false);

      function cycleColor() {
        const next = COLOR_THEMES[(colorThemeIndex + 1) % COLOR_THEMES.length];
        applyColorTheme(next, true);
      }

      const navColorBtn = document.getElementById("nav-color-toggle");
      const footColorBtn = document.getElementById("footer-color-toggle");
      if (navColorBtn) navColorBtn.addEventListener("click", cycleColor);
      if (footColorBtn) footColorBtn.addEventListener("click", cycleColor);
    }

    /* =========================================================================
       DEFAULT PORTRAIT IMAGE (WITH ASCII FALLBACK IF MISSING)
       ========================================================================= */
    function initPortraitImage() {
      const box = document.getElementById("portrait-box");
      const img = document.getElementById("hero-portrait-img");
      if (!box || !img) return;

      const defaultSrc = PORTFOLIO_DATA.profile.portraitImage || "IMG_1298.jpeg";
      if (img.getAttribute("src") !== defaultSrc) {
        img.src = defaultSrc;
      }

      const showAsciiFallback = () => {
        box.classList.remove("has-image");
        box.setAttribute("aria-label", "ASCII art portrait of Aryan Talan");
      };

      img.addEventListener("error", showAsciiFallback);
      if (img.complete && img.naturalWidth === 0) {
        showAsciiFallback();
      }
    }

    /* =========================================================================
       HIGH-VISIBILITY DUAL-LAYER MATRIX ASCII CANVAS
       ========================================================================= */
    const RAIN_MODES = ["high", "medium", "off"];
    let rainModeIndex = 1;

    function initAsciiMatrix() {
      const canvas = document.getElementById("ascii-matrix-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");

      const glyphs = "01#@$%&*+=<>/?[]{}|;:-~^ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      const pointer = { x: -9999, y: -9999, active: false };
      const shockwaves = [];

      let width = 0;
      let height = 0;
      let fontSize = 15;
      let cols = 0;
      let fgDrops = [];
      let bgDrops = [];
      let lastFrame = 0;

      function buildStreams() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        fontSize = width < 640 ? 15 : 14;

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        cols = Math.ceil(width / (fontSize * 0.95));

        fgDrops = Array.from({ length: cols }, () => ({
          y: Math.random() * (height / fontSize),
          speed: 0.32 + Math.random() * 0.45,
          trail: 10 + Math.floor(Math.random() * 14),
          chars: Array.from({ length: 24 }, () => glyphs[Math.floor(Math.random() * glyphs.length)])
        }));

        bgDrops = Array.from({ length: Math.ceil(cols / 2) }, () => ({
          y: Math.random() * (height / fontSize),
          speed: 0.14 + Math.random() * 0.2,
          trail: 7 + Math.floor(Math.random() * 8),
          char: glyphs[Math.floor(Math.random() * glyphs.length)]
        }));
      }

      function drawStaticTexture() {
        const rgb = THEME_META[getActiveTheme()].rgb;
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.08)`;
        const stepX = fontSize * 1.1;
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < Math.ceil(height / fontSize); r += 3) {
            ctx.fillText(glyphs[(c * 5 + r * 3) % glyphs.length], c * stepX, r * fontSize);
          }
        }
      }

      window.__redrawStaticMatrix = () => {
        if (prefersReducedMotion) drawStaticTexture();
      };

      function render(ts) {
        requestAnimationFrame(render);
        const mode = RAIN_MODES[rainModeIndex];
        if (mode === "off") {
          ctx.fillStyle = "#000000";
          ctx.fillRect(0, 0, width, height);
          return;
        }

        if (ts - lastFrame < 42) return;
        lastFrame = ts;

        const themeMeta = THEME_META[getActiveTheme()];
        const baseRgb = themeMeta.rgb;
        const headRgb = themeMeta.headRgb;

        const intensity = mode === "high" ? 1.0 : 0.48;
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        const stepX = fontSize * 0.95;

        for (let s = shockwaves.length - 1; s >= 0; s--) {
          shockwaves[s].radius += 16;
          shockwaves[s].alpha *= 0.92;
          if (shockwaves[s].alpha < 0.04 || shockwaves[s].radius > Math.max(width, height)) {
            shockwaves.splice(s, 1);
          }
        }

        const bgScale = 150 / 255;
        const bgR = Math.round(baseRgb[0] * bgScale);
        const bgG = Math.round(baseRgb[1] * bgScale);
        const bgB = Math.round(baseRgb[2] * bgScale);

        for (let i = 0; i < bgDrops.length; i++) {
          const d = bgDrops[i];
          const x = i * stepX * 2 + stepX * 0.5;
          for (let t = 0; t < d.trail; t++) {
            const y = (d.y - t) * fontSize;
            if (y < -fontSize || y > height + fontSize) continue;
            const fade = (1 - t / d.trail) * 0.16 * intensity;
            ctx.fillStyle = `rgba(${bgR}, ${bgG}, ${bgB}, ${fade.toFixed(3)})`;
            const ch = glyphs[(i + t + Math.floor(d.y)) % glyphs.length];
            ctx.fillText(ch, x, y);
          }
          d.y += d.speed;
          if ((d.y - d.trail) * fontSize > height) {
            d.y = -Math.random() * 10;
          }
        }

        const cursorRadius = 155;

        for (let i = 0; i < fgDrops.length; i++) {
          const d = fgDrops[i];
          const baseX = i * stepX;

          if (Math.random() < 0.25) {
            d.chars[Math.floor(Math.random() * d.chars.length)] =
              glyphs[Math.floor(Math.random() * glyphs.length)];
          }

          for (let t = 0; t < d.trail; t++) {
            const y = (d.y - t) * fontSize;
            if (y < -fontSize || y > height + fontSize) continue;

            let x = baseX;
            let ch = d.chars[t % d.chars.length];
            let isHead = t === 0;
            let alpha = 0;
            let shade = 215;
            let highlight = isHead;

            if (isHead) {
              alpha = 0.85 * intensity;
              shade = 255;
            } else {
              const ratio = 1 - t / d.trail;
              if (ratio > 0.65) {
                alpha = 0.48 * ratio * intensity;
                shade = 215;
              } else if (ratio > 0.3) {
                alpha = 0.28 * ratio * intensity;
                shade = 145;
              } else {
                alpha = 0.12 * ratio * intensity;
                shade = 85;
              }
            }

            if (pointer.active) {
              const dx = x - pointer.x;
              const dy = y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < cursorRadius) {
                const factor = 1 - dist / cursorRadius;
                shade = 255;
                highlight = true;
                alpha = Math.min(1, alpha + factor * 0.75);
                if (Math.random() < 0.65) {
                  ch = glyphs[Math.floor(Math.random() * glyphs.length)];
                }
                if (dist > 1) {
                  x += (dx / dist) * factor * 10;
                }
              }
            }

            for (let s = 0; s < shockwaves.length; s++) {
              const sw = shockwaves[s];
              const dist = Math.hypot(x - sw.x, y - sw.y);
              if (Math.abs(dist - sw.radius) < 26) {
                shade = 255;
                highlight = true;
                alpha = Math.min(1, alpha + sw.alpha * 0.9);
                ch = glyphs[Math.floor(Math.random() * glyphs.length)];
              }
            }

            if (isHead && mode === "high") {
              ctx.shadowColor = `rgba(${baseRgb[0]}, ${baseRgb[1]}, ${baseRgb[2]}, 0.75)`;
              ctx.shadowBlur = 7;
            } else {
              ctx.shadowBlur = 0;
            }

            if (highlight) {
              ctx.fillStyle = `rgba(${headRgb[0]}, ${headRgb[1]}, ${headRgb[2]}, ${alpha.toFixed(3)})`;
            } else {
              const scale = shade / 255;
              const r = Math.round(baseRgb[0] * scale);
              const g = Math.round(baseRgb[1] * scale);
              const b = Math.round(baseRgb[2] * scale);
              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
            }
            ctx.fillText(ch, x, y);
          }

          ctx.shadowBlur = 0;
          d.y += d.speed;
          if ((d.y - d.trail) * fontSize > height && Math.random() > 0.94) {
            d.y = -Math.random() * 14;
            d.speed = 0.32 + Math.random() * 0.45;
          }
        }
      }

      buildStreams();

      if (prefersReducedMotion) {
        drawStaticTexture();
        window.addEventListener("resize", () => {
          buildStreams();
          drawStaticTexture();
        });
        return;
      }

      requestAnimationFrame(render);

      window.addEventListener("resize", buildStreams);
      window.addEventListener(
        "mousemove",
        (e) => {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
          const xyEl = document.getElementById("telemetry-xy");
          if (xyEl) {
            const px = String(Math.round(e.clientX)).padStart(4, "0");
            const py = String(Math.round(e.clientY)).padStart(4, "0");
            xyEl.textContent = `X:${px} Y:${py}`;
          }
        },
        { passive: true }
      );
      window.addEventListener("mouseleave", () => {
        pointer.active = false;
      });
      window.addEventListener("click", (e) => {
        if (RAIN_MODES[rainModeIndex] === "off") return;
        shockwaves.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 1 });
      });

      function syncRainButtons() {
        const label = `[rain: ${RAIN_MODES[rainModeIndex]}]`;
        const navBtn = document.getElementById("nav-rain-toggle");
        const footBtn = document.getElementById("footer-rain-toggle");
        if (navBtn) navBtn.textContent = label;
        if (footBtn) footBtn.textContent = label;
      }

      function cycleRain() {
        rainModeIndex = (rainModeIndex + 1) % RAIN_MODES.length;
        syncRainButtons();
      }

      syncRainButtons();
      document.getElementById("nav-rain-toggle").addEventListener("click", cycleRain);
      document.getElementById("footer-rain-toggle").addEventListener("click", cycleRain);
    }

    /* =========================================================================
       SKIPPABLE TERMINAL BOOT SEQUENCE
       ========================================================================= */
    function initBootSequence(forceReplay = false) {
      const overlay = document.getElementById("boot-overlay");
      const logEl = document.getElementById("boot-log");
      const skipBtn = document.getElementById("boot-skip-btn");
      const spinText = document.getElementById("boot-spinner-text");
      const progBar = document.getElementById("boot-progress-bar");

      const alreadyBooted = sessionStorage.getItem("aryan_portfolio_booted_v2") === "1";
      if ((alreadyBooted || prefersReducedMotion) && !forceReplay) {
        overlay.classList.add("is-hidden");
        return;
      }

      overlay.classList.remove("is-hidden", "is-dissolving");
      logEl.innerHTML = "";

      const lines = [
        THEME_META[getActiveTheme()].bootKernel,
        "Mounting ~/aryan_talan [VIT_BHOPAL :: CSE_CLOUD_AUTO]...",
        "Starting dual-layer matrix rain renderer...",
        "Checking sleep_schedule.service ... [WARN: non-scalable]",
        "All systems nominal. Entering portfolio."
      ];

      let timers = [];
      let spinInterval = null;
      let dismissed = false;
      let spinIdx = 0;

      function finishBoot() {
        if (dismissed) return;
        dismissed = true;
        timers.forEach(clearTimeout);
        clearInterval(spinInterval);
        sessionStorage.setItem("aryan_portfolio_booted_v2", "1");
        overlay.classList.add("is-dissolving");
        setTimeout(() => overlay.classList.add("is-hidden"), 380);
        window.removeEventListener("keydown", finishBoot);
        overlay.removeEventListener("click", finishBoot);
      }

      skipBtn.onclick = (e) => {
        e.stopPropagation();
        finishBoot();
      };
      overlay.addEventListener("click", finishBoot);
      window.addEventListener("keydown", finishBoot);

      spinInterval = setInterval(() => {
        spinIdx = (spinIdx + 1) % BRAILLE_SPINNER.length;
        spinText.textContent = `${BRAILLE_SPINNER[spinIdx]} Loading modules...`;
      }, 80);

      lines.forEach((line, idx) => {
        const t = setTimeout(() => {
          const li = document.createElement("li");
          li.innerHTML = `<span class="boot-ok">[OK]</span>${escapeHtml(line)}`;
          logEl.appendChild(li);

          const pct = Math.round(((idx + 1) / lines.length) * 100);
          const filled = Math.round((pct / 100) * 16);
          progBar.textContent = `[${"█".repeat(filled)}${"░".repeat(16 - filled)}] ${pct}%`;
        }, idx * 320 + 60);
        timers.push(t);
      });

      timers.push(setTimeout(finishBoot, lines.length * 320 + 480));
    }

    /* =========================================================================
       LIVE ASCII WIDGET ANIMATIONS
       ========================================================================= */
    function initAsciiWidgets() {
      const eqEl = document.getElementById("telemetry-eq");
      const eqChars = ["▁", "▂", "▃", "▄", "▅", "▆", "▇"];
      const portraitEl = document.getElementById("hero-ascii-portrait");
      const portraitBox = document.getElementById("portrait-box");
      const basePortrait = PORTFOLIO_DATA.profile.asciiPortrait;

      const hbEl = document.getElementById("about-heartbeat");
      const hbTop = "____/\\  ".repeat(4);
      const hbBot = "      \\/".repeat(4);
      const hbWidth = 26;
      const hbLen = hbTop.length;
      const hbTopDoubled = hbTop + hbTop;
      const hbBotDoubled = hbBot + hbBot;
      let hbOffset = 0;

      function renderHeartbeat(offset) {
        return `${hbTopDoubled.slice(offset, offset + hbWidth)}\n${hbBotDoubled.slice(offset, offset + hbWidth)}`;
      }

      const projEls = {
        cloud: document.getElementById("proj-ascii-01"),
        telemetry: document.getElementById("proj-ascii-02"),
        neural: document.getElementById("proj-ascii-03")
      };

      const projHoverSpeed = { cloud: false, telemetry: false, neural: false };
      document.querySelectorAll(".project-card").forEach((card) => {
        const type = card.dataset.anim;
        const titleEl = card.querySelector(".project-title");
        card.addEventListener("mouseenter", () => {
          projHoverSpeed[type] = true;
          if (titleEl) scrambleElementText(titleEl, titleEl.dataset.text, 10);
        });
        card.addEventListener("mouseleave", () => {
          projHoverSpeed[type] = false;
        });
      });

      function renderProjectCloud(tick) {
        const pos1 = tick % 7;
        const pos2 = (tick + 3) % 7;
        const link1 = "-------".split("");
        link1[pos1] = ">";
        const link2 = "=======".split("");
        link2[pos2] = "#";
        return [
          "+-------------------------------+",
          `| [CLIENT] ${link1.join("")} [GATEWAY]   |`,
          "|                      |        |",
          `| [CLUSTER] ${link2.join("")} [AUTO]    |`,
          `|   status: SCALING :: PKT #${String(tick % 99).padStart(2, "0")}  |`,
          "+-------------------------------+"
        ].join("\n");
      }

      function renderProjectTelemetry(tick) {
        const bars = [0, 1, 2, 3, 4, 5].map((i) => {
          const h = 1 + ((tick + i * 2) % 5);
          return "█".repeat(h) + "░".repeat(5 - h);
        });
        const logId = String(100 + (tick % 899));
        return [
          "+-------------------------------+",
          `| CPU [${bars[0]}]  MEM [${bars[1]}] |`,
          `| NET [${bars[2]}]  I/O [${bars[3]}] |`,
          `| > stream_evt_${logId} :: OK      |`,
          `| > latency: ${12 + (tick % 9)}ms :: nominal   |`,
          "+-------------------------------+"
        ].join("\n");
      }

      function renderProjectNeural(tick) {
        const grid = [];
        for (let r = 0; r < 3; r++) {
          let row = "|   ";
          for (let c = 0; c < 6; c++) {
            const active = (r * 6 + c + tick) % 5 === 0;
            row += active ? "[*] " : "[·] ";
          }
          grid.push(row + "   |");
        }
        return [
          "+-------------------------------+",
          ...grid,
          `|   epoch: ${String(tick % 999).padStart(3, "0")} :: nodes_active   |`,
          "+-------------------------------+"
        ].join("\n");
      }

      const radarEl = document.getElementById("contact-radar");
      const radarFrames = [
        [
          "      . . .      ",
          "    .       .    ",
          "   .   (*)   .   ",
          "    .       .    ",
          "      . . .      "
        ].join("\n"),
        [
          "    . - - - .    ",
          "  .   ( * )   .  ",
          "  |  (( * ))  |  ",
          "  .   ( * )   .  ",
          "    . - - - .    "
        ].join("\n"),
        [
          "  . = = = = = .  ",
          " (  ((  *  ))  ) ",
          " ( ((( (*) ))) ) ",
          " (  ((  *  ))  ) ",
          "  . = = = = = .  "
        ].join("\n")
      ];

      if (hbEl) hbEl.textContent = renderHeartbeat(0);
      if (projEls.cloud) projEls.cloud.textContent = renderProjectCloud(1);
      if (projEls.telemetry) projEls.telemetry.textContent = renderProjectTelemetry(1);
      if (projEls.neural) projEls.neural.textContent = renderProjectNeural(1);
      if (radarEl) radarEl.textContent = radarFrames[1];

      if (prefersReducedMotion) return;

      const visibleMap = { about: false, skills: false, projects: false, exploring: false, contact: false };
      const visObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const id = entry.target.id;
            if (id in visibleMap) visibleMap[id] = entry.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      Object.keys(visibleMap).forEach((id) => {
        const el = document.getElementById(id);
        if (el) visObserver.observe(el);
      });

      let portraitHover = false;
      portraitBox.addEventListener("mouseenter", () => (portraitHover = true));
      portraitBox.addEventListener("mouseleave", () => {
        portraitHover = false;
        portraitEl.textContent = basePortrait;
      });

      const skillSpinners = Array.from(document.querySelectorAll(".skill-spinner"));
      const expSpinners = Array.from(document.querySelectorAll("[data-exp-spin]"));
      const expBars = Array.from(document.querySelectorAll("[data-exp-bar]"));

      let tick = 0;
      setInterval(() => {
        tick++;

        if (eqEl) {
          let eq = "";
          for (let i = 0; i < 7; i++) {
            eq += eqChars[Math.floor(Math.random() * eqChars.length)];
          }
          eqEl.textContent = eq;
        }

        if (!portraitBox.classList.contains("has-image")) {
          if (portraitHover) {
            portraitEl.textContent = basePortrait
              .split("")
              .map((ch) =>
                ch !== "\n" && ch !== " " && Math.random() < 0.14
                  ? SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
                  : ch
              )
              .join("");
          } else if (tick % 16 === 0) {
            const chars = basePortrait.split("");
            for (let k = 0; k < 4; k++) {
              const idx = Math.floor(Math.random() * chars.length);
              if (chars[idx] !== "\n" && chars[idx] !== " ") {
                chars[idx] = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              }
            }
            portraitEl.textContent = chars.join("");
            setTimeout(() => {
              if (!portraitHover && !portraitBox.classList.contains("has-image")) {
                portraitEl.textContent = basePortrait;
              }
            }, 110);
          }
        }

        if (visibleMap.about && hbEl) {
          hbOffset = (hbOffset + 1) % hbLen;
          hbEl.textContent = renderHeartbeat(hbOffset);
        }

        if (visibleMap.skills) {
          skillSpinners.forEach((el, i) => {
            el.textContent = LINE_SPINNER[(tick + i) % LINE_SPINNER.length];
          });
        }

        if (visibleMap.projects) {
          if (projEls.cloud) projEls.cloud.textContent = renderProjectCloud(projHoverSpeed.cloud ? tick * 2 : tick);
          if (projEls.telemetry) projEls.telemetry.textContent = renderProjectTelemetry(projHoverSpeed.telemetry ? tick * 2 : tick);
          if (projEls.neural) projEls.neural.textContent = renderProjectNeural(projHoverSpeed.neural ? tick * 2 : tick);
        }

        if (visibleMap.exploring) {
          expSpinners.forEach((el, i) => {
            el.textContent = BRAILLE_SPINNER[(tick + i * 2) % BRAILLE_SPINNER.length];
          });
          expBars.forEach((el, i) => {
            const width = 10;
            const pos = (tick + i * 3) % (width - 3);
            const bar = " ".repeat(pos) + "====" + " ".repeat(width - 4 - pos);
            el.textContent = `[${bar}]`;
          });
        }

        if (visibleMap.contact && radarEl) {
          radarEl.textContent = radarFrames[Math.floor(tick / 2) % radarFrames.length];
        }
      }, 150);
    }

    /* =========================================================================
       SCROLL EFFECTS
       ========================================================================= */
    function initScrollAnimations() {
      const eduCard = document.getElementById("education-card");
      const cgpaCounter = document.getElementById("cgpa-counter");
      const cgpaBar = document.getElementById("cgpa-ascii-bar");
      const gradBar = document.getElementById("grad-ascii-bar");

      function setFinalEducationMeters() {
        cgpaCounter.textContent = `${PORTFOLIO_DATA.education.cgpaValue} / ${PORTFOLIO_DATA.education.cgpaMax}`;
        cgpaBar.textContent = "[█████████░] 89%";
        gradBar.textContent = "[██████░░░░] 2028";
      }

      if (prefersReducedMotion) {
        setFinalEducationMeters();
      } else if (eduCard) {
        const eduObs = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              obs.unobserve(entry.target);
              let step = 0;
              const steps = 22;
              const target = PORTFOLIO_DATA.education.cgpaValue;
              const timer = setInterval(() => {
                step++;
                const val = ((target * step) / steps).toFixed(1);
                const pct = Math.round((val / 10) * 100);
                const filled = Math.round((pct / 100) * 10);
                cgpaCounter.textContent = `${val} / 10`;
                cgpaBar.textContent = `[${"█".repeat(filled)}${"░".repeat(10 - filled)}] ${pct}%`;

                const gradFilled = Math.min(6, Math.round((step / steps) * 6));
                gradBar.textContent = `[${"█".repeat(gradFilled)}${"░".repeat(10 - gradFilled)}] 2028`;

                if (step >= steps) {
                  clearInterval(timer);
                  setFinalEducationMeters();
                }
              }, 35);
            });
          },
          { threshold: 0.3 }
        );
        eduObs.observe(eduCard);
      }

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            if (el.classList.contains("decode-heading") && !el.dataset.decoded) {
              el.dataset.decoded = "1";
              scrambleElementText(el, el.dataset.text || el.textContent, 14);
            }
            if (el.classList.contains("ascii-divider") || el.classList.contains("reveal-item")) {
              el.classList.add("is-visible");
            }
            if (el.classList.contains("timeline-entry")) {
              el.classList.add("is-lit");
            }
          });
        },
        { threshold: 0.2 }
      );

      document
        .querySelectorAll(".decode-heading, .ascii-divider, .reveal-item, .timeline-entry")
        .forEach((el) => obs.observe(el));
    }

    /* =========================================================================
       NAVIGATION, ASCII SCROLL BAR, INTERACTIVE HOVERS & UPTIME CLOCK
       ========================================================================= */
    function initNavigationAndMicroInteractions() {
      const toggle = document.getElementById("nav-toggle");
      const navLinks = document.getElementById("nav-links");
      const links = Array.from(navLinks.querySelectorAll("a"));

      toggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "[CLOSE]" : "[MENU]";
      });

      links.forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.textContent = "[MENU]";
        });
        a.addEventListener("mouseenter", () => {
          scrambleElementText(a, a.dataset.label || a.textContent, 8);
        });
      });

      document.querySelectorAll(".decode-btn").forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
          scrambleElementText(btn, btn.dataset.text || btn.textContent, 10);
        });
      });
      document.querySelectorAll(".skill-tag").forEach((tag) => {
        tag.addEventListener("mouseenter", () => {
          scrambleElementText(tag, tag.dataset.text || tag.textContent, 8);
        });
      });

      const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
            }
          });
        },
        { rootMargin: "-28% 0px -60% 0px" }
      );
      sections.forEach((s) => navObs.observe(s));

      const scrollTrack = document.getElementById("ascii-scroll-track");
      function updateScrollBar() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 0;
        const width = 16;
        const pos = Math.round((pct / 100) * width);
        const filled = "=".repeat(Math.max(0, pos - 1));
        const head = pos > 0 ? ">" : "";
        const empty = "-".repeat(Math.max(0, width - pos));
        scrollTrack.textContent = `[${filled}${head}${empty}] ${pct}%`;
      }
      window.addEventListener("scroll", updateScrollBar, { passive: true });
      updateScrollBar();

      const uptimeEl = document.getElementById("footer-uptime");
      const startTime = Date.now();
      setInterval(() => {
        const sec = Math.floor((Date.now() - startTime) / 1000);
        const hh = String(Math.floor(sec / 3600)).padStart(2, "0");
        const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
        const ss = String(sec % 60).padStart(2, "0");
        if (uptimeEl) uptimeEl.textContent = `uptime ${hh}:${mm}:${ss}`;
      }, 1000);
    }

    /* =========================================================================
       RESUME MODAL WIRING
       ========================================================================= */
    function initResumeModal() {
      const resumeOverlay = document.getElementById("resume-modal-overlay");
      const openResume = (e) => {
        e.preventDefault();
        resumeOverlay.classList.add("is-open");
      };
      const closeResume = () => resumeOverlay.classList.remove("is-open");

      const heroResumeBtn = document.getElementById("hero-resume-btn");
      if (heroResumeBtn) heroResumeBtn.addEventListener("click", openResume);

      document.querySelectorAll('a[href="#resume-modal"]').forEach((a) => {
        a.removeAttribute("target");
        a.addEventListener("click", openResume);
      });

      document.getElementById("resume-close-btn").addEventListener("click", closeResume);
      document.getElementById("resume-print-btn").addEventListener("click", () => window.print());
      resumeOverlay.addEventListener("click", (e) => {
        if (e.target === resumeOverlay) closeResume();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeResume();
      });
    }

    /* =========================================================================
       OPTIONAL SECTION SCROLL SNAP / LOCK-IN
       ========================================================================= */
    function initScrollSnap() {
      const sections = Array.from(document.querySelectorAll("main > section"));
      const navBtn = document.getElementById("nav-snap-toggle");
      const footBtn = document.getElementById("footer-snap-toggle");
      const header = document.querySelector(".site-header");
      const resumeOverlay = document.getElementById("resume-modal-overlay");
      const bootOverlay = document.getElementById("boot-overlay");
      if (!sections.length) return;

      let snapEnabled = true;
      try {
        const savedSnap = localStorage.getItem("aryan_portfolio_snap");
        if (savedSnap !== null) snapEnabled = savedSnap === "1";
      } catch (e) { }

      let settleTimer = null;
      let snapUnlockTimer = null;
      let isAutoSnapping = false;
      let lastScrollY = window.scrollY;
      let lastScrollDir = 1;

      function getHeaderOffset() {
        return header ? header.getBoundingClientRect().height + 6 : 0;
      }

      function getSectionTargetY(idx) {
        if (idx <= 0) return 0;
        const rect = sections[idx].getBoundingClientRect();
        return Math.max(0, Math.round(window.scrollY + rect.top - getHeaderOffset()));
      }

      function isOverlayActive() {
        if (resumeOverlay && resumeOverlay.classList.contains("is-open")) return true;
        if (bootOverlay && !bootOverlay.classList.contains("is-hidden")) return true;
        return false;
      }

      function syncSnapUI() {
        const label = snapEnabled ? "[snap: on]" : "[snap: off]";
        document.documentElement.classList.toggle("snap-enabled", snapEnabled);
        [navBtn, footBtn].forEach((btn) => {
          if (!btn) return;
          btn.textContent = label;
          btn.classList.toggle("is-active", snapEnabled);
          btn.setAttribute("aria-pressed", String(snapEnabled));
        });
      }

      function toggleSnap() {
        snapEnabled = !snapEnabled;
        try {
          localStorage.setItem("aryan_portfolio_snap", snapEnabled ? "1" : "0");
        } catch (e) { }
        clearTimeout(settleTimer);
        clearTimeout(snapUnlockTimer);
        isAutoSnapping = false;
        syncSnapUI();
        showToast(snapEnabled ? "[SCROLL SNAP :: ON] (settles after scroll)" : "[SCROLL SNAP :: OFF]");
      }

      function cancelPendingSnap() {
        clearTimeout(settleTimer);
        clearTimeout(snapUnlockTimer);
        isAutoSnapping = false;
      }

      function settleToNearestSection() {
        if (!snapEnabled || isOverlayActive() || isAutoSnapping) return;

        const curY = window.scrollY;
        const lastTargetY = getSectionTargetY(sections.length - 1);
        // Leave footer scrolling untouched
        if (curY > lastTargetY + 40) return;

        const targets = sections.map((_, i) => getSectionTargetY(i));
        let prevIdx = 0;
        for (let i = 0; i < targets.length; i++) {
          if (targets[i] <= curY + 4) prevIdx = i;
          else break;
        }
        const nextIdx = Math.min(targets.length - 1, prevIdx + 1);
        const prevY = targets[prevIdx];
        const nextY = targets[nextIdx];

        // Already aligned with a section
        if (Math.abs(curY - prevY) < 16 || Math.abs(curY - nextY) < 16) {
          return;
        }

        // Do not fight scrolling inside a section taller than the viewport
        const secHeight = sections[prevIdx].getBoundingClientRect().height;
        if (secHeight > window.innerHeight - getHeaderOffset() + 40) {
          return;
        }

        const span = nextY - prevY;
        if (span <= 0) return;

        const progress = (curY - prevY) / span;
        const lockPoint = lastScrollDir >= 0 ? 0.35 : 0.65;
        const targetIdx = progress >= lockPoint ? nextIdx : prevIdx;
        const targetY = targets[targetIdx];

        isAutoSnapping = true;
        window.scrollTo({
          top: targetY,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });

        snapUnlockTimer = setTimeout(() => {
          isAutoSnapping = false;
        }, prefersReducedMotion ? 100 : 700);
      }

      // Immediately yield control whenever the user interacts
      ["wheel", "touchstart", "pointerdown", "keydown"].forEach((evt) => {
        window.addEventListener(
          evt,
          () => {
            if (isAutoSnapping) cancelPendingSnap();
            else clearTimeout(settleTimer);
          },
          { passive: true }
        );
      });

      // Let native scrolling finish naturally, then settle onto the section
      window.addEventListener(
        "scroll",
        () => {
          const curY = window.scrollY;
          if (curY !== lastScrollY) {
            lastScrollDir = curY > lastScrollY ? 1 : -1;
            lastScrollY = curY;
          }

          if (!snapEnabled || isOverlayActive() || isAutoSnapping) return;

          clearTimeout(settleTimer);
          settleTimer = setTimeout(settleToNearestSection, 180);
        },
        { passive: true }
      );

      if ("onscrollend" in window) {
        window.addEventListener(
          "scrollend",
          () => {
            if (!snapEnabled || isOverlayActive()) return;
            if (isAutoSnapping) {
              cancelPendingSnap();
              return;
            }
            clearTimeout(settleTimer);
            settleToNearestSection();
          },
          { passive: true }
        );
      }

      syncSnapUI();
      if (navBtn) navBtn.addEventListener("click", toggleSnap);
      if (footBtn) footBtn.addEventListener("click", toggleSnap);
    }

    /* =========================================================================
       INIT ON DOM READY
       ========================================================================= */
    window.addEventListener("DOMContentLoaded", () => {
      renderPortfolio();
      initColorTheme();
      initPortraitImage();
      initResumeModal();
      initAsciiMatrix();
      initNavigationAndMicroInteractions();
      initScrollSnap();
      initScrollAnimations();
      initAsciiWidgets();
      initBootSequence(false);

      if (!prefersReducedMotion) {
        scrambleElementText(document.getElementById("hero-name-text"), PORTFOLIO_DATA.profile.name, 14);
      }

      document.getElementById("replay-boot-btn").addEventListener("click", () => {
        initBootSequence(true);
      });
    });
