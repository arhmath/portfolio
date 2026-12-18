import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { animate, stagger, createSpring } from "animejs";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, DrawSVGPlugin, ScrambleTextPlugin);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

/* ================= 1. Navbar, Menu Mobile & Scroll Progress ================= */
const topbar = $(".topbar");
const mobileDialog = $<HTMLDialogElement>("#mobile-menu");
$("#menu-open").addEventListener("click", () => mobileDialog.showModal());
$("#menu-close").addEventListener("click", () => mobileDialog.close());
mobileDialog.addEventListener("click", (e) => { if (e.target === mobileDialog) mobileDialog.close(); });
$$(".mobile-nav-list a").forEach((a) => a.addEventListener("click", () => mobileDialog.close()));

const navLinks = $$<HTMLAnchorElement>("[data-nav-link]");
const setActiveNav = (id: string) =>
  navLinks.forEach((a) =>
    a.dataset.navLink === id ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")
  );

ScrollTrigger.create({
  start: 0,
  end: "max",
  onUpdate: (s) => {
    topbar.classList.toggle("is-scrolled", s.scroll() > 24);
    $(".scroll-progress i").style.transform = `scaleX(${s.progress.toFixed(4)})`;
  },
});

$$<HTMLElement>("main > section[id]").forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec,
    start: "top 45%",
    end: "bottom 45%",
    onToggle: (s) => { if (s.isActive) setActiveNav(sec.id); },
  });
});

const reduced = () => document.documentElement.classList.contains("calm");

/* ================= 3. Karya Pilihan: Panel Hover Ekspansi ================= */
const workPanels = $$<HTMLElement>("[data-work-panel]");
const workTriggers = $$<HTMLButtonElement>("[data-work-trigger]");
let activeWork = 0;

function expandWork(index: number) {
  if (index === activeWork && workPanels[index].classList.contains("is-expanded")) return;
  activeWork = index;
  workPanels.forEach((panel, i) => {
    const open = i === index;
    panel.classList.toggle("is-expanded", open);
    workTriggers[i].setAttribute("aria-expanded", String(open));
    if (open && !reduced()) {
      const items = $$(".work-thumb, .work-info, .work-foot", panel);
      animate(items, {
        opacity: [0, 1],
        translateY: [14, 0],
        delay: stagger(45, { start: 80 }),
        duration: 500,
        ease: "outExpo",
      });
    }
  });
}

workTriggers.forEach((btn, i) => {
  btn.addEventListener("click", () => expandWork(i));
});

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  workPanels.forEach((panel, i) => {
    panel.addEventListener("mouseenter", () => {
      if (window.innerWidth > 960) expandWork(i);
    });
  });
}

/* ================= 4. Tentang Saya: GSAP Flip Switcher + ScrambleText ================= */
const aboutTabs = $$<HTMLButtonElement>("[data-about-tab]");
const aboutPanels = $$<HTMLElement>("[data-about-panel]");
const flipIndicator = $<HTMLElement>("[data-flip-indicator]");
const aboutTag = $<HTMLElement>("[data-about-tag]");
let activeAbout = 0;

function positionIndicator(tab: HTMLElement, animateFlip: boolean) {
  const parent = tab.parentElement!;
  const pRect = parent.getBoundingClientRect();
  const tRect = tab.getBoundingClientRect();
  const state = animateFlip ? Flip.getState(flipIndicator) : null;
  flipIndicator.style.left = `${tRect.left - pRect.left}px`;
  flipIndicator.style.width = `${tRect.width}px`;
  if (state && !reduced()) {
    Flip.from(state, { duration: 0.45, ease: "power3.inOut" });
  }
}

function selectAbout(index: number, animateMotion = true) {
  if (index === activeAbout && !aboutPanels[index].hidden) return;
  activeAbout = index;
  const targetTab = aboutTabs[index];

  aboutTabs.forEach((tab, i) => {
    const on = i === index;
    tab.classList.toggle("is-active", on);
    tab.setAttribute("aria-selected", String(on));
  });
  positionIndicator(targetTab, animateMotion);

  const nextTag = targetTab.dataset.scrambleTag || "";
  if (animateMotion && !reduced()) {
    gsap.to(aboutTag, {
      duration: 0.6,
      scrambleText: { text: nextTag, chars: "UPPERCASE", speed: 0.5 },
      ease: "none",
    });
  } else {
    aboutTag.textContent = nextTag;
  }

  aboutPanels.forEach((panel, i) => {
    const on = i === index;
    panel.hidden = !on;
    panel.classList.toggle("is-active", on);
    if (on && animateMotion && !reduced()) {
      gsap.fromTo(
        panel.children,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power3.out" }
      );
    }
  });
}

aboutTabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectAbout(i, true));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (i + 1) % aboutTabs.length;
      aboutTabs[next].focus();
      selectAbout(next, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (i - 1 + aboutTabs.length) % aboutTabs.length;
      aboutTabs[prev].focus();
      selectAbout(prev, true);
    }
  });
});

positionIndicator(aboutTabs[0], false);
window.addEventListener("resize", () => positionIndicator(aboutTabs[activeAbout], false), { passive: true });

/* ================= 5. Arsip Sertifikat + Pop-up Lightbox ================= */
const certBtns = $$<HTMLButtonElement>("[data-cert-open]");
const certModal = $<HTMLDialogElement>("#cert-modal");
const certImg = $<HTMLImageElement>("#cert-modal-img");
const certPh = $<HTMLElement>("#cert-modal-ph");
const certPathEl = $<HTMLElement>("#cert-modal-path");
const certTitleEl = $<HTMLElement>("#cert-modal-title");
const certByEl = $<HTMLElement>("#cert-modal-by");
const certCounterEl = $<HTMLElement>("#cert-modal-counter");
let activeCert = 0;

function showCert(index: number) {
  if (!certBtns.length) return;
  activeCert = (index + certBtns.length) % certBtns.length;
  const btn = certBtns[activeCert];
  const title = btn.dataset.certTitle || "";
  const by = btn.dataset.certBy || "";
  const src = btn.dataset.certImg || "";

  certCounterEl.textContent = `${String(activeCert + 1).padStart(2, "0")} / ${String(certBtns.length).padStart(2, "0")}`;
  certTitleEl.textContent = title;
  certByEl.textContent = by;
  certPathEl.textContent = `public${src}`;

  certImg.hidden = true;
  certPh.hidden = false;
  certImg.alt = `Sertifikat ${title}`;
  certImg.onload = () => {
    certPh.hidden = true;
    certImg.hidden = false;
    if (!reduced()) {
      gsap.fromTo(certImg, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
    }
  };
  certImg.onerror = () => {
    certImg.hidden = true;
    certPh.hidden = false;
  };
  certImg.src = src;
}

certBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    showCert(i);
    if (!certModal.open) {
      certModal.showModal();
      if (!reduced()) {
        gsap.fromTo(certModal, { opacity: 0, y: 18, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" });
      }
    }
  });
});

$("#cert-modal-close").addEventListener("click", () => certModal.close());
certModal.addEventListener("click", (e) => { if (e.target === certModal) certModal.close(); });
$("#cert-prev").addEventListener("click", () => showCert(activeCert - 1));
$("#cert-next").addEventListener("click", () => showCert(activeCert + 1));
certModal.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { e.preventDefault(); showCert(activeCert - 1); }
  else if (e.key === "ArrowRight") { e.preventDefault(); showCert(activeCert + 1); }
});

const toggleMoreCerts = document.querySelector<HTMLButtonElement>("#cert-toggle-more");
if (toggleMoreCerts) {
  let expandedAll = false;
  const extraRows = $$<HTMLElement>("[data-cert-extra]");
  toggleMoreCerts.addEventListener("click", () => {
    expandedAll = !expandedAll;
    extraRows.forEach((row) => { row.hidden = !expandedAll; });
    toggleMoreCerts.setAttribute("aria-expanded", String(expandedAll));
    toggleMoreCerts.textContent = expandedAll ? "Ringkas daftar" : `Tampilkan semua (${certBtns.length} sertifikat)`;
    ScrollTrigger.refresh();
  });
}

/* ================= 5c. Formulir Kontak Langsung ================= */
const contactForm = $<HTMLFormElement>("#contact-form");
const contactStatus = $<HTMLElement>("#contact-status");
const submitBtn = $<HTMLButtonElement>(".btn-submit", contactForm);
const submitLabel = $("span", submitBtn);

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nameEl = $<HTMLInputElement>("#contact-name");
  const msgEl = $<HTMLTextAreaElement>("#contact-msg");
  const name = nameEl.value.trim();
  const message = msgEl.value.trim();
  const targetEmail = contactForm.dataset.email || "arhamathillah13@gmail.com";

  if (!name || !message) {
    contactStatus.textContent = "Isi nama dan pesan terlebih dahulu sebelum mengirim.";
    contactStatus.classList.add("is-error");
    contactStatus.hidden = false;
    (!name ? nameEl : msgEl).focus();
    return;
  }

  submitBtn.disabled = true;
  submitLabel.textContent = "Mengirim...";
  contactStatus.classList.remove("is-error");
  contactStatus.textContent = "Sedang mengirim pesan...";
  contactStatus.hidden = false;

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        message,
        _subject: `Pesan Portofolio dari ${name}`,
        _template: "table",
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === "false") throw new Error(data.message || "Gagal mengirim");

    contactStatus.textContent = "Pesan terkirim ke email Arham. Terima kasih!";
    contactForm.reset();
  } catch {
    contactStatus.classList.add("is-error");
    contactStatus.textContent = `Gagal mengirim langsung. Silakan cek koneksi atau hubungi ${targetEmail}.`;
  } finally {
    submitBtn.disabled = false;
    submitLabel.textContent = "Kirim ke Email";
  }
});

/* ================= 6. Koreografi GSAP + Anime.js ================= */
function initChoreography() {
  // Hero: SplitText + kolase spring (Anime.js)
  const heroSplit = SplitText.create("#hero-title", { type: "lines,words", mask: "lines" });
  gsap.from(heroSplit.words, {
    yPercent: 110,
    duration: 0.95,
    stagger: 0.055,
    ease: "expo.out",
  });
  gsap.from(".hero-reveal", {
    y: 22,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    delay: 0.22,
    ease: "power3.out",
  });

  animate($$(".hero-collage > *"), {
    opacity: [0, 1],
    scale: [0.9, 1],
    translateY: [26, 0],
    delay: stagger(70, { start: 160 }),
    ease: createSpring({ stiffness: 200, damping: 16 }),
  });

  // Gerak bentuk kolase tetap hidup lembut + paralaks 3D kursor (GSAP quickTo + Anime.js)
  $$<HTMLElement>('[data-kinetic="float"]').forEach((el, i) => {
    animate(el, {
      translateY: [0, i % 2 === 0 ? -10 : 10],
      rotate: [0, i % 2 === 0 ? 3 : -3],
      duration: 2800 + i * 450,
      alternate: true,
      loop: true,
      ease: "inOutSine",
    });
  });

  $$<HTMLElement>('[data-kinetic="spin"]').forEach((el, i) => {
    animate(el, {
      rotate: i % 2 === 0 ? [0, 360] : [360, 0],
      duration: 18000 + i * 4000,
      loop: true,
      ease: "linear",
    });
  });

  animate($$(".shape-wave rect"), {
    scaleY: [0.55, 1.15],
    transformOrigin: "50% 50%",
    delay: stagger(90, { start: 250 }),
    duration: 650,
    alternate: true,
    loop: true,
    ease: "inOutSine",
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const heroEl = $(".hero");
    const portrait = $(".collage-portrait");
    const rotX = gsap.quickTo(portrait, "rotationX", { duration: 0.7, ease: "power3.out" });
    const rotY = gsap.quickTo(portrait, "rotationY", { duration: 0.7, ease: "power3.out" });
    const depthLayers = $$<HTMLElement>("[data-parallax]").map((el) => ({
      d: Number(el.dataset.parallax || 0),
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
    }));

    heroEl.addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      rotY(nx * 10);
      rotX(-ny * 8);
      depthLayers.forEach((l) => {
        l.x(-nx * l.d * 1.1);
        l.y(-ny * l.d * 0.8);
      });
    }, { passive: true });

    heroEl.addEventListener("pointerleave", () => {
      rotX(0);
      rotY(0);
      depthLayers.forEach((l) => { l.x(0); l.y(0); });
    }, { passive: true });
  }

  $$<HTMLElement>("[data-parallax]").forEach((el) => {
    const depth = Number(el.dataset.parallax || 0);
    gsap.to(el, {
      yPercent: depth * -0.45,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
    });
  });

  // Judul tiap bagian: SplitText mask reveal yang bersih
  $$("main section:not(#atas) h2").forEach((heading) => {
    const split = SplitText.create(heading, { type: "words", mask: "words" });
    gsap.from(split.words, {
      yPercent: 108,
      duration: 0.85,
      stagger: 0.045,
      ease: "expo.out",
      scrollTrigger: { trigger: heading, start: "top 88%", once: true },
    });
  });

  // Karya: panel muncul bergelombang halus
  gsap.from(".work-panel", {
    y: 36,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: { trigger: ".showcase", start: "top 84%", once: true },
  });

  // Tentang Saya: Pita tipografi berjalan mulus + akselerasi saat scroll
  const ribbonTween = gsap.to("[data-ribbon]", {
    xPercent: -50,
    duration: 24,
    ease: "none",
    repeat: -1,
  });
  ScrollTrigger.create({
    trigger: ".about",
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      const boost = 1 + Math.min(3.5, Math.abs(self.getVelocity()) / 600);
      gsap.to(ribbonTween, { timeScale: boost, duration: 0.25, overwrite: "auto" });
      gsap.to(ribbonTween, { timeScale: 1, duration: 0.8, delay: 0.15, overwrite: false });
    },
  });

  // Potret Tentang: GSAP clip-path buka tirai + zoom halus + DrawSVG garis tanda tangan
  const photoFrame = $("[data-photo-reveal]");
  const photoImg = $("img", photoFrame);
  gsap.timeline({
    scrollTrigger: { trigger: photoFrame, start: "top 82%", once: true },
  })
    .fromTo(
      photoFrame,
      { clipPath: "inset(14% 0% 14% 0% round 26px)", opacity: 0.3 },
      { clipPath: "inset(0% 0% 0% 0% round 26px)", opacity: 1, duration: 1.05, ease: "expo.out" }
    )
    .from(photoImg, { scale: 1.32, duration: 1.15, ease: "power3.out" }, 0)
    .from(".sig-path", { drawSVG: "0%", duration: 1.1, ease: "power2.inOut" }, 0.35);

  // Dossier kanan masuk bertahap + angka fakta nyata
  gsap.from(".about-dossier > *", {
    y: 24,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: { trigger: ".about-dossier", start: "top 82%", once: true },
  });

  $$<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count || 0);
    const counter = { val: 0 };
    gsap.to(counter, {
      val: target,
      duration: 1.0,
      ease: "power2.out",
      scrollTrigger: { trigger: ".dossier-metrics", start: "top 88%", once: true },
      onUpdate: () => { el.textContent = String(Math.round(counter.val)).padStart(2, "0"); },
    });
  });

  // Keahlian: 4 kartu pilar masuk rapi lalu bersihkan transform agar hover CSS simetris
  gsap.from(".pillar-card", {
    y: 22,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: ".pillar-cards", start: "top 88%", once: true },
  });

  // Spotlight lokal & kursor bulat kustom (khusus desktop pointer-fine)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const orb = $(".cursor-orb");
    document.documentElement.classList.add("has-cursor");
    const orbX = gsap.quickTo(orb, "left", { duration: 0.18, ease: "power3.out" });
    const orbY = gsap.quickTo(orb, "top", { duration: 0.18, ease: "power3.out" });

    addEventListener("pointermove", (e) => {
      orb.classList.add("is-visible");
      orbX(e.clientX);
      orbY(e.clientY);
    }, { passive: true });
    document.addEventListener("mouseleave", () => orb.classList.remove("is-visible"));

    $$<HTMLElement>(".pillar-card").forEach((card) => {
      card.addEventListener("pointerenter", () => orb.classList.add("is-card"));
      card.addEventListener("pointerleave", () => orb.classList.remove("is-card"));
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }, { passive: true });
    });

    $$<HTMLElement>("a, button, .work-panel, .cert-row").forEach((el) => {
      el.addEventListener("pointerenter", () => orb.classList.add("is-link"));
      el.addEventListener("pointerleave", () => orb.classList.remove("is-link"));
    });
  }

  $$<HTMLElement>("[data-tech-marquee]").forEach((track, i) => {
    const dir = track.dataset.techMarquee;
    const dur = 26 + i * 4;
    const tween = dir === "right"
      ? gsap.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: dur, ease: "none", repeat: -1 })
      : gsap.to(track, { xPercent: -50, duration: dur, ease: "none", repeat: -1 });

    const viewport = track.parentElement!;
    viewport.addEventListener("pointerenter", () => gsap.to(tween, { timeScale: 0.18, duration: 0.4 }));
    viewport.addEventListener("pointerleave", () => gsap.to(tween, { timeScale: 1, duration: 0.5 }));
  });

  // Pengalaman: garis waktu tergambar mengikuti scroll
  gsap.to(".timeline-fill", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: { trigger: ".timeline", start: "top 72%", end: "bottom 65%", scrub: 0.6 },
  });
  $$(".timeline-item").forEach((item) => {
    gsap.from(item, {
      y: 26,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: { trigger: item, start: "top 86%", once: true },
    });
  });

  // Sertifikat & banner kontak
  gsap.from(".cert-row-wrap:not([hidden])", {
    y: 22,
    opacity: 0,
    duration: 0.65,
    stagger: 0.07,
    ease: "power3.out",
    scrollTrigger: { trigger: ".cert-archive", start: "top 86%", once: true },
  });
  gsap.from(".contact-banner", {
    y: 36,
    scale: 0.98,
    opacity: 0,
    duration: 0.85,
    ease: "power3.out",
    scrollTrigger: { trigger: ".contact-banner", start: "top 86%", once: true },
  });
  gsap.from(".contact-form .field, .contact-form .btn-submit", {
    y: 18,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: { trigger: ".contact-form", start: "top 86%", once: true },
  });
  gsap.from(".site-footer .footer-inner", {
    y: 18,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    scrollTrigger: { trigger: ".site-footer", start: "top 95%", once: true },
  });
}

const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  document.documentElement.classList.remove("calm");
  initChoreography();
});

mm.add("(prefers-reduced-motion: reduce)", () => {
  document.documentElement.classList.add("calm");
});

document.fonts?.ready.then(() => {
  positionIndicator(aboutTabs[activeAbout], false);
  ScrollTrigger.refresh();
});
addEventListener("load", () => {
  positionIndicator(aboutTabs[activeAbout], false);
  ScrollTrigger.refresh();
});
