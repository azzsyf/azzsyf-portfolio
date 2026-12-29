(() => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  // ---------------------------------------------------------------------------
  // Translations (ID / EN)
  // ---------------------------------------------------------------------------
  const translations = {
    id: {
      "nav.about": "Tentang",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.skills": "Keahlian",
      "nav.contact": "Kontak",
      "hero.status": "Tersedia untuk proyek & kolaborasi",
      "hero.greeting": "Halo, saya",
      "hero.role": "Full-Stack Web Developer di <strong>PT Dimensi Jaringan Bersinar (Upaznet)</strong> &amp; Pendiri <strong>ZADEV.ID</strong>",
      "hero.desc":
        "Membangun ekosistem sistem produksi untuk perusahaan ISP — meliputi <strong>Presensi</strong>, <strong>Billing</strong>, <strong>Cloudmin</strong>, <strong>Wadesk Omnichannel</strong>, dan <strong>APK MyUpaz</strong> — serta produk web modern dan bot <strong>AI Telegram</strong> berbasis <strong>Laravel</strong>, <strong>TypeScript</strong>, dan <strong>Vercel AI SDK</strong>.",
      "hero.ctaPrimary": "Lihat Proyek",
      "hero.ctaSecondary": "Profil GitHub",
      "profile.tagline": "Web & Digital Studio",
      "stats.projects": "Proyek",
      "stats.isp": "Sistem ISP",
      "stats.since": "GitHub Sejak",
      "exp.kicker": "PENGALAMAN KERJA",
      "exp.title": "Membangun sistem inti di industri ISP",
      "exp.present": "Sekarang",
      "exp.current": "Aktif",
      "exp.role": "Full-Stack Web & Application Developer",
      "exp.summary":
        "Berperan aktif dalam pengembangan dan pemeliharaan ekosistem aplikasi internal maupun layanan pelanggan perusahaan penyedia layanan internet (ISP) Upaznet — mencakup sistem operasional SDM, penagihan, digitalisasi dokumen, omnichannel WhatsApp helpdesk, hingga aplikasi mobile pelanggan.",
      "exp.h1": "<strong>Sistem Website Presensi</strong> — Manajemen kehadiran karyawan berbasis Laravel 12, Livewire 3, RBAC, Google OAuth & Calendar, serta export PDF/Excel.",
      "exp.h2": "<strong>Sistem Billing ISP</strong> — Pengelolaan tagihan, siklus pembayaran, dan administrasi pelanggan layanan internet.",
      "exp.h3": "<strong>Cloudmin</strong> — Platform digitalisasi berkas & manajemen arsip dokumen operasional perusahaan.",
      "exp.h4": "<strong>Wadesk</strong> — Aplikasi web omnichannel untuk WhatsApp Helpdesk guna mempercepat penanganan tiket & layanan pelanggan.",
      "exp.h5": "<strong>APK MyUpaz</strong> — Aplikasi mobile pelanggan Upaznet untuk akses informasi layanan, tagihan, dan bantuan secara mandiri.",
      "about.kicker": "TENTANG SAYA",
      "about.title": "Mengubah ide menjadi pengalaman web yang nyata",
      "about.desc":
        "Berfokus pada pengembangan website modern yang memadukan desain visual yang rapi, performa cepat, dan otomasi berbasis AI.",
      "about.p1Title": "AI & Otomasi Serverless",
      "about.p1Desc":
        "Mengintegrasikan LLM (Gemini) lewat Vercel AI SDK, bot Telegram (grammY), dan webhook serverless untuk otomatisasi pembuatan hingga deployment website langsung dari chat.",
      "about.p2Title": "Full-Stack Web & Studio",
      "about.p2Desc":
        "Membangun platform bisnis dan profil studio digital menggunakan Laravel, Blade, PHP, dan containerization (Docker) yang siap dideploy ke cloud modern.",
      "about.p3Title": "Frontend & Landing Page",
      "about.p3Desc":
        "Merancang landing page UMKM, company profile, dan katalog produk modern dengan tipografi rapi, tampilan responsif di semua perangkat, dan performa ringan.",
      "projects.kicker": "PROYEK PILIHAN",
      "projects.title": "Karya Enterprise (ISP) & Open-Source",
      "filter.all": "Semua",
      "filter.enterprise": "Enterprise (ISP)",
      "filter.ai": "AI & Bot",
      "filter.fullstack": "Full-Stack",
      "filter.frontend": "Frontend",
      "projects.privateBadge": "🔒 Internal ISP · Private Repo",
      "proj.wadesk":
        "Platform web omnichannel untuk WhatsApp Helpdesk perusahaan ISP Upaznet. Memungkinkan tim CS & NOC mengelola pesan pelanggan secara terpusat, kolaborasi multi-agent, dan eskalasi tiket gangguan lebih cepat.",
      "proj.cloudmin":
        "Sistem digitalisasi berkas dan manajemen arsip elektronik untuk mendukung operasional tanpa kertas di PT Dimensi Jaringan Bersinar, memudahkan pencarian, pengelompokan, dan kontrol akses dokumen.",
      "proj.billing":
        "Sistem penagihan dan manajemen layanan pelanggan ISP untuk otomatisasi pembuatan invoice bulanan, pemantauan status pembayaran, manajemen paket internet, dan pelaporan keuangan operasional.",
      "proj.myupaz":
        "Aplikasi mobile pelanggan ISP Upaznet (APK Android) beserta layanan backend-nya untuk memudahkan pelanggan memantau status koneksi internet, melihat & membayar tagihan, serta mengajukan bantuan teknis.",
      "proj.telebot":
        "Bot Telegram berbasis AI untuk membuat website responsif langsung dari prompt chat menggunakan Vercel AI SDK (Gemini), lengkap dengan fitur revisi (/revisi) dan auto-deploy 24 jam ke Vercel Serverless Webhook.",
      "proj.zadev":
        "Website agensi dan studio digital yang dibangun dengan Laravel & Blade. Menampilkan layanan pembuatan website bisnis, landing page, toko online, branding digital, serta konfigurasi Dockerfile untuk Vercel.",
      "proj.presensi":
        "Aplikasi manajemen presensi & kehadiran berskala produksi menggunakan Laravel 12, Livewire 3 + Volt, Spatie Permission (RBAC), Google OAuth & Calendar, export laporan PDF/Excel, AWS S3, Redis, serta Docker.",
      "proj.majumapan":
        "Landing page toko bunga modern untuk menampilkan katalog buket bunga segar untuk hadiah, ulang tahun, wisuda, dan pernikahan dengan desain lembut yang responsif dan ringan.",
      "projects.liveDemo": "Live Demo",
      "projects.sourceCode": "Kode Sumber",
      "projects.viewRepo": "Lihat Repositori",
      "projects.preview": "Lihat Preview",
      "preview.zoom": "Perbesar",
      "skills.kicker": "KEAHLIAN & TEKNOLOGI",
      "skills.title": "Tech stack yang digunakan di produksi",
      "skills.languages": "Bahasa Pemrograman",
      "skills.frameworks": "Framework & Library",
      "skills.infra": "Cloud, Deploy & Tools",
      "skills.breakdownTitle": "Distribusi Bahasa GitHub",
      "skills.breakdownSub":
        "Berdasarkan total baris kode publik di repositori <code>github.com/azzsyf</code>.",
      "timeline.kicker": "PERJALANAN",
      "timeline.title": "Jejak karya & rilis terbaru",
      "timeline.t0Title": "PT Dimensi Jaringan Bersinar (Upaznet ISP)",
      "timeline.t0Intro": "Terlibat dalam pengembangan ekosistem sistem ISP Upaznet:",
      "timeline.t0p1": "<strong>Sistem Presensi</strong> — Manajemen kehadiran karyawan berbasis Laravel 12, Livewire 3, RBAC, Google OAuth &amp; Calendar, serta export PDF/Excel.",
      "timeline.t0p2": "<strong>CustPanel (Billing ISP)</strong> — Sistem penagihan bulanan, manajemen pelanggan, pembayaran Winpay QRIS, dan peta jaringan FTTH.",
      "timeline.t0p3": "<strong>Cloudmin</strong> — Digitalisasi berkas operasional, pengajuan FPD/FPP/RAB, alur approval, serta monitoring kasbon &amp; stok.",
      "timeline.t0p4": "<strong>Wadesk</strong> — Web omnichannel WhatsApp Helpdesk multi-cabang lengkap dengan aturan balasan otomatis berbasis AI.",
      "timeline.t0p5": "<strong>APK MyUpaz</strong> — Aplikasi mobile pelanggan untuk memantau status layanan internet, tagihan, dan bantuan teknis.",
      "timeline.t1":
        "Merilis bot Telegram TypeScript dengan Vercel AI SDK (Gemini) dan Vercel Serverless Webhook yang mampu membuat dan men-deploy website otomatis langsung dari chat.",
      "timeline.t2":
        "Membangun platform studio digital berbasis Laravel & Blade lengkap dengan konfigurasi Docker untuk layanan pembuatan website bisnis dan branding.",
      "timeline.t3Title": "Bloom & Petal — Landing Page UMKM",
      "timeline.t3":
        "Meluncurkan landing page toko bunga Bloom & Petal dengan desain responsif yang ringan dan di-publish secara live melalui GitHub Pages.",
      "timeline.t4Title": "Bergabung di GitHub (@azzsyf)",
      "timeline.t4":
        "Memulai perjalanan open-source dan eksplorasi pengembangan web modern di GitHub.",
      "contact.kicker": "MARI BERKOLABORASI",
      "contact.title": "Punya ide website atau bot AI?",
      "contact.desc":
        "Terbuka untuk pembuatan website bisnis, landing page, aplikasi Laravel, maupun integrasi AI & bot otomatis. Hubungi saya langsung melalui GitHub atau Gmail di bawah ini.",
      "footer.rights": "Dibuat dengan kode yang bersih.",
      "footer.top": "Kembali ke atas ↑",
    },
    en: {
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "hero.status": "Available for projects & collaboration",
      "hero.greeting": "Hi, I'm",
      "hero.role": "Full-Stack Web Developer at <strong>PT Dimensi Jaringan Bersinar (Upaznet)</strong> &amp; Founder of <strong>ZADEV.ID</strong>",
      "hero.desc":
        "Building production systems for an ISP company — including <strong>Attendance</strong>, <strong>ISP Billing</strong>, <strong>Cloudmin</strong>, <strong>Wadesk Omnichannel</strong>, and <strong>MyUpaz APK</strong> — alongside modern web products and <strong>AI Telegram bots</strong> with <strong>Laravel</strong>, <strong>TypeScript</strong>, and <strong>Vercel AI SDK</strong>.",
      "hero.ctaPrimary": "Explore Projects",
      "hero.ctaSecondary": "GitHub Profile",
      "profile.tagline": "Web & Digital Studio",
      "stats.projects": "Projects",
      "stats.isp": "ISP Systems",
      "stats.since": "GitHub Since",
      "exp.kicker": "WORK EXPERIENCE",
      "exp.title": "Building core systems in the ISP industry",
      "exp.present": "Present",
      "exp.current": "Active",
      "exp.role": "Full-Stack Web & Application Developer",
      "exp.summary":
        "Actively building and maintaining internal operational systems and customer-facing applications for Upaznet (PT Dimensi Jaringan Bersinar), spanning HR attendance, ISP billing, document digitization, WhatsApp omnichannel helpdesk, and a customer mobile app.",
      "exp.h1": "<strong>Attendance Web System</strong> — Employee attendance platform built with Laravel 12, Livewire 3, RBAC, Google OAuth & Calendar, plus PDF/Excel exports.",
      "exp.h2": "<strong>ISP Billing System</strong> — Subscription invoicing, billing cycles, and internet customer administration.",
      "exp.h3": "<strong>Cloudmin</strong> — Digital document archiving and paperless operational file management.",
      "exp.h4": "<strong>Wadesk</strong> — Omnichannel web platform for WhatsApp Helpdesk to streamline customer support and ticket resolution.",
      "exp.h5": "<strong>MyUpaz APK</strong> — Android customer mobile app for checking internet status, bills, and self-service support.",
      "about.kicker": "ABOUT ME",
      "about.title": "Turning ideas into real web experiences",
      "about.desc":
        "Focused on modern web development that blends clean visual design, fast performance, and AI-powered automation.",
      "about.p1Title": "AI & Serverless Automation",
      "about.p1Desc":
        "Integrating LLMs (Gemini) via Vercel AI SDK, Telegram bots (grammY), and serverless webhooks to automate website generation and deployment directly from chat.",
      "about.p2Title": "Full-Stack Web & Studio",
      "about.p2Desc":
        "Building business platforms and digital studio websites using Laravel, Blade, PHP, and containerization (Docker) ready for modern cloud deployments.",
      "about.p3Title": "Frontend & Landing Pages",
      "about.p3Desc":
        "Crafting SMB landing pages, company profiles, and modern product catalogs with crisp typography, full responsiveness across devices, and lightweight performance.",
      "projects.kicker": "FEATURED PROJECTS",
      "projects.title": "Enterprise (ISP) & Open-Source Work",
      "filter.all": "All",
      "filter.enterprise": "Enterprise (ISP)",
      "filter.ai": "AI & Bot",
      "filter.fullstack": "Full-Stack",
      "filter.frontend": "Frontend",
      "projects.privateBadge": "🔒 Internal ISP · Private Repo",
      "proj.wadesk":
        "Omnichannel web platform for Upaznet's WhatsApp Helpdesk. Enables CS & NOC teams to centralize customer conversations, collaborate across multiple agents, and resolve support tickets faster.",
      "proj.cloudmin":
        "Document digitization and electronic archiving system supporting paperless operations at PT Dimensi Jaringan Bersinar, streamlining search, categorization, and access control.",
      "proj.billing":
        "ISP billing and subscriber management system automating monthly invoicing, payment tracking, internet plan administration, and operational financial reporting.",
      "proj.myupaz":
        "Android customer mobile app (MyUpaz APK) and backend services enabling Upaznet subscribers to check service status, view and pay bills, and request technical support.",
      "proj.telebot":
        "AI-powered Telegram bot that generates responsive websites directly from chat prompts using Vercel AI SDK (Gemini), complete with live revisions (/revisi) and 24/7 Vercel Serverless Webhook auto-deploy.",
      "proj.zadev":
        "Digital agency and web studio platform built with Laravel & Blade. Showcases business website services, landing pages, online stores, digital branding, and a Vercel-ready Dockerfile.",
      "proj.presensi":
        "Production-scale attendance & HR management system built with Laravel 12, Livewire 3 + Volt, Spatie Permission (RBAC), Google OAuth & Calendar, PDF/Excel reporting, AWS S3, Redis, and Docker.",
      "proj.majumapan":
        "Modern flower shop landing page showcasing fresh bouquet collections for gifts, birthdays, graduations, and weddings with a soft, lightweight responsive design.",
      "projects.liveDemo": "Live Demo",
      "projects.sourceCode": "Source Code",
      "projects.viewRepo": "View Repository",
      "projects.preview": "View Preview",
      "preview.zoom": "Zoom",
      "skills.kicker": "SKILLS & STACK",
      "skills.title": "Technologies shipped in production",
      "skills.languages": "Programming Languages",
      "skills.frameworks": "Frameworks & Libraries",
      "skills.infra": "Cloud, Deploy & Tools",
      "skills.breakdownTitle": "GitHub Language Breakdown",
      "skills.breakdownSub":
        "Based on public code volume across <code>github.com/azzsyf</code> repositories.",
      "timeline.kicker": "JOURNEY",
      "timeline.title": "Recent milestones & releases",
      "timeline.t0Title": "PT Dimensi Jaringan Bersinar (Upaznet ISP)",
      "timeline.t0Intro": "Contributing to the Upaznet ISP production ecosystem:",
      "timeline.t0p1": "<strong>Attendance System</strong> — Employee attendance platform built with Laravel 12, Livewire 3, RBAC, Google OAuth &amp; Calendar, plus PDF/Excel exports.",
      "timeline.t0p2": "<strong>CustPanel (ISP Billing)</strong> — Monthly invoicing, subscriber management, Winpay QRIS payments, and FTTH network mapping.",
      "timeline.t0p3": "<strong>Cloudmin</strong> — Operational document digitization, FPD/FPP/RAB submissions, approval flows, plus cash advance &amp; stock monitoring.",
      "timeline.t0p4": "<strong>Wadesk</strong> — Multi-branch WhatsApp Omnichannel Helpdesk web app with AI-powered auto-reply rules.",
      "timeline.t0p5": "<strong>MyUpaz APK</strong> — Customer mobile app to check internet connection status, bills, and technical support.",
      "timeline.t1":
        "Released a TypeScript Telegram bot powered by Vercel AI SDK (Gemini) and Vercel Serverless Webhooks to build and deploy websites straight from chat.",
      "timeline.t2":
        "Built the ZADEV.ID digital studio platform with Laravel & Blade, complete with Docker configuration for business websites and digital branding.",
      "timeline.t3Title": "Bloom & Petal — Florist Landing Page",
      "timeline.t3":
        "Launched the Bloom & Petal flower shop landing page with a lightweight responsive design hosted live on GitHub Pages.",
      "timeline.t4Title": "Joined GitHub (@azzsyf)",
      "timeline.t4":
        "Started sharing open-source work and exploring modern web development on GitHub.",
      "contact.kicker": "LET'S COLLABORATE",
      "contact.title": "Have a web or AI bot idea?",
      "contact.desc":
        "Open for business websites, landing pages, Laravel apps, and AI/bot automation projects. Reach out directly via GitHub or Gmail below.",
      "footer.rights": "Crafted with clean code.",
      "footer.top": "Back to top ↑",
    },
  };

  let currentLang = localStorage.getItem("azzsyf-lang") || "id";

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("azzsyf-lang", lang);
    html.setAttribute("lang", lang);
    langLabel.textContent = lang.toUpperCase();

    const dict = translations[lang] || translations.id;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Theme Toggle
  // ---------------------------------------------------------------------------
  const savedTheme = localStorage.getItem("azzsyf-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  themeToggle.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("azzsyf-theme", next);
  });

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "id" ? "en" : "id");
  });

  // ---------------------------------------------------------------------------
  // Mobile Menu
  // ---------------------------------------------------------------------------
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });

  // ---------------------------------------------------------------------------
  // Project Category Filter
  // ---------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Project Screenshot Gallery & Lightbox
  // ---------------------------------------------------------------------------
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxThumbs = document.getElementById("lightboxThumbs");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxClose = document.getElementById("lightboxClose");

  const galleries = new Map();
  let activeLightboxSlides = [];
  let activeLightboxIndex = 0;

  function getSlideCaption(imgEl) {
    return currentLang === "en"
      ? imgEl.dataset.captionEn || imgEl.alt
      : imgEl.dataset.captionId || imgEl.alt;
  }

  function getSlideLabel(imgEl, idx) {
    return currentLang === "en"
      ? imgEl.dataset.labelEn || `Slide ${idx + 1}`
      : imgEl.dataset.labelId || `Slide ${idx + 1}`;
  }

  function renderLightboxSlide(index) {
    if (!activeLightboxSlides.length) return;
    activeLightboxIndex = (index + activeLightboxSlides.length) % activeLightboxSlides.length;
    const current = activeLightboxSlides[activeLightboxIndex];

    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    lightboxCaption.textContent = getSlideCaption(current);
    lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxSlides.length}`;

    lightboxThumbs.querySelectorAll(".lightbox-thumb").forEach((thumb, idx) => {
      thumb.classList.toggle("active", idx === activeLightboxIndex);
    });
  }

  function openLightbox(galleryId, startIndex = 0) {
    const gallery = galleries.get(galleryId);
    if (!gallery || !lightbox) return;

    activeLightboxSlides = gallery.imgs;
    lightboxThumbs.innerHTML = "";
    activeLightboxSlides.forEach((imgEl, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lightbox-thumb";
      btn.innerHTML = `<img src="${imgEl.src}" alt="" /><span>${getSlideLabel(imgEl, idx)}</span>`;
      btn.addEventListener("click", () => renderLightboxSlide(idx));
      lightboxThumbs.appendChild(btn);
    });

    renderLightboxSlide(startIndex);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".preview-gallery").forEach((galleryEl) => {
    const galleryId = galleryEl.dataset.gallery;
    const imgs = Array.from(galleryEl.querySelectorAll(".gallery-img"));
    const dots = Array.from(galleryEl.querySelectorAll(".gallery-dot"));
    const stage = galleryEl.querySelector(".gallery-stage");
    const prevBtn = galleryEl.querySelector(".gallery-prev");
    const nextBtn = galleryEl.querySelector(".gallery-next");
    let currentIndex = 0;

    function showSlide(index) {
      currentIndex = (index + imgs.length) % imgs.length;
      imgs.forEach((img, idx) => img.classList.toggle("active", idx === currentIndex));
      dots.forEach((dot, idx) => dot.classList.toggle("active", idx === currentIndex));
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showSlide(currentIndex + 1);
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        showSlide(Number(dot.dataset.slide) || 0);
      });
    });

    if (stage) {
      stage.addEventListener("click", () => openLightbox(galleryId, currentIndex));
      stage.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(galleryId, currentIndex);
        }
      });
    }

    galleries.set(galleryId, { imgs, getCurrentIndex: () => currentIndex });
  });

  document.querySelectorAll("[data-open-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openGallery;
      const g = galleries.get(id);
      openLightbox(id, g ? g.getCurrentIndex() : 0);
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightboxSlide(activeLightboxIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightboxSlide(activeLightboxIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightboxSlide(activeLightboxIndex - 1);
      if (e.key === "ArrowRight") renderLightboxSlide(activeLightboxIndex + 1);
    });
  }

  // ---------------------------------------------------------------------------
  // Scroll Reveal
  // ---------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // ---------------------------------------------------------------------------
  // Live GitHub Sync (progressive enhancement; falls back cleanly if offline)
  // ---------------------------------------------------------------------------
  async function syncGitHubProfile() {
    try {
      const res = await fetch("https://api.github.com/users/azzsyf", {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return;
      const user = await res.json();

      if (typeof user.public_repos === "number") {
        const statRepos = document.getElementById("statRepos");
        if (statRepos) statRepos.textContent = String(user.public_repos);
      }
      if (user.created_at) {
        const statSince = document.getElementById("statSince");
        if (statSince) statSince.textContent = String(new Date(user.created_at).getFullYear());
      }
      if (user.avatar_url) {
        const avatar = document.getElementById("ghAvatar");
        if (avatar) avatar.src = user.avatar_url;
      }
    } catch {
      // Offline or rate-limited — static fallback already rendered
    }
  }

  // Init
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLanguage(currentLang);
  syncGitHubProfile();
})();
