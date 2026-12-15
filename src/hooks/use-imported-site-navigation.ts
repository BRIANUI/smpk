import { useEffect, useRef, useState } from "react";

const submenuIndexes: Record<string, number> = {
  "non-surgical": 0,
  "scalp-care": 1,
  "about-us": 2,
  "hair-transplant": 3,
};

function copySubmenuMarkup(key: string) {
  if (typeof document === "undefined") return "";

  const dataRoots = Array.from(document.querySelectorAll<HTMLElement>('[id^="submenu-data"]'));
  let source: Element | null = null;

  for (const root of dataRoots) {
    source = Array.from(root.querySelectorAll("[data-submenu]")).find(
      (item) => item.getAttribute("data-submenu") === key,
    ) ?? null;
    if (source) break;
  }

  if (!source) {
    const index = submenuIndexes[key];
    const menuData = document.getElementById("submenu-data");
    if (menuData && index !== undefined) source = menuData.children.item(index);
  }

  if (!source) return "";

  const clone = source.cloneNode(true);
  if (!(clone instanceof HTMLElement)) return "";

  clone.removeAttribute("id");
  clone.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
  clone.querySelectorAll("script, iframe, object, embed").forEach((element) => element.remove());
  clone.querySelectorAll("*").forEach((element) => {
    Array.from(element.attributes).forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const unsafeUrl =
        (name === "href" || name === "src") && /^\s*javascript:/i.test(attribute.value);
      if (name.startsWith("on") || name === "srcdoc" || unsafeUrl) {
        element.removeAttribute(attribute.name);
      }
    });
  });

  return clone.innerHTML;
}

export function getImportedNavMenuKey(target: EventTarget | null) {
  if (!(target instanceof Element)) return null;
  const trigger = target.closest("a.nav-link.has-dropdown");
  if (!(trigger instanceof HTMLAnchorElement)) return null;

  return (
    trigger.getAttribute("data-menu-trigger") ??
    trigger.textContent?.trim().replace(/\s+/g, " ").toLowerCase().replace(/ /g, "-") ??
    null
  );
}

export function useImportedSiteNavigation() {
  const [activeNavMenu, setActiveNavMenu] = useState<string | null>(null);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenuTitle, setMobileSubmenuTitle] = useState("");
  const [mobileSubmenuMarkup, setMobileSubmenuMarkup] = useState("");
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);

  const toggleMobileMenu = (trigger: HTMLButtonElement) => {
    mobileMenuTriggerRef.current = trigger;
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      setMobileSubmenuTitle("");
      setMobileSubmenuMarkup("");
      return;
    }
    setMobileMenuOpen(true);
  };

  const closeMobileMenu = (restoreFocus = true) => {
    setMobileMenuOpen(false);
    setMobileSubmenuTitle("");
    setMobileSubmenuMarkup("");
    if (restoreFocus) mobileMenuTriggerRef.current?.focus({ preventScroll: true });
  };

  const openMobileSubmenu = (link: HTMLAnchorElement) => {
    const title = link.getAttribute("data-submenu-title") ?? link.textContent?.trim() ?? "";
    const key =
      link.getAttribute("data-submenu") ?? title.toLowerCase().replace(/\s+/g, "-");
    const markup = copySubmenuMarkup(key);
    if (!title || !markup) return;

    setMobileSubmenuTitle(title);
    setMobileSubmenuMarkup(markup);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const selector = mobileSubmenuTitle
      ? "#mobile-navigation .submenu-back"
      : "#mobile-navigation .mobile-main-view .menu-link";
    document.querySelector<HTMLElement>(selector)?.focus();
  }, [mobileMenuOpen, mobileSubmenuTitle]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeAfterNavigation = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("#mobile-navigation a[href]");
      if (!link) return;
      closeMobileMenu(false);
    };

    document.addEventListener("click", closeAfterNavigation, true);
    return () => document.removeEventListener("click", closeAfterNavigation, true);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!activeNavMenu && !mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setActiveNavMenu(null);
      setMoreDropdownOpen(false);
      if (mobileMenuOpen) closeMobileMenu();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [activeNavMenu, mobileMenuOpen]);

  return {
    activeNavMenu,
    setActiveNavMenu,
    moreDropdownOpen,
    setMoreDropdownOpen,
    mobileMenuOpen,
    mobileSubmenuTitle,
    setMobileSubmenuTitle,
    mobileSubmenuMarkup,
    setMobileSubmenuMarkup,
    mobileMenuTriggerRef,
    toggleMobileMenu,
    closeMobileMenu,
    openMobileSubmenu,
  };
}
