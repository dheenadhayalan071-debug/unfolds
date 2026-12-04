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
})();
