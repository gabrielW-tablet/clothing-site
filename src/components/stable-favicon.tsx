"use client";

import { useEffect } from "react";

const ICON_HREF = "/icon.svg";
const APPLE_ICON_HREF = "/apple-icon.svg";

function normalizeHref(href: string) {
  try {
    return new URL(href, window.location.origin).pathname;
  } catch {
    return href;
  }
}

function ensureStaticIcon(rel: string, href: string, type: string) {
  const links = Array.from(document.querySelectorAll<HTMLLinkElement>(`link[rel="${rel}"]`));
  let primary = links.find((link) => normalizeHref(link.href) === href);

  if (!primary) {
    primary = document.createElement("link");
    primary.rel = rel;
    document.head.appendChild(primary);
  }

  if (normalizeHref(primary.href) !== href) {
    primary.href = href;
  }
  if (primary.type !== type) {
    primary.type = type;
  }

  links.forEach((link) => {
    if (link !== primary) {
      link.remove();
    }
  });
}

export function StableFavicon() {
  useEffect(() => {
    ensureStaticIcon("icon", ICON_HREF, "image/svg+xml");
    ensureStaticIcon("apple-touch-icon", APPLE_ICON_HREF, "image/svg+xml");

    const observer = new MutationObserver(() => {
      ensureStaticIcon("icon", ICON_HREF, "image/svg+xml");
      ensureStaticIcon("apple-touch-icon", APPLE_ICON_HREF, "image/svg+xml");
    });

    observer.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href", "rel"],
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
