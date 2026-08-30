document.addEventListener("DOMContentLoaded", () => {
  // Inject single preview card element into DOM
  const tooltip = document.createElement("div");
  tooltip.className = "wiki-preview-card";
  document.body.appendChild(tooltip);

  let hideTimeout;

  document.querySelectorAll(".wiki-link").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      clearTimeout(hideTimeout);

      const title = link.getAttribute("data-preview-title") || "";
      const text = link.getAttribute("data-preview-text") || "";
      const imgSrc = link.getAttribute("data-preview-img");

      // Inject preview markup
      tooltip.innerHTML = `
        <div class="wiki-preview-body">
          <div class="wiki-preview-title">${escapeHTML(title)}</div>
          <div class="wiki-preview-desc">${escapeHTML(text)}</div>
        </div>
        ${
          imgSrc 
            ? `<div class="wiki-preview-img-wrap"><img src="${escapeHTML(imgSrc)}" referrerpolicy="no-referrer" alt="${escapeHTML(title)}"></div>` 
            : ""
        }
      `;

      // Calculate position relative to target link
      const rect = link.getBoundingClientRect();
      const cardWidth = 480; // Matches your CSS card width
      
      // Calculate desired left offset
      let leftPos = rect.left + window.scrollX - 20;

      // Prevent card from overflowing the right edge of the viewport
      const maxLeft = window.scrollX + window.innerWidth - cardWidth - 16;
      leftPos = Math.min(Math.max(16, leftPos), Math.max(16, maxLeft));

      // Calculate top offset
      const topPos = rect.bottom + window.scrollY + 8;

      tooltip.style.top = `${topPos}px`;
      tooltip.style.left = `${leftPos}px`;

      tooltip.classList.add("is-active");
    });

    link.addEventListener("mouseleave", () => {
      hideTimeout = setTimeout(() => {
        tooltip.classList.remove("is-active");
      }, 250);
    });
  });

  // Keep card visible while hovering over the card itself
  tooltip.addEventListener("mouseenter", () => clearTimeout(hideTimeout));
  tooltip.addEventListener("mouseleave", () => {
    tooltip.classList.remove("is-active");
  });

  // Basic HTML escape helper to guard against unescaped attributes
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
});