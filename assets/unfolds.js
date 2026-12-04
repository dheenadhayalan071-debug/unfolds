/* UNFOLDS theme behaviour: cart drawer, ajax add-to-cart, quantity, reveals. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (cents) => "₹" + (cents / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 });

  /* mobile menu */
  const menu = $("[data-mobile-menu]");
  if (menu) {
    $$("[data-menu-toggle]").forEach((b) =>
      b.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        b.setAttribute("aria-expanded", String(open));
        menu.setAttribute("aria-hidden", String(!open));
        document.body.style.overflow = open ? "hidden" : "";
      })
    );
    const closeMenu = () => {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      $$("[data-menu-toggle]").forEach((b) => b.setAttribute("aria-expanded", "false"));
      document.body.style.overflow = "";
    };
    $$("[data-menu-close]").forEach((b) => b.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* cart drawer */
  const drawer = $("[data-cart-drawer]");
  const overlay = $("[data-cart-overlay]");
  const openDrawer = () => {
    if (!drawer) return;
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  $$("[data-cart-open]").forEach((b) => b.addEventListener("click", openDrawer));
  $$("[data-cart-close]").forEach((b) => b.addEventListener("click", closeDrawer));
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  async function refreshCart() {
    const res = await fetch("/cart.js", { headers: { Accept: "application/json" } });
    const cart = await res.json();
    const countEls = $$("[data-cart-count]");
    countEls.forEach((el) => {
      el.textContent = cart.item_count;
      el.hidden = cart.item_count === 0;
    });
    const body = $("[data-cart-body]");
    if (body) {
      if (cart.item_count === 0) {
        body.innerHTML = '<p class="muted">Your bag is empty. Your imagination shouldn\u2019t be.</p><a class="btn" href="/collections/all">EXPLORE THE DROP</a>';
      } else {
        body.innerHTML = cart.items.map((it, i) => `
          <div class="cart-line" style="margin-bottom:18px">
            <img src="${it.image ? it.image.replace(/(\.[a-z]+)(\?|$)/i, "_160x$1$2") : ""}" alt="" loading="lazy">
            <div style="flex:1">
              <strong style="font-family:var(--display);text-transform:uppercase;font-size:13px">${esc(it.product_title)}</strong>
              ${it.variant_title ? `<div class="muted" style="font-size:12px">${esc(it.variant_title)}</div>` : ""}
              <div class="qty" style="margin-top:8px">
                <button data-line="${i + 1}" data-qty="${it.quantity - 1}" aria-label="Decrease quantity">&minus;</button>
                <input value="${it.quantity}" readonly aria-label="Quantity">
                <button data-line="${i + 1}" data-qty="${it.quantity + 1}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <span>${money(it.final_line_price)}</span>
          </div>`).join("");
      }
    }
    const total = $("[data-cart-total]");
    if (total) total.textContent = money(cart.total_price);
  }

  $$("[data-cart-body]").forEach((body) =>
    body.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-line]");
      if (!btn) return;
      await fetch("/cart/change.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ line: Number(btn.dataset.line), quantity: Number(btn.dataset.qty) }),
      });
      refreshCart();
    })
  );

  /* ajax add to cart */
  $$("form.add-form").forEach((form) =>
    form.addEventListener("submit", async (e) => {
      // Shopify's dynamic checkout button submits this same form — let it through.
      if (e.submitter && !e.submitter.hasAttribute("data-add-to-cart")) return;
      e.preventDefault();
      const btn = form.querySelector("[data-add-to-cart]");
      const label = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "ADDING…"; }
      try {
        const res = await fetch("/cart/add.js", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        if (!res.ok) throw new Error("add failed");
        await refreshCart();
        openDrawer();
      } catch (err) {
        form.submit(); // graceful fallback to Shopify's native flow
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = label; }
      }
    })
  );

  /* product gallery */
  const mainImg = $(".product__media img");
  $$("[data-thumb]").forEach((t) =>
    t.addEventListener("click", () => {
      if (mainImg && t.dataset.src) { mainImg.src = t.dataset.src; mainImg.srcset = t.dataset.srcset || ""; }
      $$("[data-thumb]").forEach((x) => x.setAttribute("aria-current", "false"));
      t.setAttribute("aria-current", "true");
    })
  );

  /* scroll reveals */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "-60px" });
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  /* manifesto — light each word up as the paragraph crosses the viewport */
  const manifesto = $("[data-manifesto]");
  if (manifesto) {
    const raw = manifesto.textContent.trim();
    if (raw) {
      manifesto.innerHTML = raw
        .split(/\s+/)
        .map((w) => `<span class="word">${esc(w)}</span>`)
        .join(" ");
      const words = $$(".word", manifesto);
      if (reduce) {
        words.forEach((w) => w.classList.add("is-on"));
      } else {
        let queued = false;
        const paint = () => {
          queued = false;
          const rect = manifesto.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const total = rect.height + vh * 0.45;
          const passed = vh * 0.85 - rect.top;
          const p = Math.max(0, Math.min(1, passed / total));
          const upto = Math.ceil(p * words.length);
          words.forEach((w, i) => w.classList.toggle("is-on", i < upto));
        };
        const onScroll = () => {
          if (queued) return;
          queued = true;
          window.requestAnimationFrame(paint);
        };
        paint();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
      }
    }
  }

  /* campaign rail — arrow controls that respect reduced motion and stop at the ends */
  const rail = $("[data-rail]");
  if (rail) {
    const stepSize = () => {
      const first = rail.querySelector(".rail__frame");
      return first ? first.getBoundingClientRect().width + 18 : Math.round(rail.clientWidth * 0.8);
    };
    const prev = $("[data-rail-prev]");
    const next = $("[data-rail-next]");
    const go = (dir) => rail.scrollBy({ left: dir * stepSize(), behavior: reduce ? "auto" : "smooth" });
    if (prev) prev.addEventListener("click", () => go(-1));
    if (next) next.addEventListener("click", () => go(1));
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      if (prev) prev.disabled = rail.scrollLeft <= 2;
      if (next) next.disabled = rail.scrollLeft >= max;
    };
    rail.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  }

  /* 3D orbit — worlds travel a ring, every card counter-rotates to face the viewer */
  const orbit = $("[data-orbit]");
  if (orbit) {
    const ring = $("[data-orbit-ring]", orbit);
    const slots = $$("[data-orbit-slot]", orbit);
    if (ring && slots.length) {
      const step = 360 / slots.length;
      const st = { a: 0, v: 0, drag: false, lastX: 0, visible: true, idle: 0 };

      const paint = () => {
        ring.style.transform = "translateZ(var(--orbit-z)) rotateY(" + st.a.toFixed(2) + "deg)";
        slots.forEach((slot, i) => {
          const ang = i * step + st.a;
          slot.style.transform =
            "rotateY(" + ang.toFixed(2) + "deg) translateZ(var(--orbit-r)) rotateY(" + (-ang).toFixed(2) + "deg)";
          const facing = Math.cos((ang * Math.PI) / 180);
          slot.style.opacity = String(0.42 + 0.58 * ((facing + 1) / 2));
        });
      };
      paint();

      if (!reduce) {
        let prev = performance.now();
        const tick = (now) => {
          requestAnimationFrame(tick);
          const dt = Math.min(64, now - prev) / 16.67;
          prev = now;
          if (!st.visible) return;
          if (!st.drag) {
            st.v *= 0.94;
            st.a += st.v * dt;
            if (Math.abs(st.v) < 0.02) {
              st.idle += dt;
              if (st.idle > 40) st.a -= 0.06 * dt; // slow drift once it settles
            } else {
              st.idle = 0;
            }
          }
          paint();
        };
        requestAnimationFrame(tick);

        if ("IntersectionObserver" in window) {
          const io = new IntersectionObserver(
            (entries) => { st.visible = entries[0] ? entries[0].isIntersecting : true; },
            { rootMargin: "160px" }
          );
          io.observe(orbit);
        }
      }

      orbit.addEventListener("pointerdown", (e) => {
        st.drag = true;
        st.v = 0;
        st.lastX = e.clientX;
      });
      orbit.addEventListener("pointermove", (e) => {
        if (!st.drag) return;
        const dx = e.clientX - st.lastX;
        st.lastX = e.clientX;
        st.a += dx * 0.35;
        st.v = dx * 0.28;
        paint();
      });
      const stopOrbit = () => { st.drag = false; };
      orbit.addEventListener("pointerup", stopOrbit);
      orbit.addEventListener("pointercancel", stopOrbit);
      orbit.addEventListener("pointerleave", stopOrbit);

      const nudge = (dir) => { st.v += dir * 3; };
      const prevBtnEl = $("[data-orbit-prev]");
      const nextBtnEl = $("[data-orbit-next]");
      if (prevBtnEl) prevBtnEl.addEventListener("click", () => nudge(-1));
      if (nextBtnEl) nextBtnEl.addEventListener("click", () => nudge(1));
    }
  }

  /* pointer depth — tilt cards and let the hero lean toward the cursor */
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduce && fine) {
    $$(".collection-card, .card, .orbit3d__card").forEach((card) => {
      card.classList.add("tiltable");
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateY(" + (x * 6).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });

    const hero = $(".hero");
    if (hero) {
      const content = $(".hero__content", hero);
      const media = $(".hero__media", hero);
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        if (content) content.style.transform = "translate3d(" + (-x * 10).toFixed(2) + "px," + (-y * 8).toFixed(2) + "px,0)";
        if (media) media.style.transform = "translate3d(" + (x * 14).toFixed(2) + "px," + (y * 10).toFixed(2) + "px,0) scale(1.05)";
      });
      hero.addEventListener("pointerleave", () => {
        if (content) content.style.transform = "";
        if (media) media.style.transform = "";
      });
    }
  }
})();
