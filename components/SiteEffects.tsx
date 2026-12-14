"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * All site interactions (ported from the template's main.js, no external libraries).
 * Runs again after every client-side navigation and cleans up after itself.
 */

/** Set to true after adding the .mp4 files to public/assets/video. Until then the posters show. */
const USE_VIDEOS = false;

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
  Array.from(c.querySelectorAll<T>(s));

let cookieInitDone = false;

export default function SiteEffects() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ac = new AbortController();
    const signal = ac.signal;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    const observers: IntersectionObserver[] = [];
    let raf = 0;

    /* ---------- Page wipe on internal links ---------- */
    const wipe = $(".wipe");
    wipe?.classList.remove("on");
    window.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
        if (!a || !wipe || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const href = a.getAttribute("href") || "";
        if (!href.startsWith("/") || href.startsWith("//") || a.target === "_blank") return;
        if (href.startsWith("/assets/")) return;
        e.preventDefault();
        if (href.split("#")[0] === window.location.pathname) {
          // Same page: just jump (or scroll to the hash).
          router.push(href);
          return;
        }
        wipe.classList.add("on");
        later(() => router.push(href), reduced ? 0 : 380);
      },
      { capture: true, signal },
    );
    window.addEventListener("pageshow", () => wipe?.classList.remove("on"), { signal });

    /* ---------- Scroll progress + header state ---------- */
    const bar = $(".progress");
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar) bar.style.transform = "translateY(" + p * (window.innerHeight - bar.offsetHeight) + "px)";
      root.classList.toggle("scrolled", window.scrollY > 40);
      $$(".polaroid").forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty("--py", (reduced ? 0 : d * (18 + i * 22)).toFixed(1) + "px");
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener("resize", onScroll, { signal });
    onScroll();

    /* ---------- Reveal on scroll ---------- */
    const reveals = $$("[data-reveal],[data-in]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
      );
      observers.push(io);
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    /* ---------- Menu ---------- */
    const toggle = $(".menu-toggle");
    const setMenu = (open: boolean) => {
      root.classList.toggle("menu-open", open);
      if (!toggle) return;
      toggle.setAttribute("aria-expanded", String(open));
      const label = $("span", toggle);
      if (label) label.textContent = open ? "Close" : "Menu";
    };
    setMenu(false); // close after navigating
    if (toggle) {
      toggle.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")), { signal });
      $(".overlay")?.addEventListener("click", () => setMenu(false), { signal });
      document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false), { signal });
    }

    /* ---------- Language switch (visual state only) ---------- */
    $$(".lang button").forEach((b) => {
      b.addEventListener("click", () => $$(".lang button").forEach((x) => x.classList.toggle("on", x === b)), {
        signal,
      });
    });

    /* ---------- Click animations: button ripple + sparks ---------- */
    document.addEventListener(
      "pointerdown",
      (e) => {
        const target = e.target as Element;
        const b = target.closest<HTMLElement>(".btn");
        if (b) {
          const r = b.getBoundingClientRect();
          const s = Math.max(r.width, r.height);
          const o = document.createElement("span");
          o.className = "ripple";
          o.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
          b.appendChild(o);
          setTimeout(() => o.remove(), 650);
        }
        if (reduced || !target.closest("a,button")) return;
        for (let i = 0; i < 7; i++) {
          const sp = document.createElement("i");
          const a = (i / 7) * Math.PI * 2;
          sp.className = "spark";
          sp.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${i % 2 ? "#ffcd1e" : "#f40033"};--x:${Math.cos(a) * 42}px;--y:${Math.sin(a) * 42}px`;
          document.body.appendChild(sp);
          setTimeout(() => sp.remove(), 600);
        }
      },
      { signal },
    );

    /* ---------- Hero slider ---------- */
    const hero = $(".hero");
    if (hero) {
      const slides = $$(".slide", hero);
      const dashes = $$(".dash", hero);
      const pause = $(".pause", hero);
      let cur = 0;
      const dur = 6000;
      let t0 = performance.now();
      let elapsed = 0;
      let playing = !reduced;
      const fill = (d: Element) => $("b", d);
      const go = (n: number) => {
        slides[cur]?.classList.remove("on");
        dashes.forEach((d) => {
          const f = fill(d);
          if (f) f.style.transform = "scaleX(0)";
        });
        cur = (n + slides.length) % slides.length;
        slides[cur]?.classList.add("on");
        elapsed = 0;
        t0 = performance.now();
      };
      dashes.forEach((d, i) => d.addEventListener("click", () => go(i), { signal }));
      const icon = () => {
        if (!pause) return;
        pause.innerHTML = playing
          ? '<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor"><path d="M0 0h4v14H0zM8 0h4v14H8z"/></svg>'
          : '<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor"><path d="M0 0l12 7-12 7z"/></svg>';
        pause.setAttribute("aria-label", playing ? "Pause slider" : "Play slider");
      };
      pause?.addEventListener(
        "click",
        () => {
          playing = !playing;
          if (playing) t0 = performance.now() - elapsed;
          icon();
        },
        { signal },
      );
      icon();
      if (slides.length) {
        const frame = (now: number) => {
          if (playing) {
            elapsed = now - t0;
            const f = dashes[cur] && fill(dashes[cur]);
            if (f) f.style.transform = "scaleX(" + Math.min(elapsed / dur, 1) + ")";
            if (elapsed >= dur) go(cur + 1);
          }
          raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
      }
      $(".scroll-badge")?.addEventListener(
        "click",
        () => hero.nextElementSibling?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }),
        { signal },
      );
    }

    /* ---------- Draggable rails + arrows ---------- */
    $$(".rail").forEach((rail) => {
      let down = false;
      let sx = 0;
      let sl = 0;
      let moved = false;
      rail.addEventListener(
        "pointerdown",
        (e) => {
          if (e.pointerType !== "mouse") return;
          down = true;
          moved = false;
          sx = e.clientX;
          sl = rail.scrollLeft;
        },
        { signal },
      );
      window.addEventListener(
        "pointermove",
        (e) => {
          if (!down) return;
          if (Math.abs(e.clientX - sx) > 5) {
            moved = true;
            rail.classList.add("drag");
          }
          if (moved) rail.scrollLeft = sl - (e.clientX - sx);
        },
        { signal },
      );
      window.addEventListener(
        "pointerup",
        () => {
          down = false;
          rail.classList.remove("drag");
        },
        { signal },
      );
      rail.addEventListener(
        "click",
        (e) => {
          if (moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        { capture: true, signal },
      );
    });
    $$("[data-rail]").forEach((b) => {
      b.addEventListener(
        "click",
        () => {
          const rail = $(b.getAttribute("data-rail") || "");
          const card = rail?.firstElementChild as HTMLElement | null;
          if (!rail || !card) return;
          rail.scrollBy({
            left: (card.offsetWidth + 18) * Number(b.getAttribute("data-dir")),
            behavior: reduced ? "auto" : "smooth",
          });
        },
        { signal },
      );
    });

    /* Highlight the review card nearest the middle */
    const rv = $("#reviews");
    if (rv) {
      const mark = () => {
        const mid = window.innerWidth / 2;
        let best: HTMLElement | null = null;
        let bd = 1e9;
        $$(".review", rv).forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid);
          c.classList.remove("mid");
          if (d < bd) {
            bd = d;
            best = c;
          }
        });
        (best as HTMLElement | null)?.classList.add("mid");
      };
      rv.addEventListener("scroll", mark, { passive: true, signal });
      rv.scrollLeft = (rv.scrollWidth - rv.clientWidth) / 2;
      mark();
    }

    /* ---------- Signature dishes: tap to show the name on touch screens ---------- */
    $$(".sig-dish").forEach((d) => {
      d.addEventListener(
        "click",
        () => {
          $$(".sig-dish").forEach((x) => x !== d && x.classList.remove("active"));
          d.classList.toggle("active");
        },
        { signal },
      );
    });

    /* ---------- Filters: blog pills and menu tabs ---------- */
    $$("[data-filter-group]").forEach((group) => {
      const target = $(group.getAttribute("data-filter-group") || "");
      const items = target ? (Array.from(target.children) as HTMLElement[]) : [];
      $$("[data-filter]", group).forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const f = btn.getAttribute("data-filter");
            $$("[data-filter]", group).forEach((x) => x.classList.toggle("on", x === btn));
            items.forEach((it) => {
              it.hidden = !(f === "all" || it.getAttribute("data-cat") === f);
              if (!it.hidden && !reduced && it.animate) {
                it.animate(
                  [
                    { opacity: 0, transform: "translateY(18px)" },
                    { opacity: 1, transform: "none" },
                  ],
                  { duration: 450, easing: "cubic-bezier(.22,1,.36,1)" },
                );
              }
            });
            if (target) target.scrollLeft = 0;
          },
          { signal },
        );
      });
    });

    /* ---------- FAQ accordion ---------- */
    $$(".faq button").forEach((b) => {
      b.addEventListener(
        "click",
        () => {
          const open = b.parentElement!.classList.toggle("open");
          b.setAttribute("aria-expanded", String(open));
        },
        { signal },
      );
    });

    /* ---------- Location picker ---------- */
    $$(".loc-item").forEach((it, i) => {
      it.addEventListener(
        "click",
        () => {
          $$(".loc-item").forEach((x) => x.classList.toggle("on", x === it));
          $$(".map-pin").forEach((p, j) => p.classList.toggle("on", i === j));
        },
        { signal },
      );
    });
    const locSearch = $<HTMLInputElement>("#loc-search");
    locSearch?.addEventListener(
      "input",
      () => {
        const q = locSearch.value.toLowerCase();
        $$(".loc-item").forEach((it) => {
          it.hidden = (it.textContent || "").toLowerCase().indexOf(q) < 0;
        });
      },
      { signal },
    );

    /* ---------- Feed likes ---------- */
    $$(".heart").forEach((h) => h.addEventListener("click", () => h.classList.toggle("liked"), { signal }));

    /* ---------- Chat bubble (slides down when closed) ---------- */
    const chatBtn = $(".chat-btn");
    const chat = $(".chat-box");
    if (chatBtn && chat) {
      chatBtn.addEventListener(
        "click",
        () => {
          const open = chat.classList.toggle("open");
          chatBtn.setAttribute("aria-expanded", String(open));
          if (!open) {
            chat.classList.add("closing");
            later(() => chat.classList.remove("closing"), 300);
          }
        },
        { signal },
      );
    }

    /* ---------- Forms: demo only, nothing is sent. Connect your backend here. ---------- */
    $$<HTMLFormElement>("form[data-demo]").forEach((f) => {
      f.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          const ok = $(".form-ok", f);
          if (ok) ok.textContent = "Thanks! This template form is not connected yet.";
          else {
            const t = $(".btn__t", f) || $("button", f);
            if (t) t.textContent = "Thanks!";
          }
          f.reset();
        },
        { signal },
      );
    });

    /* ---------- Back to top ---------- */
    $(".to-top")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }), {
      signal,
    });

    const yr = $("#year");
    if (yr) yr.textContent = String(new Date().getFullYear());

    /* ---------- Mega menu: hovering a nav item shows its panel ---------- */
    const links = $$(".nav-link[data-panel]");
    const showPanel = (id: string | null) => {
      $$(".m-panel").forEach((p) => p.classList.toggle("on", p.id === id));
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("data-panel") === id));
    };
    links.forEach((l) => {
      l.addEventListener("mouseenter", () => showPanel(l.getAttribute("data-panel")), { signal });
      l.addEventListener("focus", () => showPanel(l.getAttribute("data-panel")), { signal });
    });
    if (links.length) showPanel(links[0].getAttribute("data-panel"));

    /* ---------- Hero slide 1 thumbnails swap the main product ---------- */
    const main = $<HTMLImageElement>("#hero-main");
    $$(".thumb-btn").forEach((b) => {
      b.addEventListener(
        "click",
        () => {
          $$(".thumb-btn").forEach((x) => x.classList.toggle("on", x === b));
          if (main) {
            main.style.opacity = "0";
            later(() => {
              main.src = b.getAttribute("data-swap") || main.src;
              main.style.opacity = "1";
            }, 220);
          }
        },
        { signal },
      );
    });

    /* ---------- Autoplay videos when added; posters show until then ---------- */
    if (USE_VIDEOS && "IntersectionObserver" in window) {
      const vio = new IntersectionObserver(
        (en) => {
          en.forEach((x) => {
            const v = x.target as HTMLVideoElement;
            if (x.isIntersecting) {
              if (!v.getAttribute("src")) v.src = v.getAttribute("data-src") || "";
              v.muted = true;
              v.play()?.catch(() => {});
            } else {
              v.pause();
            }
          });
        },
        { threshold: 0.2 },
      );
      observers.push(vio);
      $$("video[data-src]").forEach((v) => vio.observe(v));
    }
    $$(".sound").forEach((b) => {
      b.addEventListener(
        "click",
        () => {
          const v = b.parentElement && $<HTMLVideoElement>("video", b.parentElement);
          if (v) v.muted = !v.muted;
        },
        { signal },
      );
    });

    /* ---------- Touch screens: tap to flip location cards and show dish hotspots ---------- */
    $$(".flipwrap").forEach((f) => {
      f.addEventListener(
        "click",
        (e) => {
          if (!(e.target as Element).closest("a")) f.classList.toggle("flipped");
        },
        { signal },
      );
    });
    $$(".hot").forEach((h) => {
      h.addEventListener(
        "click",
        () => {
          $$(".hot").forEach((x) => x !== h && x.classList.remove("active"));
          h.classList.toggle("active");
        },
        { signal },
      );
    });

    /* ---------- Cookie notice (once per page load) ---------- */
    const ck = $(".cookie");
    if (ck && !cookieInitDone) {
      cookieInitDone = true;
      let chosen = false;
      try {
        chosen = !!localStorage.getItem("cookieChoice");
      } catch {}
      if (!chosen) {
        setTimeout(() => (ck.hidden = false), reduced ? 0 : 1800);
        $$("[data-cookie]", ck).forEach((b) => {
          b.addEventListener("click", () => {
            try {
              localStorage.setItem("cookieChoice", b.getAttribute("data-cookie") || "");
            } catch {}
            ck.hidden = true;
          });
        });
      }
    }

    return () => {
      ac.abort();
      timers.forEach(clearTimeout);
      observers.forEach((o) => o.disconnect());
      cancelAnimationFrame(raf);
    };
  }, [pathname, router]);

  return null;
}
