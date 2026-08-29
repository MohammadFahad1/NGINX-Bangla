// =====================================================
// main.js — নেভিগেশন, কোড কপি বাটন, প্রোগ্রেস বার ইত্যাদি
// =====================================================

(function () {
  const isInPages = location.pathname.includes("/pages/");
  const rootPrefix = isInPages ? "../" : "";

  function flatItems() {
    const flat = [];
    COURSE_MODULES.forEach((g) => g.items.forEach((it) => flat.push(it)));
    return flat;
  }

  function currentFile() {
    const parts = location.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || "index.html";
  }

  function buildSidebar() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const cur = currentFile();

    let html = `
      <a class="sb-brand" href="${rootPrefix}index.html" style="text-decoration:none;">
        <span class="dot-logo">λ</span>
        <span>
          <div class="name">NGINX বাংলা</div>
          <div class="sub">ground-zero → production</div>
        </span>
      </a>`;

    COURSE_MODULES.forEach((group) => {
      html += `<div class="sb-group"><div class="sb-group-title">${group.group}</div>`;
      group.items.forEach((item, idx) => {
        const href = rootPrefix + item.file;
        const fileOnly = item.file.split("/").pop();
        const active = fileOnly === cur ? "active" : "";
        const idxLabel = item.id.startsWith("ch")
          ? item.id.replace("ch", "")
          : "•";
        html += `
          <a class="sb-link ${active}" href="${href}">
            <span class="idx">${idxLabel}</span>
            <span>${item.title}</span>
            ${item.level ? `<span class="badge">${item.level}</span>` : ""}
          </a>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;
  }

  function setupMobileNav() {
    const btn = document.getElementById("menu-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      document.body.classList.toggle("nav-open");
    });
    document.addEventListener("click", (e) => {
      if (
        document.body.classList.contains("nav-open") &&
        !e.target.closest(".sidebar") &&
        !e.target.closest("#menu-btn")
      ) {
        document.body.classList.remove("nav-open");
      }
    });
  }

  function setupCopyButtons() {
    document.querySelectorAll(".code-block").forEach((block) => {
      const btn = block.querySelector(".copy-btn");
      const codeEl =
        block.querySelector("pre code") || block.querySelector("pre");
      if (!btn || !codeEl) return;
      btn.addEventListener("click", () => {
        const text = codeEl.innerText;
        navigator.clipboard.writeText(text).then(() => {
          const old = btn.textContent;
          btn.textContent = "কপি হয়েছে ✓";
          setTimeout(() => (btn.textContent = old), 1500);
        });
      });
    });
  }

  function setupProgressBar() {
    const bar = document.getElementById("progress-bar");
    if (!bar) return;
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      bar.style.width = (isNaN(scrolled) ? 0 : scrolled) + "%";
    });
  }

  function renderPrevNext(currentId) {
    const holder = document.getElementById("pn-nav");
    if (!holder) return;
    const flat = flatItems();
    const idx = flat.findIndex((i) => i.id === currentId);
    if (idx === -1) return;
    const prev = flat[idx - 1];
    const next = flat[idx + 1];
    let html = "";
    if (prev) {
      html += `<a class="prev" href="${rootPrefix}${prev.file}">
        <div class="lbl">← আগের অধ্যায়</div><div class="ttl">${prev.title}</div>
      </a>`;
    } else {
      html += `<div></div>`;
    }
    if (next) {
      html += `<a class="next" href="${rootPrefix}${next.file}">
        <div class="lbl">পরের অধ্যায় →</div><div class="ttl">${next.title}</div>
      </a>`;
    } else {
      html += `<div></div>`;
    }
    holder.innerHTML = html;
  }

  window.CourseUI = { renderPrevNext };

  document.addEventListener("DOMContentLoaded", () => {
    buildSidebar();
    setupMobileNav();
    setupCopyButtons();
    setupProgressBar();
  });
})();
