/* UNfolds theme behaviour: cart drawer, ajax add-to-cart, quantity, reveals. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = (cents) => "₹" + (cents / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 });

  /* mobile menu */
  const menu = $("[data-mobile-menu]");
  $$("[data-menu-toggle]").forEach((b) =>
    b.addEventListener("click", () => {
      menu.classList.toggle("is-open");
      document.body.style.overflow = menu.classList.contains("is-open") ? "hidden" : "";
    })
  );
  if (menu) {
    $$("[data-menu-close]").forEach((b) => b.addEventListener("click", () => {
      menu.classList.remove("is-open");
      document.body.style.overflow = "";
    }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { menu.classList.remove("is-open"); document.body.style.overflow = ""; }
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
              <strong style="font-family:var(--display);text-transform:uppercase;font-size:13px">${it.product_title}</strong>
              ${it.variant_title ? `<div class="muted" style="font-size:12px">${it.variant_title}</div>` : ""}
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
      e.preventDefault();
      const btn = form.querySelector("[type=submit]");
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
})();
