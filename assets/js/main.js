const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open", !expanded);
  });
}

const heroAvatar = document.querySelector(".hero-avatar");

if (heroAvatar) {
  const frame = heroAvatar.closest(".avatar-frame");

  const markAvatarLoaded = () => {
    if (!frame) return;
    if (heroAvatar.naturalWidth > 0) {
      frame.classList.add("is-avatar-loaded");
      frame.classList.remove("is-avatar-missing");
    } else {
      frame.classList.add("is-avatar-missing");
      frame.classList.remove("is-avatar-loaded");
    }
  };

  const markAvatarMissing = () => {
    if (!frame) return;
    frame.classList.add("is-avatar-missing");
    frame.classList.remove("is-avatar-loaded");
  };

  if (heroAvatar.complete) {
    markAvatarLoaded();
  } else {
    heroAvatar.addEventListener("load", markAvatarLoaded, { once: true });
    heroAvatar.addEventListener("error", markAvatarMissing, { once: true });
  }
}

document.querySelectorAll(".evidence-item img").forEach((img) => {
  const item = img.closest(".evidence-item");

  const markLoaded = () => {
    if (!item) return;
    if (img.naturalWidth > 0) {
      item.classList.add("is-loaded");
      item.classList.remove("is-missing");
    } else {
      item.classList.add("is-missing");
      item.classList.remove("is-loaded");
    }
  };

  const markMissing = () => {
    if (!item) return;
    item.classList.add("is-missing");
    item.classList.remove("is-loaded");
  };

  if (img.complete) {
    markLoaded();
  } else {
    img.addEventListener("load", markLoaded, { once: true });
    img.addEventListener("error", markMissing, { once: true });
  }
});
