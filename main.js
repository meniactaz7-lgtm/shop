// ============================================================
// Alpha Store — main.js
// Small, dependency-free interactions:
//   1. Populate the "live orders" ticket stream (hero signature element)
//   2. Animate the stat counters when they scroll into view
//   3. Mobile nav toggle
//   4. Access-request form (front-end only — wire up to your backend
//      or a service like Formspree / Getform before going live)
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initTicketStream();
  initStatCounters();
  initMobileNav();
  initContactForm();
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ---------------------------------------------------------
   1. Ticket stream — sample orders, looped seamlessly.
   Edit SAMPLE_ORDERS to reflect real order types once live.
--------------------------------------------------------- */
function initTicketStream() {
  const stream = document.getElementById("ticketStream");
  if (!stream) return;

  const SAMPLE_ORDERS = [
    { shop: "Mwansa Fashions", item: "2x Ankara dress", total: "K450", paid: "MTN MoMo" },
    { shop: "Chi-Town Electronics", item: "Phone charger", total: "K120", paid: "Airtel Money" },
    { shop: "Beauty Hub Chingola", item: "Braiding session", total: "K300", paid: "MTN MoMo" },
    { shop: "Kalu's Kitchen", item: "3x Chicken & nshima", total: "K210", paid: "Airtel Money" },
    { shop: "Corner Shop Supplies", item: "10kg Mealie meal", total: "K180", paid: "MTN MoMo" },
  ];

  // Render the list twice back-to-back so the CSS loop (-50%) is seamless.
  const renderSet = () =>
    SAMPLE_ORDERS.map(
      (o) => `
      <div class="ticket">
        <span class="t-shop">${escapeHtml(o.shop)}</span>
        <div class="t-row"><span>${escapeHtml(o.item)}</span></div>
        <div class="t-total"><span>Total</span><span>${escapeHtml(o.total)}</span></div>
        <span class="t-paid">✓ Paid · ${escapeHtml(o.paid)}</span>
      </div>`
    ).join("");

  stream.innerHTML = renderSet() + renderSet();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------------------------------------------------
   2. Stat counters — count up once visible.
--------------------------------------------------------- */
function initStatCounters() {
  const stats = document.querySelectorAll(".stat-num");
  if (!stats.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  stats.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   3. Mobile nav toggle
--------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------------------------------------------------------
   4. Contact / access-request form
   NOTE: This only confirms in-page. To actually receive
   submissions, point the fetch call at your backend endpoint
   or a form service (Formspree, Getform, etc.) and swap the
   simulated delay below for the real request.
--------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("accessForm");
  const note = document.getElementById("formNote");
  if (!form || !note) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    note.textContent = "";

    // Simulated network delay — replace with a real fetch() to your endpoint.
    setTimeout(() => {
      note.textContent = "Thanks! We'll reach out on WhatsApp within a day.";
      submitBtn.textContent = "Request early access";
      submitBtn.disabled = false;
      form.reset();
    }, 700);
  });
}
