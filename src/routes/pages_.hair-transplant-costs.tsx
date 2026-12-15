import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getImportedNavMenuKey, useImportedSiteNavigation } from "@/hooks/use-imported-site-navigation";
import capturedCSS from "../styles/pages/pages.hair-transplant-costs.css?raw";

export const Route = createFileRoute("/pages_/hair-transplant-costs")({
  head: () => ({
    meta: [
      { title: "Hair Transplant Assessment | Artistic Hair Transplant Centre" },
      { name: "description", content: "Request a personal hair restoration assessment in Nairobi and discuss FUE, scalp micropigmentation and PRP options with Artistic Hair Transplant Centre." },
      { property: "og:title", content: "Hair Transplant Assessment | Artistic Hair Transplant Centre" },
      { property: "og:description", content: "Request a personal hair restoration assessment in Nairobi and discuss FUE, scalp micropigmentation and PRP options with Artistic Hair Transplant Centre." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "js native-share--disabled hydrated", "dir": "ltr", "lang": "en", "style": { "--scrollbar-width": "15px" } as import("react").CSSProperties }, body: { "className": "zoom-image--enabled", "data-site-import-popup-incomplete": "document-menu-limit", "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const navigation = useImportedSiteNavigation();
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const processStepsRef = useRef<HTMLOListElement | null>(null);
  const [processCanScrollPrevious, setProcessCanScrollPrevious] = useState(false);
  const [processCanScrollNext, setProcessCanScrollNext] = useState(true);
  const [overlayOpen3, setOverlayOpen3] = useState(null as boolean | null);
  const dialogRef2 = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const track = processStepsRef.current;
    if (!track) return;
    const updateScrollState = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      setProcessCanScrollPrevious(track.scrollLeft > 1);
      setProcessCanScrollNext(track.scrollLeft < maxScroll - 1);
    };
    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      observer.disconnect();
    };
  }, []);
  const scrollProcessSteps = (direction: -1 | 1) => {
    const track = processStepsRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const paddingStart = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const stepStarts = Array.from(track.querySelectorAll<HTMLElement>(".gcp__step"), step =>
      step.getBoundingClientRect().left - trackRect.left + track.scrollLeft - paddingStart,
    );
    const target = direction > 0
      ? stepStarts.find(position => position > track.scrollLeft + 1)
      : stepStarts.filter(position => position < track.scrollLeft - 1).pop();
    if (target === undefined) return;
    track.scrollTo({
      left: Math.max(0, Math.min(target, track.scrollWidth - track.clientWidth)),
      behavior: "smooth",
    });
  };
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  useEffect(() => {
    const node = dialogRef2.current;
    if (!node || overlayOpen3 === null) return;
    if (node instanceof HTMLDialogElement) {
      if (overlayOpen3 && !node.open) node.showModal();
      else if (!overlayOpen3 && node.open) node.close();
    }
    const display = node.style.getPropertyValue("display"), priority = node.style.getPropertyPriority("display");
    if (overlayOpen3 && getComputedStyle(node).display === "none") node.style.setProperty("display", "block", "important");
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOverlayOpen3(false); };
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("keydown", escape); if (display) node.style.setProperty("display", display, priority); else node.style.removeProperty("display"); };
  }, [overlayOpen3]);
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"[data-import-dialog-5=\"open\"]{visibility:visible!important;opacity:1!important;pointer-events:auto!important}[data-import-dialog-5=\"closed\"]{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"}</style>
      <div className="go3670563033" id="hs-web-interactives-top-push-anchor" />
      <a className={"skip-to-content \x73r-only"} href="#main">Skip to content</a>
      <header className="shopify-section shopify-section--header" id="shopify-section-sections--28561286725920__header">
        <header className="header" ref={node => { menuRoot0.current = node; }} onMouseLeave={() => { navigation.setActiveNavMenu(null); navigation.setMoreDropdownOpen(false); }}>
          <div className="header__wrapper justify-between [backdrop-filter:blur(var(--header-background-blur-radius))] [@media(max-width:760px)]:justify-between">
            <div className="header__left">
              <button className="mobile-menu-button" type="button" aria-label={navigation.mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={navigation.mobileMenuOpen} aria-controls="mobile-navigation" onClick={event => navigation.toggleMobileMenu(event.currentTarget)}>☰</button>
              <a className="header__logo flex-none justify-start justify-self-start [max-width:100%] [@media_screen_and_(max-width:699px)]:justify-start [@media_screen_and_(max-width:699px)]:justify-self-start" aria-label="Artistic Hair Transplant Centre" href="/" id="ArtisticBrandLogo-sections--28561286725920__header">
                <span style={{ fontWeight: 700, fontSize: "18px", letterSpacing: "0.04em", lineHeight: 1.1, color: "#362277" }}>ARTISTIC<br /><small style={{ fontSize: "9px", letterSpacing: "0.12em" }}>HAIR TRANSPLANT CENTRE</small></span>
              </a>
              <nav className="header__nav" onMouseOver={event => { const key = getImportedNavMenuKey(event.target); if (key) { navigation.setActiveNavMenu(key); navigation.setMoreDropdownOpen(false); } }} onFocusCapture={event => { const key = getImportedNavMenuKey(event.target); if (key) navigation.setActiveNavMenu(key); }} onClickCapture={event => { const key = getImportedNavMenuKey(event.target); if (key) { event.preventDefault(); navigation.setActiveNavMenu(key); } }}>
                <a className="nav-link" href="/#fue">
                    Hair Transplant
                    {"\n            "}</a>
                <a className="nav-link" href="/#smp">
                    Non-Surgical
                    {"\n            "}</a>
                <a className="nav-link" href="/#prp">
                    Scalp Care
                    {"\n            "}</a>
                <a className="nav-link" href="/pages/hair-transplant-before-after">Patient Gallery</a>
                <a className="nav-link" href="/blogs/news">News &amp; Media</a>
                <a className="nav-link" href="/pages/our-medical-team">Our Team</a>
                <a className="nav-link" href="/#about-us">
                    About Us
                    {"\n            "}</a>
              </nav>
            </div>
            <div className="header__actions flex-nowrap gap-[5px]"><a className="button" href="tel:+254722691272">Call Us</a><a className="button book-consult-btn" href="/pages/personal-assessment">Get My Personal Assessment</a></div>
            <div className="mobile-actions"><a className="button" href="tel:+254722691272">Call</a><a className="button" href="/pages/personal-assessment">Assessment</a></div>
            <div className={`mega-menu-dropdown max-w-[90vw] [box-shadow:rgba(0,0,0,0.3)_0px_0px_8px_0px] ${navigation.activeNavMenu === "hair-transplant" ? "open" : ""}`} id="mega-menu-hair-transplant" aria-hidden={navigation.activeNavMenu !== "hair-transplant"} inert={navigation.activeNavMenu !== "hair-transplant"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container flex-[60_1_0%] justify-between">
                  <div className="mega-menu-section with-descriptions [min-width:0px] [@media(min-width:1150px)]:max-w-[300px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Hair Transplant Solutions</div>
                    <a href="/">
                      <span className="solution-title">Hair Transplant →</span>
                      <span className="solution-description">A minimally invasive procedure where hairs are extracted individually and restored to thinning areas.</span>
                    </a>
                    <a href="/pages/hair-transplant-costs">
                      <span className="solution-title">Find your pricing →</span>
                      <span className="solution-description">Interested in a hair transplant but unsure about costs? Get a personalised quote based on your specific needs and goals.</span>
                    </a>
                  </div>
                  <div className="mega-menu-section [min-width:0px] [@media(min-width:1150px)]:[min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Hair Transplant 101</div>
                    <a href="/pages/hair-transplant-before-after">Before &amp; Afters</a>
                    <a href="/#about-us">Our Method</a>
                    <a href="/pages/our-medical-team">Our Medical Team</a>
                    <a href="/#about-us">Free Info Guide</a>
                    <a href="/pages/personal-assessment">FAQ</a>
                  </div>
                  <div className="mega-menu-section [min-width:0px] [@media(min-width:1150px)]:[min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Transplant Clinics</div>
                    <a href="/pages/personal-assessment">Melbourne</a>
                    <a href="/pages/personal-assessment">Sydney</a>
                    <a href="/pages/personal-assessment">Brisbane</a>
                    <a href="/pages/personal-assessment">Perth</a>
                    <a href="/pages/personal-assessment">Gold Coast</a>
                    <button className="more-dropdown-trigger" type="button" data-more-dropdown="" aria-expanded={navigation.moreDropdownOpen} aria-controls="more-dropdown-clinics" onClick={() => navigation.setMoreDropdownOpen(open => !open)}>
                          More
                        </button>
                    <div className={`more-dropdown-content min-w-[200px] ${navigation.moreDropdownOpen ? "open" : ""}`} id="more-dropdown-clinics">
                      <p>We also have offerings in: <a href="/pages/personal-assessment" title="Clinic - Adelaide"><strong>Adelaide</strong></a>, <a href="/pages/personal-assessment" title="Hair Transplant Hobart"><span style={{ textDecoration: "underline" }}><strong>Hobart</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Cairns | Natural, Permanent Results"><strong>Cairns,</strong></a> <a href="/pages/personal-assessment" title="Hair Transplant Newcastle"><span style={{ textDecoration: "underline" }}><strong>Newcastle</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Townsville"><strong>Townsville</strong></a>, <a href="/pages/personal-assessment" title="Hair Transplant Sunshine Coast"><span style={{ textDecoration: "underline" }}><strong>Sunshine Coast</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Canberra"><span style={{ textDecoration: "underline" }}><strong>Canberra</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Wollongong"><span style={{ textDecoration: "underline" }}><strong>Wollongong</strong></span></a>, &amp; <a href="/pages/personal-assessment" title="Hair Transplant Geelong"><span style={{ textDecoration: "underline" }}><strong>Geelong</strong></span></a>.</p>
                    </div>
                  </div>
                </div>
                <div className="blog-mega-menu-section flex-[40_1_0%]">
                  <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
                  <div className="blog-item">
                    <img src="/site-assets/6e140b062da6a716.avif" alt="How to Choose a Safe Hair Transplant Clinic in Australia" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">How to Choose a Safe Hair Transplant Clinic in Australia</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Hair restoration is becoming more common in Australia, but not all providers meet the same medical standards. In this article, Dr Anwar from Artistic Hair Transplant Centre Sydney explains the key red flags to look for when choosing a hair transplant clinic—so you can make a safe, informed decision.</p>
                    </div>
                  </div>
                  <div className="blog-item">
                    <img src="/site-assets/bdc007634825722d.avif" alt="Your Hair Transplant Timeline: What to Expect Before, During and..." width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">Your Hair Transplant Timeline: What to Expect Before, During and...</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Considering hair restoration? In this edition of Hair Loss 101, we walk you through what to expect before, during, and after a procedure at Artistic Hair Transplant Centre, using our refined approach to follicular unit extraction (FUE) with a focus on precision and comfort.</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] [box-shadow:rgba(0,0,0,0.3)_0px_0px_8px_0px] ${navigation.activeNavMenu === "non-surgical" ? "open" : ""}`} id="mega-menu-non-surgical" aria-hidden={navigation.activeNavMenu !== "non-surgical"} inert={navigation.activeNavMenu !== "non-surgical"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container flex-[60_1_0%] justify-between">
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Non-Surgical Solutions</div>
                    <a href="/pages/personal-assessment">Prescription Haircare</a>
                    <a href="/#prp">Platelet Rich Fibrin</a>
                    <a href="/#prp">Growth Factor Therapy</a>
                    <a href="/pages/personal-assessment">Low Level Light Therapy</a>
                    <a href="/#smp">Scalp Microneedling</a>
                    <a href="/#prp">Exomide Scalp Treatment</a>
                    <a href="/#fue">View All <span className="view-all-arrow">→</span></a>
                  </div>
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Hair Loss 101</div>
                    <a href="/pages/personal-assessment">Stages of Hair Loss</a>
                    <a href="/pages/personal-assessment">Women's Guide to Hair Loss</a>
                  </div>
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Treatment Clinics</div>
                    <a href="/pages/personal-assessment">Artistic Clinic Gold Coast</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Brisbane</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Melbourne</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Sydney</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Perth</a>
                  </div>
                </div>
                <div className="blog-mega-menu-section flex-[40_1_0%]">
                  <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
                  <div className="blog-item">
                    <img src="/site-assets/a0fd1df5a7e449f2.avif" alt={"How Hair Grows: Anagen, Catagen, Telogen & Exogen Hair Phases"} width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">How Hair Grows: Anagen, Catagen, Telogen &amp; Exogen Hair Phases</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Ever wondered what’s really happening on your scalp? Hair doesn’t just grow—it cycles. In this edition of Hair Loss 101, we break down the science behind the four distinct stages of hair growth and why understanding them is essential to managing hair thinning or loss.</p>
                    </div>
                  </div>
                  <div className="blog-item">
                    <img src="/site-assets/4cacda13848418ab.avif" alt="6 Common Causes of Hair Loss" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">6 Common Causes of Hair Loss</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">The Norwood Scale, also known as the Norwood-Hamilton Scale, is the standard classification system for male pattern hair loss. Whether you're just starting to notice thinning or exploring hair restoration options, understanding the scale is a helpful first step. Here's everything you need to know.</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] [box-shadow:rgba(0,0,0,0.3)_0px_0px_8px_0px] ${navigation.activeNavMenu === "scalp-care" ? "open" : ""}`} id="mega-menu-scalp-care" aria-hidden={navigation.activeNavMenu !== "scalp-care"} inert={navigation.activeNavMenu !== "scalp-care"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container flex-[60_1_0%] justify-between">
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Scalp Care Products</div>
                    <a href="/pages/hair-transplant-costs">Hair Growth Supplements</a>
                    <a href="/pages/hair-transplant-costs">Hair Repair Mask</a>
                    <a href="/pages/hair-transplant-costs">Scalp Massager Brush</a>
                    <a href="/pages/hair-transplant-costs">Soothing Shampoo</a>
                    <a href="/pages/hair-transplant-costs">Volume Conditioner</a>
                    <a href="/pages/hair-transplant-costs">Hydrating Conditioner</a>
                    <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
                  </div>
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Scalp Care Bundles</div>
                    <a href="/pages/hair-transplant-costs">Hydrate Duo</a>
                    <a href="/pages/hair-transplant-costs">Volume Duo</a>
                    <a href="/pages/hair-transplant-costs">Hydrate Hair Health Pack</a>
                    <a href="/pages/hair-transplant-costs">Volume Hair Health Pack</a>
                    <a href="/pages/hair-transplant-costs">Hydrate Ultimate Pack</a>
                    <a href="/pages/hair-transplant-costs">Volume Ultimate Pack</a>
                    <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
                  </div>
                </div>
                <div className="blog-mega-menu-section flex-[40_1_0%]">
                  <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
                  <div className="blog-item">
                    <img src="/site-assets/81f56a0ecb867524.avif" alt="Best Foods to Support Healthy Hair Growth" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">Best Foods to Support Healthy Hair Growth</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">A balanced diet plays a critical role in maintaining overall health—including the health of your hair and scalp. Nutritional deficiencies can impact the normal hair growth cycle, contributing to ex...</p>
                    </div>
                  </div>
                  <div className="blog-item">
                    <img src="/site-assets/e7d724e1a0a9941d.avif" alt="How Often Should You Really Wash Your Hair?" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">How Often Should You Really Wash Your Hair?</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">One, two, three, one, two, three, wash. How often should we really be washing our hair? Between how sensitive hair can be, and how easy it is to under-or overdo washing, we decided to deep dive int...</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] [box-shadow:rgba(0,0,0,0.3)_0px_0px_8px_0px] ${navigation.activeNavMenu === "about-us" ? "open" : ""}`} id="mega-menu-about-us" aria-hidden={navigation.activeNavMenu !== "about-us"} inert={navigation.activeNavMenu !== "about-us"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container flex-[60_1_0%] justify-between">
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">About Us</div>
                    <a href="/#about-us">The Artistic Clinic Mission</a>
                    <a href="/pages/our-medical-team">Our Medical Team</a>
                    <a href="/pages/our-medical-team">Our Hair Growth Advisors</a>
                    <a href="/pages/personal-assessment">Careers at Artistic Clinic</a>
                  </div>
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Support</div>
                    <a href="/pages/personal-assessment">Get In Touch</a>
                    <a href="/pages/personal-assessment">Customer Support</a>
                    <a href="/pages/personal-assessment">Marketing Enquiries</a>
                  </div>
                </div>
                <div className="blog-mega-menu-section flex-[40_1_0%]">
                  <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
                  <div className="blog-item">
                    <img src="/site-assets/35a8f994fbb3373a.avif" alt="10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">In 2014, Artistic Hair Transplant Centre opened its first hair transplant clinic in Sydney, aiming to change how Australians approach hair restoration. With one doctor and one nurse, our mission was clear: deliver ethical, medically guided care for hair loss. Today, that mission continues - across a national network of doctor-led clinics in Australia and New Zealand.</p>
                    </div>
                  </div>
                  <div className="blog-item">
                    <img src="/site-assets/1d91a9ed60260370.avif" alt="What We've Learned Over The Decade." width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">What We've Learned Over The Decade.</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Over the past decade, Artistic Hair Transplant Centre has grown from a single clinic to a network with locations in Sydney, Melbourne, Brisbane, Perth, the Gold Coast, and Auckland. Each clinic offers in-person consultations and assessments, providing personalised recommendations based on each client’s goals and medical needs.</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className={`mobile-nav-overlay${navigation.mobileMenuOpen ? " open" : ""}`} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden={!navigation.mobileMenuOpen} inert={!navigation.mobileMenuOpen} onClick={event => { if (event.target === event.currentTarget) navigation.closeMobileMenu(); }}>
          <div className="mobile-nav-content [box-shadow:rgba(0,0,0,0.3)_0px_20px_60px] [@media(min-width:760px)_and_(max-width:1149px)]:max-w-[calc(-40px_+_100vw)]">
            <button className="mobile-close-btn justify-center [backdrop-filter:blur(10px)] [box-shadow:rgba(0,0,0,0.15)_0px_2px_10px]" type="button" aria-label="Close menu" onClick={navigation.closeMobileMenu}>×</button>
            <div className="mobile-scroll">
              <div className={`mobile-nav-container flex-col ${navigation.mobileSubmenuTitle ? "show-submenu" : ""}`} id="mobile-container">
                <div className="mobile-main-view flex-1 flex-col" onClick={event => { const target = event.target; if (!(target instanceof Element)) return; const link = target.closest("a.menu-link.has-submenu"); if (!(link instanceof HTMLAnchorElement)) return; event.preventDefault(); navigation.openMobileSubmenu(link); }}>
                  <div className="main-menu-content flex-1">
                    <div className="menu-item">
                      <a className="menu-link"  href="/pages/hair-transplant-costs">
                          Hair Transplant
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link"  href="/#smp">
                          Non-Surgical
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link"  href="/#prp">
                          Scalp Care
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/hair-transplant-before-after">Patient Gallery</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/blogs/news">News &amp; Media</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/our-medical-team">Our Team</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link"  href="/#about-us">
                          About Us
                        </a>
                    </div>
                  </div>
                  <div className={"\x62ottom-section"}>
                    <div className="nav-cta">
                      <a className="button" href="/pages/personal-assessment">
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
                <div className="mobile-submenu-view flex-1 flex-col" role="region" aria-label={navigation.mobileSubmenuTitle} aria-hidden={!navigation.mobileSubmenuTitle}>
                  <div className="submenu-header"><button className="submenu-back justify-center" type="button" aria-label="Back to main menu" onClick={() => { navigation.setMobileSubmenuTitle(""); navigation.setMobileSubmenuMarkup(""); }} /><span className="submenu-title flex-1">{navigation.mobileSubmenuTitle}</span></div>
                  <div className="submenu-content flex-1" id="mobile-submenu-content" dangerouslySetInnerHTML={{ __html: navigation.mobileSubmenuMarkup }} />
                  <div className={"\x62ottom-section"}>
                    <div className="nav-cta">
                      <a className="button" href="/pages/personal-assessment">
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div hidden id="submenu-data">
          <div data-submenu="non-surgical">
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Non-Surgical Solutions</div>
              <a href="/pages/personal-assessment">Prescription Haircare</a>
              <a href="/#prp">Platelet Rich Fibrin</a>
              <a href="/#prp">Growth Factor Therapy</a>
              <a href="/pages/personal-assessment">Low Level Light Therapy</a>
              <a href="/#smp">Scalp Microneedling</a>
              <a href="/#prp">Exomide Scalp Treatment</a>
              <a href="/#fue">View All <span className="view-all-arrow">→</span></a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Hair Loss 101</div>
              <a href="/pages/personal-assessment">Stages of Hair Loss</a>
              <a href="/pages/personal-assessment">Women's Guide to Hair Loss</a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Treatment Clinics</div>
              <a href="/pages/personal-assessment">Artistic Clinic Gold Coast</a>
              <a href="/pages/personal-assessment">Artistic Clinic Brisbane</a>
              <a href="/pages/personal-assessment">Artistic Clinic Melbourne</a>
              <a href="/pages/personal-assessment">Artistic Clinic Sydney</a>
              <a href="/pages/personal-assessment">Artistic Clinic Perth</a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
              <div className="submenu-blog-item">
                <img src="/site-assets/57194e82a5e99a92.avif" alt={"How Hair Grows: Anagen, Catagen, Telogen & Exogen Hair Phases"} width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">How Hair Grows: Anagen, Catagen, Telogen &amp; Exogen Hair Phases</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Ever wondered what’s really happening on your scalp? Hair doesn’t just grow—it cycles. In this edition of Hair Loss 101, we break down the science behind the four distinct stages of hair growth and why understanding them is essential to managing hair thinning or loss.</p>
                </div>
              </div>
              <div className="submenu-blog-item">
                <img src="/site-assets/bdbabf4f7df4a755.webp" alt="6 Common Causes of Hair Loss" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">6 Common Causes of Hair Loss</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">The Norwood Scale, also known as the Norwood-Hamilton Scale, is the standard classification system for male pattern hair loss. Whether you're just starting to notice thinning or exploring hair restoration options, understanding the scale is a helpful first step. Here's everything you need to know.</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
              </div>
            </div>
          </div>
          <div data-submenu="scalp-care">
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Scalp Care Products</div>
              <a href="/pages/hair-transplant-costs">Hair Growth Supplements</a>
              <a href="/pages/hair-transplant-costs">Hair Repair Mask</a>
              <a href="/pages/hair-transplant-costs">Scalp Massager Brush</a>
              <a href="/pages/hair-transplant-costs">Soothing Shampoo</a>
              <a href="/pages/hair-transplant-costs">Volume Conditioner</a>
              <a href="/pages/hair-transplant-costs">Hydrating Conditioner</a>
              <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Scalp Care Bundles</div>
              <a href="/pages/hair-transplant-costs">Hydrate Duo</a>
              <a href="/pages/hair-transplant-costs">Volume Duo</a>
              <a href="/pages/hair-transplant-costs">Hydrate Hair Health Pack</a>
              <a href="/pages/hair-transplant-costs">Volume Hair Health Pack</a>
              <a href="/pages/hair-transplant-costs">Hydrate Ultimate Pack</a>
              <a href="/pages/hair-transplant-costs">Volume Ultimate Pack</a>
              <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
              <div className="submenu-blog-item">
                <img src="/site-assets/bd84c2635873afcc.webp" alt="Best Foods to Support Healthy Hair Growth" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">Best Foods to Support Healthy Hair Growth</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">A balanced diet plays a critical role in maintaining overall health—including the health of your hair and scalp. Nutritional deficiencies can impact the normal hair growth cycle, contributing to ex...</p>
                </div>
              </div>
              <div className="submenu-blog-item">
                <img src="/site-assets/d9526d62295412a7.avif" alt="How Often Should You Really Wash Your Hair?" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">How Often Should You Really Wash Your Hair?</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">One, two, three, one, two, three, wash. How often should we really be washing our hair? Between how sensitive hair can be, and how easy it is to under-or overdo washing, we decided to deep dive int...</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
              </div>
            </div>
          </div>
          <div data-submenu="about-us">
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">About Us</div>
              <a href="/#about-us">The Artistic Clinic Mission</a>
              <a href="/pages/our-medical-team">Our Medical Team</a>
              <a href="/pages/our-medical-team">Our Hair Growth Advisors</a>
              <a href="/pages/personal-assessment">Careers at Artistic Clinic</a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Support</div>
              <a href="/pages/personal-assessment">Get In Touch</a>
              <a href="/pages/personal-assessment">Customer Support</a>
              <a href="/pages/personal-assessment">Marketing Enquiries</a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
              <div className="submenu-blog-item">
                <img src="/site-assets/d7bae5ca677f5c11.webp" alt="10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">In 2014, Artistic Hair Transplant Centre opened its first hair transplant clinic in Sydney, aiming to change how Australians approach hair restoration. With one doctor and one nurse, our mission was clear: deliver ethical, medically guided care for hair loss. Today, that mission continues - across a national network of doctor-led clinics in Australia and New Zealand.</p>
                </div>
              </div>
              <div className="submenu-blog-item">
                <img src="/site-assets/b2eae3c129896236.avif" alt="What We've Learned Over The Decade." width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">What We've Learned Over The Decade.</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Over the past decade, Artistic Hair Transplant Centre has grown from a single clinic to a network with locations in Sydney, Melbourne, Brisbane, Perth, the Gold Coast, and Auckland. Each clinic offers in-person consultations and assessments, providing personalised recommendations based on each client’s goals and medical needs.</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
              </div>
            </div>
          </div>
        </div>
        <div hidden id="submenu-data-ht-hair-transplant">
          <div data-submenu="hair-transplant">
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Hair Transplant Solutions</div>
              <a href="/">
                <span className="solution-title">Hair Transplant →</span>
                <span className="solution-description">A minimally invasive procedure where hairs are extracted individually and restored to thinning areas.</span>
              </a>
              <a href="/pages/hair-transplant-costs">
                <span className="solution-title">Find your pricing →</span>
                <span className="solution-description">Interested in a hair transplant but unsure about costs? Get a personalised quote based on your specific needs and goals.</span>
              </a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Hair Transplant 101</div>
              <a href="/pages/hair-transplant-before-after">Before &amp; Afters</a>
              <a href="/#about-us">Our Method</a>
              <a href="/pages/our-medical-team">Our Medical Team</a>
              <a href="/#about-us">Free Info Guide</a>
              <a href="/pages/personal-assessment">FAQ</a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Transplant Clinics</div>
              <a href="/pages/personal-assessment">Melbourne</a>
              <a href="/pages/personal-assessment">Sydney</a>
              <a href="/pages/personal-assessment">Brisbane</a>
              <a href="/pages/personal-assessment">Perth</a>
              <a href="/pages/personal-assessment">Gold Coast</a>
              <a href="/pages/personal-assessment">Auckland</a>
            </div>
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
              <div className="submenu-blog-item">
                <img src="/site-assets/900574e1ffda3733.avif" alt="How to Choose a Safe Hair Transplant Clinic in Australia" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">How to Choose a Safe Hair Transplant Clinic in Australia</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Hair restoration is becoming more common in Australia, but not all providers meet the same medical standards. In this article, Dr Anwar from Artistic Hair Transplant Centre Sydney explains the key red flags to look for when choosing a hair transplant clinic—so you can make a safe, informed decision.</p>
                </div>
              </div>
              <div className="submenu-blog-item">
                <img src="/site-assets/dcdc0d8710d60466.avif" alt="Your Hair Transplant Timeline: What to Expect Before, During and..." width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">Your Hair Transplant Timeline: What to Expect Before, During and...</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Considering hair restoration? In this edition of Hair Loss 101, we walk you through what to expect before, during, and after a procedure at Artistic Hair Transplant Centre, using our refined approach to follicular unit extraction (FUE) with a focus on precision and comfort.</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="shopify-section shopify-section--privacy-banner" id="shopify-section-sections--28561288200480__privacy-banner">
        <div data-ce="privacy-bar" className="privacy-bar" hidden>
          <div className="privacy-bar__inner [@media_screen_and_(min-width:700px)]:max-w-[445px]">
            <button className="privacy-bar__close" type="button" data-action="close">
              <span className={"\x73r-only"}>Close</span>
              <svg className="icon" role="presentation" strokeWidth="2" width="10" height="10" viewBox="0 0 10 10" {...({ focusable: "false" } as any)}>
                <path d="m.757.757 8.486 8.486m-8.486 0L9.243.757" stroke="currentColor" />
              </svg>
            </button>
            <div className="v-stack gap-4">
              <div className="v-stack gap-2">
                <p className="bold">Cookie policy</p>
                <div className="prose text-xs">
                  <p>We use cookies and similar technologies to provide the best experience on our website. Refer to our Privacy Policy for more information.</p>
                </div>
              </div>
              <div className={"\x68-stack gap-2"}><button className="button button--sm" type="button" data-action="accept">Accept</button><button className="button button--sm button--subdued" type="button" data-action="decline">Decline</button></div>
            </div>
          </div>
        </div>
      </div>
      <div className="shopify-section" id="shopify-section-sections--28561288200480__cart-drawer">
        <div data-ce="cart-drawer" className="cart-drawer drawer drawer--lg lov-shadow-0" aria-hidden={overlayOpen3 === null ? undefined : !overlayOpen3} data-import-dialog-5={overlayOpen3 === null ? undefined : overlayOpen3 ? "open" : "closed"} data-site-import-open={overlayOpen3 ? "true" : "false"} inert={overlayOpen3 === null ? false : !overlayOpen3} ref={node => { dialogRef2.current = node; }} id="cart-drawer" role="dialog" aria-modal="true">
          <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen3(false); }} part="outside-close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-0">
            <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-0" {...({ focusable: "false" } as any)}>
              <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-0" />
            </svg>
          </button>
          <div part="overlay" data-ce-shadow-root="lov-shadow-0" />
          <div part="content" data-ce-shadow-root="lov-shadow-0">
            <header part="header" hidden data-ce-shadow-root="lov-shadow-0">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen3(false); }} part="close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-0">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-0" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-0" />
                </svg>
              </button>
            </header>
            <div part="body" data-ce-shadow-root="lov-shadow-0">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen3(false); }} is="close-button" aria-label="Close" data-ce-shadow-slot="lov-shadow-0">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" />
                </svg>
              </button>
              <div className={"empty-state \x61lign-self-center"} data-ce-shadow-slot="lov-shadow-0">
                <div className="empty-state__icon-wrapper">
                  <svg className="icon" role="presentation" strokeWidth="1" width="32" height="32" viewBox="0 0 22 22" {...({ focusable: "false" } as any)}>
                    <path d="M11 7H3.577A2 2 0 0 0 1.64 9.497l2.051 8A2 2 0 0 0 5.63 19H16.37a2 2 0 0 0 1.937-1.503l2.052-8A2 2 0 0 0 18.422 7H11Zm0 0V1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="count-bubble count-bubble--lg">0</span>
                </div>
                <div className="prose">
                  <p className="h5">Your cart is empty</p>
                  <a className="button button--xl" href="/pages/hair-transplant-costs">Continue shopping</a>
                </div>
              </div>
            </div>
            <footer part="footer" hidden data-ce-shadow-root="lov-shadow-0" />
          </div>
        </div>
      </div>
      <div className="shopify-section" id="shopify-section-sections--28561288200480__search-drawer">
        <div data-ce="search-drawer" className="search-drawer drawer drawer--lg show-close-cursor lov-shadow-1" hidden={openMenu0 === "observed-0" ? undefined : (true)} inert={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { right: "0px", top: "0px", opacity: "1", visibility: "visible" } : ({ right: "0px", top: "0px", opacity: "0", visibility: "hidden", display: "none" })} id="search-drawer" role="dialog" aria-modal="true" data-site-import-open={openMenu0 === "observed-0" ? "true" : "false"} data-site-import-observed-popup="">
          <button style={{ opacity: "0" }} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} part="outside-close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-1">
            <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-1" {...({ focusable: "false" } as any)}>
              <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-1" />
            </svg>
          </button>
          <div part="overlay" data-ce-shadow-root="lov-shadow-1" />
          <div style={{ clipPath: "inset(0 0 0 0 round var(--rounded-sm);;" } as CSSProperties} part="content" data-ce-shadow-root="lov-shadow-1">
            <header style={{ opacity: "1" }} part="header" hidden data-ce-shadow-root="lov-shadow-1">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} part="close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-1">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-1" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-1" />
                </svg>
              </button>
            </header>
            <div style={{ opacity: "0" }} part="body" data-ce-shadow-root="lov-shadow-1">
              <form className={"v-stack gap-5 \x73m:\x67ap-8"} method="get" role="search" data-hs-cf-bound="true" data-ce-shadow-slot="lov-shadow-1">
                <div className="search-input"><input type="search" name="q" placeholder="Search for..." autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck="false" aria-label="Search" /><button className="text-subdued" type="reset">Clear</button><button onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button" is="close-button">{"\n        "}<span className={"\x73r-only"}>Close</span><svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>{"\n        "}<path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" />{"\n      "}</svg></button></div>
                <input type="hidden" name="type" defaultValue="article,page" />
                <div data-ce="predictive-search" className="predictive-search" {...({ "section-id": "sections--28561288200480__search-drawer&resources[type]=article,page,query,product,collection" } as any)} />
              </form>
            </div>
            <footer style={{ opacity: "1" }} part="footer" hidden data-ce-shadow-root="lov-shadow-1" />
          </div>
        </div>
      </div>
      <div data-ce="cart-notification-drawer" className="quick-buy-drawer drawer lov-shadow-3" role="dialog" aria-modal="true" {...({ "open-from": "bottom" } as any)}>
        <button part="outside-close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-3">
          <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-3" {...({ focusable: "false" } as any)}>
            <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-3" />
          </svg>
        </button>
        <div part="overlay" data-ce-shadow-root="lov-shadow-3" />
        <div part="content" data-ce-shadow-root="lov-shadow-3">
          <header part="header" hidden data-ce-shadow-root="lov-shadow-3">
            <button part="close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-3">
              <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-3" {...({ focusable: "false" } as any)}>
                <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-3" />
              </svg>
            </button>
          </header>
          <div part="body" data-ce-shadow-root="lov-shadow-3" />
          <footer part="footer" hidden data-ce-shadow-root="lov-shadow-3" />
        </div>
      </div>
      <main className="anchor" role="main" id="main">
        <div hidden>
        <ImportedSectionHairTransplantCosts />
        <ImportedSectionChoosingQualityForThe />
        <ImportedSectionWhatYourInvestmentCovers />
        <ImportedSectionFactorsThatInfluenceHair />
        <ImportedSectionWhatYourHairTells />
        <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_iFKzEJ">
          <div className="section section-full">
            <section className="gcp [max-width:100vw]" id="process" aria-labelledby="gcp-h2">
              <div className="gcp__wrap flex-col max-w-[1240px]">
                <div className="gcp__head flex-wrap justify-between">
                  <div className="gcp__headtxt max-w-[720px]">
                    <h2 className="gcp__h2 normal-case text-balance [letter-spacing:-0.02em]" id="gcp-h2">Your hair restoration process, simplified</h2>
                    <h3 className="gcp__h3 normal-case [letter-spacing:0px]">No Obligation Quote</h3>
                    <p className="gcp__intro">We understand how big a hair transplant procedure can be for you. That's why we've made it as easy as possible to secure a no-obligation quote for your procedure. The typical discovery process goes like this:</p>
                  </div>
                  <a className="gcp__cta flex-none justify-center min-h-[56px] normal-case whitespace-nowrap [letter-spacing:0px]" href="/pages/personal-assessment">Book a free discovery call<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                </div>
                <div className="gcp__track" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span className="[box-shadow:rgba(54,22,119,0.15)_0px_0px_0px_5px]" />
                </div>
                <ol ref={processStepsRef} className={isMobile ? "gcp__steps" : "gcp__steps is-end"}>
                  <li className="gcp__step">
                    <div className="gcp__top">
                      <span className="gcp__icon" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                        </svg>
                      </span>
                      <span className="gcp__tag">Free</span>
                    </div>
                    <h4 className="gcp__title">Inclusive discovery call</h4>
                    <p className="gcp__body">Reach out to us online or over the phone for a free 15-minute call with a hair growth advisor.</p>
                  </li>
                  <li className="gcp__step">
                    <div className="gcp__top">
                      <span className="gcp__icon" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 21h18" />
                          <path d="M5 21V8l7-5 7 5v13" />
                          <path d="M10 21v-5h4v5" />
                          <path d="M12 9v3" />
                          <path d="M10.5 10.5h3" />
                        </svg>
                      </span>
                      <span className="gcp__tag">In clinic</span>
                    </div>
                    <h4 className="gcp__title">Consultation</h4>
                    <p className="gcp__body">Attend an in-person clinic consultation to discuss your hair loss concerns, ask questions, and explain potential treatment options.</p>
                  </li>
                  <li className="gcp__step">
                    <div className="gcp__top">
                      <span className="gcp__icon" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="7" />
                          <path d="m21 21-4.3-4.3" />
                          <path d="M8 11h6" />
                          <path d="M11 8v6" />
                        </svg>
                      </span>
                      <span className="gcp__tag">If eligible</span>
                    </div>
                    <h4 className="gcp__title">Scalp Assessment</h4>
                    <p className="gcp__body">If you are eligible, you can attend an in-person appointment for a detailed scalp evaluation and physical examination.</p>
                  </li>
                  <li className="gcp__step">
                    <div className="gcp__top">
                      <span className="gcp__icon" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="3" width="14" height="18" rx="2" />
                          <path d="M9 3v2h6V3" />
                          <path d="m9 13 2 2 4-4" />
                        </svg>
                      </span>
                      <span className="gcp__tag">Doctor-led</span>
                    </div>
                    <h4 className="gcp__title">Personalised treatment plan</h4>
                    <p className="gcp__body">After the assessment, we will present you with a bespoke treatment plan designed for your specific hair restoration goals, led by an AHPRA-registered doctor.</p>
                  </li>
                  <li className="gcp__step gcp__step--final">
                    <div className="gcp__top">
                      <span className="gcp__icon" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                          <path d="m9 15 2 2 4-4" />
                        </svg>
                      </span>
                      <span className="gcp__tag">In writing</span>
                    </div>
                    <h4 className="gcp__title">Up-front quote</h4>
                    <p className="gcp__body">We provide you with everything you need, so you can decide if a Artistic Clinic hair transplant is the way to go. No hidden costs or obligations.</p>
                  </li>
                </ol>
                <div className="gcp__nav justify-between">
                  <p className="gcp__hint" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
              Swipe through the five steps
            </p>
                  <div className="gcp__arrows"><button className="gcp__arrow justify-center [box-shadow:none]" type="button" data-dir="-1" aria-label="Previous step" disabled={!processCanScrollPrevious} onClick={() => scrollProcessSteps(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button className="gcp__arrow justify-center [box-shadow:none]" type="button" data-dir="1" aria-label="Next step" disabled={!processCanScrollNext} onClick={() => scrollProcessSteps(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
                </div>
                <p className="gcp__close max-w-[46em]">From there, you can choose to commit to your plan, or end the conversation without any issues.</p>
              </div>
            </section>
          </div>
        </section>
        <ImportedSectionMeetTheDoctorsAt />
        <div className="shopify-section" id="shopify-section-template--28561299636512__gro_results_rail_9YggXK">
          <ImportedSectionChosenByOver15 />
        </div>
        <ImportedSectionWeUnderstandCostMatters />
        <ImportedSectionWhyChooseGroClinics />
        <ImportedSectionFrequentlyAskedQuestions />
        <ImportedSectionChooseATimeThat />
        </div>
        <section className="shopify-section">
          <div className="section section-full">
            <section className="gch [max-width:100vw]" aria-labelledby="artistic-assessment-heading">
              <div className="gch__wrap flex-wrap max-w-[1240px] [@media(max-width:600px)]:flex-col">
                <div className="gch__left flex-[1_1_460px] flex-col [min-width:0px]">
                  <p className="gch__eyebrow uppercase [letter-spacing:0.08em]">Artistic Hair Transplant Centre · Nairobi</p>
                  <h1 className="gch__h1 normal-case [letter-spacing:0px]" id="artistic-assessment-heading">FUE Hair Transplant Procedure</h1>
                  <h2 className="gch__h2 max-w-[14em] normal-case text-balance [letter-spacing:-0.03em]">What is it?</h2>
                  <div className="gch__copy flex-col max-w-[34em]">
                    <p className="gch__p1">FUE (Follicular Unit Extraction) is the most advanced technology currently available in the field of hair transplant and hair restoration. It involves replacing lost areas of hair by implanting healthy hair follicles extracted from other areas of the scalp.</p>
                    <p className="gch__more">The donor area is usually selected from the back of the scalp, where a large volume of hair grows naturally. Not everyone is a suitable candidate. Age and the extent of hair loss are among the factors used to assess suitability.</p>
                  </div>
                  <div className="gcf__links flex-wrap gap-[8px]">
                    <a className="gch__cta justify-center min-h-[56px] normal-case whitespace-nowrap [letter-spacing:0px]" href="/pages/hair-transplant-costs">Hair Calculator</a>
                    <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment">Get My Personal Assessment</a>
                  </div>
                  <a className="gro-phone-pill gro-phone-pill--light gap-[10px] justify-center min-h-[52px]" href="tel:+254722691272">Call +254 722 691 272</a>
                </div>
                <div className="gch__right [min-width:0px]">
                  <img src="https://static.wixstatic.com/media/949d69_948f998ae7f34a1fb0c9c07c014453c1~mv2.jpg/v1/crop/x_151%2Cy_66%2Cw_446%2Ch_397/fill/w_361%2Ch_317%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/hair%20procedure%20done%20artistic%20clinic.jpg" alt="FUE hair transplant procedure at Artistic Hair Transplant Centre" loading="lazy" />
                </div>
              </div>
            </section>
          </div>
        </section>
        <ImportedFooter />
      </main>
      <div style={{ height: "0px", width: "0px", position: "fixed", visibility: "hidden", overflow: "hidden", zIndex: "-100", margin: "0px", padding: "0px", border: "0px" } as CSSProperties} tabIndex={-1} aria-hidden="true" id="web-pixels-manager-sandbox-container" data-shopify-privacy="exclude" />
      <div className="shopify-section" id="shopify-section-gro-booking-modal" />
      <div className="shopify-section" id="shopify-section-gro-booking-cta">
        <div className="gro-booking-cta [backdrop-filter:blur(18px)_saturate(160%)] [box-shadow:rgba(22,20,51,0.08)_0px_-8px_28px]" id="gro-booking-cta-gro-booking-cta" data-gro-booking-cta="" data-hours-enabled="true" data-hours-tz="Australia/Sydney" data-hours-open="9" data-hours-close="16" data-hours-days="Mon,Tue,Wed,Thu,Fri," data-gro-ready="true" data-ready="true">
          <a className="gro-booking-cta__button gro-booking-cta__button--filled justify-center min-h-[52px] normal-case whitespace-nowrap [box-shadow:rgba(22,20,51,0.28)_0px_12px_26px] [letter-spacing:0px]" aria-label="BOOK NOW" href="/pages/personal-assessment">BOOK NOW
      </a>
          <a className="gro-booking-cta__button gro-booking-cta__button--icon-circle flex-[0_0_52px] justify-center min-h-[52px] normal-case whitespace-nowrap [box-shadow:rgba(22,20,51,0.12)_0px_6px_16px] [letter-spacing:0px]" aria-label="Call" data-hours-only="true" hidden href="tel:+254722691272">
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.14.99.38 1.95.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.32 1.82.56 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
      <div className="shopify-section" id="shopify-section-gro-rri-modal">
        <dialog className="rriModal [box-shadow:rgba(0,0,0,0.3)_0px_24px_60px] [@media(max-width:600px)]:[max-width:100vw] backdrop:[backdrop-filter:blur(2px)]" id="gro-rri-modal" aria-labelledby="gro-rri-modal-heading">
          <div className="rriModal__card flex-col">
            <button className="rriModal__close justify-center" type="button" data-rri-close="" aria-label={"Close Risk & Recovery information"}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="rriModal__scroll">
              <span className="rri__eyebrow uppercase [letter-spacing:0.1em]">IMPORTANT INFORMATION</span>
              <h2 className="rri__heading h2">Hair Transplant Procedure Risk &amp; Recovery Information</h2>
              <div className="rri__notice">
                <div className="prose">
                  <div>
                    <p>This document provides general information about hair transplant procedures, including associated risks and recovery. It is intended for public access and does not replace a clinical consultation with a registered medical practitioner. All procedures at Artistic Hair Transplant Centre are performed by registered medical practitioners. Individual outcomes, risks, and recovery timelines vary. Speak with your Artistic Clinic doctor for information specific to your situation.</p>
                  </div>
                </div>
              </div>
              <div className="rri__sections flex-col">
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">1. What Is a Hair Transplant Procedure?</h3>
                  <div className="prose">
                    <div>
                      <p>A hair transplant is a medical procedure in which hair follicles are extracted from a donor area (typically the back or sides of the scalp) and implanted into areas experiencing hair thinning or loss. At Artistic Hair Transplant Centre, this is performed using the Follicular Unit Extraction (FUE) technique.</p>
                      <p>The procedure involves the use of local anaesthetic, small circular incisions to extract individual follicular units, and their implantation into the recipient area. It is performed under sterile conditions by a registered medical practitioner.</p>
                      <p>Hair transplants are a higher risk non-surgical cosmetic procedure. They require careful consideration, a thorough clinical consultation, and informed decision-making. This document is designed to support that process.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">2. Alternative Options</h3>
                  <div className="prose">
                    <div>
                      <p> hair transplant is not the only option for addressing hair loss. Alternatives include, but are not limited to:</p>
                      <ul>
                        <li>Hairpieces or hair systems</li>
                        <li>Prescription medications such as minoxidil or finasteride (subject to clinical assessment and prescription)</li>
                        <li>Other hair restoration procedures such as FUT (Follicular Unit Transplantation)</li>
                        <li>No treatment - hair loss is a natural variation and does not require medical intervention</li>
                      </ul>
                      <p>Your Artistic Clinic doctor will discuss all relevant options with you during your consultation. A hair transplant may not be appropriate for everyone.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">3. Common Side Effects</h3>
                  <div className="prose">
                    <div>
                      <p>The following side effects are commonly experienced following a hair transplant procedure. They are generally temporary and resolve with time and appropriate aftercare.</p>
                      <p><strong>Pain and Discomfort</strong> - Discomfort is common during and after the procedure. The degree varies between individuals. Local anaesthetic is administered to manage pain during the procedure.</p>
                      <p><strong>Swelling</strong> - Swelling of the forehead or eyelids may develop and usually resolves within approximately one week.</p>
                      <p><strong>Minor Bleeding and Bruising</strong> - Spot bleeding may occur at the donor or recipient site and is typically controllable with pressure.</p>
                      <p><strong>Redness or Inflammation</strong> - Redness in the implanted area usually resolves within 3 months but may persist for up to 6 months or longer in some individuals.</p>
                      <p><strong>Crusting and Scabbing</strong> - Small scabs may form in the recipient area, typically resolving within 7-10 days.</p>
                      <p><strong>Itching, Numbness or Tingling</strong> - These sensations may occur and typically resolve within 6 to 9 months. In rare cases, nerve-related numbness or discomfort may persist for longer.</p>
                      <p><strong>Ingrown Hairs</strong> - Ingrown hairs are possible as transplanted follicles regrow.</p>
                      <p><strong>Pigmentation Changes</strong> - Temporary darkening or lightening of the skin in treated areas may occur, usually resolving within months.</p>
                      <p><strong>Telogen Effluvium (Shock Loss)</strong> - Temporary shedding of native (non-transplanted) hairs may occur following the procedure and usually resolves over time.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">4. Less Common and Rare Complications</h3>
                  <div className="prose">
                    <div>
                      <p>The following complications are less common but possible. Some may require additional medical treatment.</p>
                      <p><strong>Infection / Folliculitis</strong> - Infection risk is inherent to any procedure involving incisions. Folliculitis (inflammation of hair follicles) may occur and will be monitored. In rare cases, further medical intervention may be required.</p>
                      <p><strong>Scarring</strong> - FUE involves small circular incisions which may leave tiny white scars in the donor area. Hypertrophic or keloid scarring is rare but possible, depending on individual healing.</p>
                      <p><strong>Poor Graft Growth</strong> - In some cases, transplanted grafts may not grow as expected. Factors including smoking, underlying medical conditions, and non-compliance with aftercare can affect graft survival. There is no guarantee of complete or uniform growth.</p>
                      <p><strong>Overharvesting and Donor Area Thinning</strong> - Excessive removal of grafts may lead to noticeable thinning in the donor area, particularly in individuals with limited donor hair.</p>
                      <p><strong>Poor Angulation or Unnatural Appearance</strong> - If grafts are not implanted at the correct angle, direction, or density, hair may grow in an unnatural pattern. Corrective procedures may be required.</p>
                      <p><strong>Reaction to Anaesthetics or Medications</strong> - Allergic reactions to local anaesthetics or other medications used during the procedure may occur, ranging from mild to severe.</p>
                      <p><strong>Cysts</strong> - Small, benign cysts may form in the recipient area if hair follicles become trapped under the skin.</p>
                      <p><strong>Persistent Redness or Visible Extraction Sites</strong> - Some individuals, particularly those with fair skin, may experience prolonged redness or visible extraction marks beyond the usual healing period.</p>
                      <p><strong>Prolonged Swelling</strong> - While swelling typically resolves within a week, in rare cases it may persist for longer.</p>
                      <p><strong>Skin Necrosis (Very Rare)</strong> - Poor blood supply or excessive trauma may lead to localised skin death (necrosis). This risk is higher in smokers or individuals with vascular conditions.</p>
                      <p><strong>Excessive Scarring (Very Rare)</strong> - While FUE is associated with minimal scarring, some individuals may develop more noticeable scarring due to individual differences in healing.</p>
                      <p><strong>Need for Further Procedures</strong> - In some cases, corrective procedure or additional sessions may be required to refine the outcome or address areas of poor growth.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">5. Recovery Information</h3>
                  <div className="prose">
                    <div>
                      <p>Recovery from a hair transplant requires time and careful aftercare. The following is general guidance - your Artistic Clinic doctor will provide specific post-operative instructions tailored to your procedure.</p>
                      <p>
                        <strong>Immediate Post-Procedure (Days 1-7)</strong>
                      </p>
                      <ul>
                        <li>Swelling, redness, and tenderness in both donor and recipient areas is expected</li>
                        <li>Small scabs will form and should not be picked or scratched</li>
                        <li>Strenuous physical activity should be avoided</li>
                        <li>Direct sun exposure to the scalp should be avoided</li>
                        <li>You may need time away from work depending on the nature of your role</li>
                      </ul>
                      <p>
                        <strong>Weeks 2-4</strong>
                      </p>
                      <ul>
                        <li>Scabbing typically resolves by day 7-10</li>
                        <li>Some transplanted hairs may shed - this is normal (telogen effluvium) and does not indicate failure</li>
                        <li>Continued avoidance of strenuous activity is recommended</li>
                      </ul>
                      <p>
                        <strong>Months 3-12</strong>
                      </p>
                      <ul>
                        <li>Initial hair regrowth typically begins around 3 to 4 months post-procedure</li>
                        <li>Noticeable improvements in thickness and density are generally visible from around 6 months</li>
                        <li>Full results are typically visible around 12 months post-procedure</li>
                        <li>In some cases, results may continue to improve up to 18 months</li>
                      </ul>
                      <p>Recovery timelines vary between individuals. Factors including age, general health, the size of the procedure, and adherence to aftercare instructions all affect how quickly you heal and how results develop.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">6. Limitations and Important Considerations</h3>
                  <div className="prose">
                    <div>
                      <ul>
                        <li>A hair transplant does not prevent future hair loss. Hair loss may continue in untreated areas. Ongoing medical treatments such as finasteride or minoxidil may be recommended to help maintain results.</li>
                        <li>There is no guarantee of permanent, complete, or uniform hair restoration. Outcomes depend on factors including genetics, age, health, hair characteristics, and adherence to aftercare.</li>
                        <li>Additional sessions may be required. Depending on ongoing hair loss or desired density, further procedures may be needed in the future.</li>
                        <li>90% graft survival is a general expectation, not a guarantee. Individual graft survival rates vary and cannot be predicted with certainty in advance.</li>
                        <li>Results take time. Full results are typically not visible until 12 months post-procedure. Assessing outcomes before this point may not reflect the final result.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">7. Who May Not Be Suitable for a Hair Transplant</h3>
                  <div className="prose">
                    <div>
                      <p>A hair transplant is not appropriate for everyone. Your Artistic Clinic doctor will assess your suitability during a clinical consultation. Factors that may affect suitability include:</p>
                      <ul>
                        <li>Insufficient donor hair density</li>
                        <li>Certain medical conditions or medications</li>
                        <li>Active scalp conditions</li>
                        <li>Smoking (which increases complication risk)</li>
                        <li>Unrealistic expectations of outcome</li>
                        <li>Age - particularly younger individuals where the pattern of future hair loss cannot yet be predicted</li>
                      </ul>
                      <p>If you are not suitable for a hair transplant, your Artistic Clinic doctor will discuss alternative options with you.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">8. Making an Informed Decision</h3>
                  <div className="prose">
                    <div>
                      <p>A hair transplant is a significant medical procedure. The decision to proceed should be made carefully, with full understanding of the risks, recovery, limitations, and alternatives outlined in this document.</p>
                      <p>Before proceeding, you should have the opportunity to:</p>
                      <ul>
                        <li>Ask all questions and receive clear answers from your treating doctor</li>
                        <li>Understand the realistic range of outcomes for your individual situation</li>
                        <li>Consider alternatives</li>
                        <li>Review and sign a detailed consent form</li>
                        <li>Take adequate time to make your decision without pressure</li>
                      </ul>
                      <p>If you have concerns about your suitability, the procedure, or any aspect of your care, speak directly with your Artistic Clinic doctor. You are not obligated to proceed and may withdraw consent at any time prior to the procedure.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rri__footer flex-wrap justify-between">
                <p className="rri__meta">Version 1.0 · Last updated 7 May 2026</p>
                <a className="rri__pdf-button whitespace-nowrap" href="/pages/hair-transplant-costs">Download Full PDF</a>
              </div>
              <div className="rri__disclaimer prose">
                <div>
                  <p>This document is provided for public information purposes only and does not constitute medical advice. It does not replace a clinical consultation with a registered medical practitioner. Individual outcomes vary. Artistic Hair Transplant Centre procedures are performed by registered medical practitioners. This document has been prepared in accordance with AHPRA Guidelines for Advertising Higher Risk Non-Surgical Cosmetic Procedures (September 2025).</p>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </div>
      <div id="shopify-block-AY3pVa3ZJR0E3aHF6e__10436698916776057164" />
      <div id="shopify-block-ARExFU25Wa0dyOGZGU__6251270934270006384" />
      <div data-ce="shop-cart-sync" data-instance-id="0064ec83-b19e-4472-9793-b5a096e7f294" />
      <div className="go2933276541 go2369186930 [backface-visibility:hidden]" id="hs-web-interactives-top-anchor">
        <div className="go1632949049" id="hs-interactives-modal-overlay" />
      </div>
      <div className="go2933276541 go1348078617 [backface-visibility:hidden]" id="hs-web-interactives-bottom-anchor" />
      <div id="hs-web-interactives-floating-container">
        <div className="go2417249464 go613305155" id="hs-web-interactives-floating-top-left-anchor" />
        <div className="go2417249464 go471583506" id="hs-web-interactives-floating-top-right-anchor" />
        <div className="go2417249464 go3921366393" id="hs-web-interactives-floating-bottom-left-anchor" />
        <div className="go2417249464 go3967842156" id="hs-web-interactives-floating-bottom-right-anchor" />
      </div>
      <div style={{ position: "fixed", left: "0px", top: "0px", width: "0px", height: "0px", visibility: "hidden", pointerEvents: "none", paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }} aria-hidden="true" />
    </>
  );
}

function ImportedSectionHairTransplantCosts() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_RAyPqJ">
      <div className="section section-full">
        <section className="gch [max-width:100vw]" id="gro-costs-hero" aria-labelledby="gch-h1">
          <div className="gch__wrap flex-wrap max-w-[1240px] [@media(max-width:600px)]:flex-col">
            <div className="gch__left flex-[1_1_460px] flex-col [min-width:0px]">
              <h1 className="gch__h1 normal-case [letter-spacing:0px]" id="gch-h1">Hair Restoration Assessment</h1>
              <h2 className="gch__h2 max-w-[14em] normal-case text-balance [letter-spacing:-0.03em]"><span>Let’s talk about</span> your options and quote.</h2>
              <div className="gch__copy flex-col max-w-[34em]">
                <p className="gch__p1 [@media(max-width:600px)]:[-webkit-box-orient:vertical] [@media(max-width:600px)]:[-webkit-line-clamp:2]">A hair transplant is a big long-term step in your life. It's natural to want to know more, from pricing to the procedure. But hair transplant pricing isn't one-size-fits-all.</p>
                <p className="gch__more" id="gch-more">At Artistic Clinic, we assess your individual needs to provide an accurate estimate, with no hidden fees or surprise costs. From early signs of hair loss to late-stage balding, we tailor our plan to what's right for you.</p>
                <button className="gch__toggle self-start min-h-[40px] [box-shadow:none] [letter-spacing:0px] [text-decoration:underline_rgba(20,18,32,0.3)] [text-underline-offset:6px]" type="button" aria-expanded="false" aria-controls="gch-more">{"\n          "}<span>Read more</span>{"\n          "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>{"\n        "}</button>
              </div>
              <a className="gch__docslink self-start" aria-label="Meet the Artistic Hair Transplant Centre doctors" href="/pages/our-medical-team">
                <ul className="gch__docs">
                  <li className="[box-shadow:0_0_0_3px_var(--gch-bg),0_6px_14px_rgba(22,20,51,.12)]">
                    <img src="/site-assets/27605484057f2a10.avif" alt="Dr Adam Cho, Artistic Hair Transplant Centre Sydney" width="46" height="46" decoding="async" />
                  </li>
                  <li className="[box-shadow:0_0_0_3px_var(--gch-bg),0_6px_14px_rgba(22,20,51,.12)]">
                    <img src="/site-assets/98e205cd7c47290e.webp" alt="Dr Diana Phan, Artistic Hair Transplant Centre Melbourne" width="46" height="46" decoding="async" />
                  </li>
                  <li className="[box-shadow:0_0_0_3px_var(--gch-bg),0_6px_14px_rgba(22,20,51,.12)]">
                    <img src="/site-assets/c584e4534d071d93.webp" alt="Dr David Ballantyne, Artistic Hair Transplant Centre Gold Coast" width="46" height="46" decoding="async" />
                  </li>
                  <li className="[box-shadow:0_0_0_3px_var(--gch-bg),0_6px_14px_rgba(22,20,51,.12)]">
                    <img src="/site-assets/3c2e9305868e459f.webp" alt="Dr Gamze Aksakal, Artistic Hair Transplant Centre Brisbane" width="46" height="46" decoding="async" />
                  </li>
                  <li className="[box-shadow:0_0_0_3px_var(--gch-bg),0_6px_14px_rgba(22,20,51,.12)]">
                    <img src="/site-assets/059f290c7f331506.webp" alt="Dr Anwar Al-Abedi, Artistic Hair Transplant Centre Sydney" width="46" height="46" decoding="async" />
                  </li>
                  <li className="gch__docs-more justify-center [box-shadow:0_0_0_3px_var(--gch-bg),0_6px_14px_rgba(22,20,51,.12)]" aria-hidden="true">+5</li>
                </ul>
              </a>
            </div>
            <div className="gch__right [min-width:0px]">
              <div className="gch__card flex-col [box-shadow:rgba(22,20,51,0.18)_0px_40px_90px]" style={{ opacity: "1" }}>
                <span className="gch__eyebrow uppercase [letter-spacing:0.12em]">Free cost estimate</span>
                <h2 className="gch__cardtitle normal-case text-balance [letter-spacing:-0.02em]">Get your estimate in 3 quick steps</h2>
                <div className="gch__form min-h-[330px]">
                  <div style={{ height: "536px" }} data-region="na1" data-form-id="fbddb63d-e6c7-4728-85f8-67b56cb3eddd" data-portal-id="43910865">
                    <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" style={{ borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", height: "100%", width: "100%" } as CSSProperties} src={"https://js.hsforms.net/ui-forms-embed-components-app/frame.html?_hsPortalId=43910865&_hsFormId=fbddb63d-e6c7-4728-85f8-67b56cb3eddd&_hsIsQa=false&_hsHublet=na1&_hsDisableScriptloader=true&_hsDisableRedirect=true&_hsInstanceId=f245a315-222d-4991-abbd-5fd7d774ae62"} data-test-id="embedded-form-fbddb63d-e6c7-4728-85f8-67b56cb3eddd" title="Form" {...({ scrolling: "no" } as any)} />
                  </div>
                </div>
                <p className="gch__fine text-center">An estimate is general information. Your quote follows a clinical assessment.</p>
              </div>
              <div className="gch__chip [box-shadow:rgba(22,20,51,0.16)_0px_20px_48px] [@media(max-width:600px)]:self-center" aria-hidden="true"><span className="gch__chipicon flex-none justify-center">{"\n          "}<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="m9 15 2 2 4-4" /></svg>{"\n        "}</span><span className="gch__chiptext flex-col"><small className="uppercase [letter-spacing:0.12em]">Your quote</small><span className="whitespace-nowrap">In writing, before you decide</span></span></div>
            </div>
            <ul className="gch__proof">
              <li className="[min-width:0px]"><span className="gch__icon flex-none justify-center [box-shadow:rgba(22,20,51,0.06)_0px_6px_16px]" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></span><span className="flex-col"><strong>No hidden fees</strong><small>or surprise costs</small></span></li>
              <li className="[min-width:0px]"><span className="gch__icon flex-none justify-center [box-shadow:rgba(22,20,51,0.06)_0px_6px_16px]" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg></span><span className="flex-col"><strong>Tailored</strong><small>to your individual needs</small></span></li>
              <li className="[min-width:0px]"><span className="gch__icon flex-none justify-center [box-shadow:rgba(22,20,51,0.06)_0px_6px_16px]" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8" /><path d="M8 17h5" /></svg></span><span className="flex-col"><strong>In writing</strong><small>an exact figure before you commit</small></span></li>
              <li className="gch__proof-legit [min-width:0px]">
                <a href="/pages/our-medical-team">
                  <img src="/site-assets/4a6947b66f7f9b75.png" alt="Artistic Hair Transplant Centre team" width="40" height="40" loading="lazy" decoding="async" />
                  <span className="flex-col">
                    <strong>Artistic Clinic Team</strong>
                    <small>Hair restoration in Nairobi</small>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionChoosingQualityForThe() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_7rVmyq">
      <div className="section section-full">
        <section className="gcq [max-width:100vw]" id="quality" aria-labelledby="gcq-h2">
          <div className="gcq__wrap flex-wrap max-w-[1240px] [@media(max-width:600px)]:flex-col">
            <div className="gcq__media [min-width:0px] [@media(max-width:600px)]:max-w-none [@media(min-width:601px)_and_(max-width:1023px)]:max-w-none">
              <figure className="gcq__frame">
                <img src="/site-assets/5066bcb7704ac954.avif" srcSet="/site-assets/eb419e1f20d3a05a.avif 600w, /site-assets/5066bcb7704ac954.avif 1000w" sizes="(max-width:600px) 100vw, 460px" alt="Dr Hisham Khalid performing an FUE hair transplant at Artistic Hair Transplant Centre" width="800" height="1000" loading="lazy" decoding="async" />
              </figure>
            </div>
            <div className="gcq__copy flex-[1_1_480px] flex-col [min-width:0px]">
              <h2 className="gcq__h2 max-w-[18em] normal-case text-balance [letter-spacing:-0.02em]" id="gcq-h2">Choosing quality <span>for the long term</span></h2>
              <p className="gcq__lead max-w-[36em]">Pricing doesn't tell the whole story with <a href="/">hair transplants</a>. More grafts don't necessarily equate to better results. It needs to be a balance between donor area care and precise follicle placement.</p>
              <p className="gcq__focus">Long-term quality delivers the best value. We focus on:</p>
              <ul className="gcq__list">
                <li><span className="gcq__icon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3v6a5 5 0 0 0 10 0V3" /><path d="M10 14v2a5 5 0 0 0 10 0v-3" /><circle cx="20" cy="11" r="2" /></svg></span>Doctor-led procedures</li>
                <li><span className="gcq__icon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /><path d="M8 11h6" /><path d="M11 8v6" /></svg></span>Scalp assessments</li>
                <li><span className="gcq__icon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3v2h6V3" /><path d="m9 13 2 2 4-4" /></svg></span>Personalised treatment plans</li>
                <li><span className="gcq__icon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M12 8v8" /><path d="M8.5 11.5c1.5 0 3.5 1 3.5 3" /><path d="M15.5 10c-1.5 0-3.5 1-3.5 3" /></svg></span>Donor area preservation</li>
                <li><span className="gcq__icon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3" /><path d="M12 19v3" /><path d="M2 12h3" /><path d="M19 12h3" /></svg></span>A refined approach to FUE hair transplants</li>
                <li><span className="gcq__icon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>Local aftercare to help you manage recovery and long-term hair growth</li>
              </ul>
              <p className="gcq__close">Our hair transplant service is designed for long-lasting results, and we tailor the costs to you.</p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionWhatYourInvestmentCovers() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_J8NPqw">
      <div className="section section-full">
        <section className="gci [max-width:100vw]" id="gro-costs-investment" aria-labelledby="gci-h2">
          <div className="gci__wrap flex-wrap max-w-[1240px] [@media(max-width:600px)]:flex-col">
            <div className="gci__copy flex-[1_1_420px] flex-col [min-width:0px]">
              <h2 className="gci__h2 max-w-[16em] normal-case text-balance [letter-spacing:-0.02em]" id="gci-h2">What your investment covers at Artistic Hair Transplant Centre</h2>
              <h3 className="gci__h3 normal-case [letter-spacing:0px]">Tailored treatment, clear pricing</h3>
              <p className="gci__p max-w-[34em]">With Artistic Hair Transplant Centre, you get an exact figure, in writing, before you commit to any decision. Nothing appears later that wasn't included in that quote. No hidden fees or add-ons.</p>
              <p className="gci__p gci__more max-w-[34em]" id="gci-more">At Artistic Hair Transplant Centre, we provide personalised hair restoration plans based on a clinical assessment. While your quote can vary based on several factors, it depends on your scalp health, the number of grafts and your personalised plan.</p>
              <button className="gci__toggle self-start min-h-[40px] [box-shadow:none] [letter-spacing:0px] [text-decoration:underline_rgba(255,255,255,0.4)] [text-underline-offset:6px]" type="button" aria-expanded="false" aria-controls="gci-more">{"\n        "}<span>How your quote is built</span>{"\n        "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>{"\n      "}</button>
              <div className="gci__note">
                <span className="gci__noteicon flex-none justify-center" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4" />
                    <path d="M12 8h.01" />
                  </svg>
                </span>
                <p className="self-center">And if a procedure isn't the right move for you, the conversation ends there, not with a quote.</p>
              </div>
              <a className="gci__cta justify-center min-h-[56px] normal-case whitespace-nowrap [box-shadow:rgba(0,0,0,0.28)_0px_16px_36px] [letter-spacing:0px]" href="/pages/personal-assessment">Get a quote<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
            </div>
            <div className="gci__card [box-shadow:rgba(0,0,0,0.35)_0px_50px_110px] [min-width:0px]">
              <div className="gci__cardhead justify-between"><span className="gci__cardhead-txt flex-col">{"\n          "}<small className="uppercase [letter-spacing:0.12em]">Your Artistic Clinic quote</small>{"\n          "}<strong>What your investment at Artistic Clinic covers:</strong>{"\n        "}</span><span className="gci__badge flex-none min-h-[30px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M3 6h.01" /><path d="M3 12h.01" /><path d="M3 18h.01" /></svg>Itemised</span></div>
              <ul className="gci__list" id="gci-list">
                <li className="justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>A planning conversation with your hair growth advisor</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Clinical assessment and hairline design with your treating doctor</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>The full FUE procedure, performed by an AHPRA-registered doctor</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Data-driven graft mapping for density and placement</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Take-home aftercare package</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="gci__extra justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Medical management options discussed during your consultation</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="gci__extra justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Follow-up care for up to 18 months</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="gci__extra justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>A dedicated out-of-hours contact service</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
                <li className="gci__extra justify-between">
                  <span className="gci__item"><span className="gci__tick flex-none justify-center" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>HypoThermosol follicle preservation</span>
                  <span className="gci__inc flex-none">Included</span>
                </li>
              </ul>
              <div className="gci__cardfoot flex-wrap justify-between"><button className="gci__inctoggle min-h-[40px] [box-shadow:none] [letter-spacing:0px] [text-decoration:underline_rgba(20,18,32,0.3)] [text-underline-offset:6px]" type="button" aria-expanded="false" aria-controls="gci-list">{"\n          "}<span>Show all 9 inclusions</span>{"\n          "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>{"\n        "}</button><span className="gci__footnote min-h-[40px]"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="m9 15 2 2 4-4" /></svg>Exact figure, in writing</span></div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionFactorsThatInfluenceHair() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_KWMapL">
      <div className="section section-full">
        <section className="gcf [max-width:100vw]" id="factors" aria-labelledby="gcf-h2">
          <div className="gcf__wrap flex-col max-w-[1240px]">
            <div className="gcf__head flex-col max-w-[720px]">
              <h2 className="gcf__h2 normal-case text-balance [letter-spacing:-0.02em]" id="gcf-h2">Factors that influence hair transplant costs</h2>
              <p className="gcf__intro">Your procedure cost is guided by clinical recommendation. The following are the main factors that can affect the cost of your hair transplant.</p>
            </div>
            <div className="gcf__grid flex-wrap">
              <div className="gcf__media [min-width:0px]">
                <figure className="gcf__photo [box-shadow:rgba(22,20,51,0.18)_0px_40px_90px]"><img src="/site-assets/abc4f8490ffb8591.png" alt="Dr Adam Cho, Medical Director at Artistic Hair Transplant Centre" width="1000" height="1250" loading="lazy" decoding="async" /><span className="gcf__cap flex-col">{"\n            "}<strong>Dr Adam Cho</strong>{"\n            "}<span>Leads the Artistic Clinic medical team · MED0001200342</span>{"\n          "}</span></figure>
                <div className="gcf__chip [box-shadow:rgba(22,20,51,0.16)_0px_20px_48px]" aria-hidden="true"><span className="gcf__chipicon flex-none justify-center"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></span><span className="gcf__chiptext flex-col"><small className="uppercase [letter-spacing:0.12em]">Doctor-led</small><span className="whitespace-nowrap">AHPRA-registered doctors</span></span></div>
              </div>
              <div className="gcf__acc [min-width:0px]">
                <details className="gcf__item" open {...({ name: "gcf-factors" } as any)}>
                  <summary className="gcf__sum select-none">
                    <span className="gcf__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="8" />
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2v3" />
                        <path d="M12 19v3" />
                        <path d="M2 12h3" />
                        <path d="M19 12h3" />
                      </svg>
                    </span>
                    <h3 className="gcf__title flex-auto normal-case [letter-spacing:0px]">Precise Follicle Placement Method</h3>
                    <span className="gcf__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcf__body flex-col">
                    <p>At Artistic Clinic, we have a Precise Follicle Placement method, which is our refined approach to FUE (Follicular Unit Extraction). This method involves using specialised tools to extract and implant follicles with greater control over angle, depth and direction. We use a microscopic punch tool to carefully remove individual hair follicles one by one to help preserve the donor area. We then carefully implant the individual follicles directly into the treatment area, to align with the natural angle and direction of your existing hair.</p>
                    <p>Our doctor-led method requires technical precision and is designed to minimise visible scarring and for long-term results.</p>
                    <p className="gcf__note">PFP is Artistic Clinic's internal method under the broader FUE category and may not lead to different clinical outcomes. Results vary from person to person.</p>
                  </div>
                </details>
                <details className="gcf__item" {...({ name: "gcf-factors" } as any)}>
                  <summary className="gcf__sum select-none">
                    <span className="gcf__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.9" />
                        <path d="M16 3.1a4 4 0 0 1 0 7.8" />
                      </svg>
                    </span>
                    <h3 className="gcf__title flex-auto normal-case [letter-spacing:0px]">Experience of the Clinical Team</h3>
                    <span className="gcf__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcf__body flex-col">
                    <p>At Artistic Clinic, your AHPRA-registered doctor reviews your personalised plan, carefully designs the natural hairline and performs the hair transplant procedure.</p>
                    <p>The team is led by Dr Adam Cho (MED0001200342), who is a Fellow of the Faculty of Medicine of the Australasian College of Cosmetic Procedure with over a decade of experience in clinical governance, risk management and medical leadership.</p>
                    <p>He takes a hands-on approach to shape Artistic Clinic's high standard of care and mentor every Artistic Hair Transplant Centre doctor in the team:</p>
                    <blockquote className="gcf__quote">
                      <p>"My approach is simple: treat every patient the way I would want to be treated, and always ask what I would do if I were in their position. I believe in honest advice, realistic expectations, and careful planning, underpromising where needed."</p>
                      <cite>- Dr Adam Cho</cite>
                    </blockquote>
                    <p>Other clinics may use technicians, nurses or robotic extractions to perform the procedure, rather than AHPRA-registered doctors.</p>
                  </div>
                </details>
                <details className="gcf__item" {...({ name: "gcf-factors" } as any)}>
                  <summary className="gcf__sum select-none">
                    <span className="gcf__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m21 21-4.3-4.3" />
                        <path d="M8 11h6" />
                        <path d="M11 8v6" />
                      </svg>
                    </span>
                    <h3 className="gcf__title flex-auto normal-case [letter-spacing:0px]">Tools and technology</h3>
                    <span className="gcf__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcf__body flex-col">
                    <p>Before advising if a hair transplant is the right move for you, we perform a full scalp assessment. In some clinics, we use an advanced AI scalp scanner and a 3D Transplanner for a precise overview of your scalp, hairline and transplant options.</p>
                    <p>During the procedure, your AHPRA-registered doctor uses a minimally invasive microscopic punch tool and preserves extracted follicles in HypoThermosol, a growth solution that helps maintain follicle viability.</p>
                    <p>We are committed to clinically researched hair transplant technology.</p>
                  </div>
                </details>
                <details className="gcf__item" {...({ name: "gcf-factors" } as any)}>
                  <summary className="gcf__sum select-none">
                    <span className="gcf__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                        <path d="m9 16 2 2 4-4" />
                      </svg>
                    </span>
                    <h3 className="gcf__title flex-auto normal-case [letter-spacing:0px]">Aftercare and support</h3>
                    <span className="gcf__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcf__body flex-col">
                    <p>The cost of your hair transplant includes a structured post-procedure recovery plan, including reviews at week 1, month 1, and up to 18 months after that to ensure you feel supported.</p>
                    <p>Your hair growth advisor guides all aftercare, and our medical team oversees it, and we are available for any questions or concerns you may have during this process.</p>
                  </div>
                </details>
                <details className="gcf__item" {...({ name: "gcf-factors" } as any)}>
                  <summary className="gcf__sum select-none">
                    <span className="gcf__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                        <circle cx="12" cy="9.5" r="2.5" />
                      </svg>
                    </span>
                    <h3 className="gcf__title flex-auto normal-case [letter-spacing:0px]">Local Care</h3>
                    <span className="gcf__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcf__body flex-col">
                    <p>At Artistic Hair Transplant Centre, you have local access to fully qualified AHPRA-registered doctors with a consistent quality of care before, during and after your procedure. You can reach out to your local Artistic Clinic team at all times, a commitment an overseas clinic may not be able to offer. You can schedule your appointment and recovery time to suit your own personal commitments.</p>
                    <p>While package deals to countries like Turkey or Thailand can seem tempting due to the low prices, overseas hair transplants can carry several hidden costs and medical risks that a domestic clinic does not.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionWhatYourHairTells() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_KRTgtV">
      <div className="section section-full">
        <section className="gch5 [max-width:100vw]" id="your-hair" aria-labelledby="gch5-h2">
          <div className="gch5__wrap flex-col max-w-[1240px]">
            <div className="gch5__head flex-col max-w-[720px]">
              <h2 className="gch5__h2 normal-case text-balance [letter-spacing:-0.02em]" id="gch5-h2">What Your Hair Tells Us</h2>
              <p className="gch5__intro">A hair transplant may also be affected by the nature of your hair and your coverage goals:</p>
            </div>
            <div className="gch5__sel">
              <div className="gch5__tabs flex-[1_1_340px] flex-col [min-width:0px]" role="tablist" aria-label="Factors that affect your hair transplant"><button className="gch5__tab [letter-spacing:0px]" type="button" role="tab" id="gch5-t1" aria-controls="gch5-p1" aria-selected="true" tabIndex={0}><span className="gch5__tabicon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="1.6" /><circle cx="12" cy="6" r="1.6" /><circle cx="18" cy="6" r="1.6" /><circle cx="6" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="18" cy="12" r="1.6" /><circle cx="6" cy="18" r="1.6" /><circle cx="12" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></svg></span><span className="gch5__tablabel flex-auto">Number of grafts</span><svg className="gch5__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button><button className="gch5__tab [letter-spacing:0px]" type="button" role="tab" id="gch5-t2" aria-controls="gch5-p2" aria-selected="false" tabIndex={-1}><span className="gch5__tabicon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><rect x="8" y="8" width="8" height="8" rx="1.5" /></svg></span><span className="gch5__tablabel flex-auto">Size of treatment area</span><svg className="gch5__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button><button className="gch5__tab [letter-spacing:0px]" type="button" role="tab" id="gch5-t3" aria-controls="gch5-p3" aria-selected="false" tabIndex={-1}><span className="gch5__tabicon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7c3-3 6 3 9 0s6 3 9 0" /><path d="M3 12c3-3 6 3 9 0s6 3 9 0" /><path d="M3 17c3-3 6 3 9 0s6 3 9 0" /></svg></span><span className="gch5__tablabel flex-auto">Hair type and characteristics</span><svg className="gch5__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button><button className="gch5__tab [letter-spacing:0px]" type="button" role="tab" id="gch5-t4" aria-controls="gch5-p4" aria-selected="false" tabIndex={-1}><span className="gch5__tabicon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></svg></span><span className="gch5__tablabel flex-auto">Complexity of your case</span><svg className="gch5__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button><button className="gch5__tab [letter-spacing:0px]" type="button" role="tab" id="gch5-t5" aria-controls="gch5-p5" aria-selected="false" tabIndex={-1}><span className="gch5__tabicon flex-none justify-center" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21v-4" /><path d="M10 21v-8" /><path d="M16 21v-12" /><path d="M22 21V5" /></svg></span><span className="gch5__tablabel flex-auto">Your density goals</span><svg className="gch5__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
              <div className="gch5__panels flex-[1.4_1_460px] [min-width:0px]">
                <div className="gch5__panel is-active flex-col justify-center" style={{ opacity: "1" }} role="tabpanel" id="gch5-p1" aria-labelledby="gch5-t1"><span className="gch5__bigicon justify-center [box-shadow:rgba(22,20,51,0.08)_0px_10px_24px]" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="1.6" /><circle cx="12" cy="6" r="1.6" /><circle cx="18" cy="6" r="1.6" /><circle cx="6" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="18" cy="12" r="1.6" /><circle cx="6" cy="18" r="1.6" /><circle cx="12" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></svg></span><span className="gch5__step uppercase [letter-spacing:0.12em]">Factor 01 of 05</span><h3 className="gch5__h3 normal-case [letter-spacing:-0.01em] [@media(max-width:760px)]:whitespace-nowrap [@media(max-width:760px)]:[clip:rect(0px,0px,0px,0px)]">Number of grafts</h3><p className="max-w-[38em]">One of the most significant factors affecting hair transplant costs is how many grafts your procedure requires. Your personalised quote is based on the number of grafts recommended during your assessment.</p></div>
                <div className="gch5__panel flex-col justify-center" role="tabpanel" id="gch5-p2" aria-labelledby="gch5-t2"><span className="gch5__bigicon justify-center [box-shadow:rgba(22,20,51,0.08)_0px_10px_24px]" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><rect x="8" y="8" width="8" height="8" rx="1.5" /></svg></span><span className="gch5__step uppercase [letter-spacing:0.12em]">Factor 02 of 05</span><h3 className="gch5__h3 normal-case [letter-spacing:-0.01em] [@media(max-width:760px)]:whitespace-nowrap [@media(max-width:760px)]:[clip:rect(0px,0px,0px,0px)]">Size of treatment area</h3><p className="max-w-[38em]">The size of the area needing a transplant can heavily affect total costs. Treating a small recession at the temples differs significantly from restoring a full crown or hairline, and longer treatments will require more time, precision and hair grafts.</p></div>
                <div className="gch5__panel flex-col justify-center" role="tabpanel" id="gch5-p3" aria-labelledby="gch5-t3"><span className="gch5__bigicon justify-center [box-shadow:rgba(22,20,51,0.08)_0px_10px_24px]" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7c3-3 6 3 9 0s6 3 9 0" /><path d="M3 12c3-3 6 3 9 0s6 3 9 0" /><path d="M3 17c3-3 6 3 9 0s6 3 9 0" /></svg></span><span className="gch5__step uppercase [letter-spacing:0.12em]">Factor 03 of 05</span><h3 className="gch5__h3 normal-case [letter-spacing:-0.01em] [@media(max-width:760px)]:whitespace-nowrap [@media(max-width:760px)]:[clip:rect(0px,0px,0px,0px)]">Hair type and characteristics</h3><p className="max-w-[38em]">Thickness, texture, curl patterns, scalp colour, and hair contrast can affect the techniques we use in your procedure. Curly or thick hair may also provide more coverage than fine or straight hair, so your hair type can affect how many grafts you need.</p></div>
                <div className="gch5__panel flex-col justify-center" role="tabpanel" id="gch5-p4" aria-labelledby="gch5-t4"><span className="gch5__bigicon justify-center [box-shadow:rgba(22,20,51,0.08)_0px_10px_24px]" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></svg></span><span className="gch5__step uppercase [letter-spacing:0.12em]">Factor 04 of 05</span><h3 className="gch5__h3 normal-case [letter-spacing:-0.01em] [@media(max-width:760px)]:whitespace-nowrap [@media(max-width:760px)]:[clip:rect(0px,0px,0px,0px)]">Complexity of your case</h3><p className="max-w-[38em]">Factors that can affect a hair transplant include previous hair transplants, donor hair quality, scalp scarring, or uneven hair loss caused by conditions such as alopecia areata.</p></div>
                <div className="gch5__panel flex-col justify-center" role="tabpanel" id="gch5-p5" aria-labelledby="gch5-t5"><span className="gch5__bigicon justify-center [box-shadow:rgba(22,20,51,0.08)_0px_10px_24px]" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21v-4" /><path d="M10 21v-8" /><path d="M16 21v-12" /><path d="M22 21V5" /></svg></span><span className="gch5__step uppercase [letter-spacing:0.12em]">Factor 05 of 05</span><h3 className="gch5__h3 normal-case [letter-spacing:-0.01em] [@media(max-width:760px)]:whitespace-nowrap [@media(max-width:760px)]:[clip:rect(0px,0px,0px,0px)]">Your density goals</h3><p className="max-w-[38em]">How dense you want the targeted area to look will affect the number of hair grafts and overall procedure time. It may also require additional sessions. Our clinicians will let you know whether your goals are possible before you commit to a procedure.</p></div>
              </div>
            </div>
            <div className="gch5__guide flex-col [box-shadow:rgba(22,20,51,0.18)_0px_40px_90px]">
              <div className="gch5__guidehead flex-wrap justify-between">
                <div className="flex-col">
                  <small className="uppercase [letter-spacing:0.12em]">Graft guide</small>
                  <h3 className="normal-case [letter-spacing:-0.01em]">How many grafts do I need?</h3>
                </div>
                <p><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>Your quote confirms how many grafts you need</p>
              </div>
              <ul className="gch5__rows flex-col">
                <li className="gch5__row"><span className="gch5__rowlabel"><strong>Hairline or temple-only</strong><span>Around 800 to 2,000 grafts</span></span><span className="gch5__track" aria-hidden="true"><span className="gch5__bar" style={{ left: "20%", width: "30%" }} /></span></li>
                <li className="gch5__row"><span className="gch5__rowlabel"><strong>Crown restoration</strong><span>1,000 to 2,500 grafts</span></span><span className="gch5__track" aria-hidden="true"><span className="gch5__bar" style={{ left: "25%", width: "37.5%" }} /></span></li>
                <li className="gch5__row"><span className="gch5__rowlabel"><strong>Complete front-to-back</strong><span>3,500 or more grafts</span></span><span className="gch5__track" aria-hidden="true"><span className="gch5__bar gch5__bar--open" style={{ left: "87.5%", width: "12.5%" }} /></span></li>
              </ul>
              <div className="gch5__scale" aria-hidden="true">
                <span className="gch5__ticks justify-between">
                  <span>0</span>
                  <span>1,000</span>
                  <span>2,000</span>
                  <span>3,000</span>
                  <span>4,000+</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionMeetTheDoctorsAt() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_BXEgGE">
      <div className="section section-full">
        <section className="gdx [max-width:100vw]" id="our-doctors" aria-labelledby="gdx-h2">
          <div className="gdx__wrap flex-col max-w-[1240px]">
            <div className="gdx__top flex-wrap">
              <div className="gdx__copy flex-[1_1_420px] flex-col justify-center [min-width:0px]"><h2 className="gdx__h2 text-balance [letter-spacing:-0.02em]" id="gdx-h2">Meet the Doctors at Artistic Hair Transplant Centre Australia</h2><p>Our hair transplant doctors have medical training and extensive experience in hair transplantation and cosmetic procedures. Every Artistic Hair Transplant Centre doctor is registered with the Australian Health Practitioner Regulation Agency (AHPRA), with relevant medical qualifications, registration and/or relevant postgraduate training.</p><p className="gdx__more-copy" id="gdx-more">The team is led by Dr <a className="[text-underline-offset:3px]" href="/pages/our-medical-team">Adam Cho</a> (MED0001200342), a Fellow of the Faculty of Medicine of the Australasian College of Cosmetic Procedure. He brings more than a decade of experience in clinical governance, risk management and medical leadership.</p><button className="gdx__toggle self-start min-h-[40px] [box-shadow:none] [letter-spacing:0px] [text-decoration:underline_rgba(20,18,32,0.3)] [text-underline-offset:6px]" type="button" aria-expanded="false" aria-controls="gdx-more"><span>Read more</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button><a className="gdx__cta self-start min-h-[56px] normal-case [box-shadow:rgba(22,20,51,0.28)_0px_16px_36px] [letter-spacing:0px] [text-underline-offset:3px] [@media(max-width:760px)]:justify-center [@media(max-width:760px)]:whitespace-nowrap" href="/pages/personal-assessment">Book a free 15-minute discovery call<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a></div>
              <div className="gdx__card [box-shadow:rgba(22,20,51,0.18)_0px_40px_90px] [min-width:0px]" aria-live="polite">
                <article className="gdx__panel is-active" style={{ opacity: "1" }} role="tabpanel" id="gdx-p-adam" aria-labelledby="gdx-t-adam">
                  <div className="gdx__photo">
                    <img src="/site-assets/cbbf2b4c98ef8a17.webp" srcSet="/site-assets/4e505c568a3909d0.avif 400w, /site-assets/cbbf2b4c98ef8a17.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Adam Cho, Medical Director, Artistic Hair Transplant Centre Sydney" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--accent min-h-[28px] [letter-spacing:0.02em]">Medical Director</span>
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0001200342</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Adam Cho</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Medical Director</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Sydney</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MBBS 2008, FFMACCS 2019</p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Artistic Clinic's Medical Director since 2019 and a Fellow of the Faculty of Medicine of the Australasian College of Cosmetic Procedure. Dr Cho has a special interest in complex cases, including revision transplants and limited donor hair, and plans every case with the view that donor hair is finite.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Adam Cho's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-anwar" aria-labelledby="gdx-t-anwar">
                  <div className="gdx__photo">
                    <img src="/site-assets/3fae259523501914.webp" srcSet="/site-assets/64169038473fb51c.avif 400w, /site-assets/3fae259523501914.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Anwar Al-Abedi, Hair Transplant Doctor, Artistic Hair Transplant Centre Sydney" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002571399</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Anwar Al-Abedi</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Sydney</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">BMedSc 2016, MD 2021</p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Al-Abedi completed hair restoration training in the United States through a program endorsed by the International Society of Hair Restoration Procedure (ISHRS), as well as Artistic Clinic's own academy program. He focuses on personalised care and natural-looking results.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Anwar Al-Abedi's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-diana" aria-labelledby="gdx-t-diana">
                  <div className="gdx__photo">
                    <img src="/site-assets/268ceeb0b4965caf.avif" srcSet="/site-assets/a92cb748ac6ba73f.avif 400w, /site-assets/268ceeb0b4965caf.avif 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Diana Phan, Hair Transplant Doctor, Artistic Hair Transplant Centre Melbourne" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0001202627</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Diana Phan</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Melbourne</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Phan works in hair restoration and non-surgical cosmetic procedures, with a particular focus on assessment and design. She is trained in FUE and takes a meticulous approach to placing each follicle so it blends with existing hair.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Diana Phan's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-gamze" aria-labelledby="gdx-t-gamze">
                  <div className="gdx__photo">
                    <img src="/site-assets/657f2e71c6b94108.webp" srcSet="/site-assets/34300bc3bbd22036.webp 400w, /site-assets/657f2e71c6b94108.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Gamze Aksakal, Hair Transplant Doctor, Artistic Hair Transplant Centre Brisbane" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002059035</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Gamze Aksakal</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Brisbane</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">BA 2013, BSc 2013, MD 2016, MSurg 2018</p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Gamze holds a medical degree from The University of Melbourne and a Master of Procedure from The University of Sydney. Over eight years she has worked across plastic, general, orthopaedic, paediatric and urology units, with a special interest in procedural medicine.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Gamze Aksakal's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-hisham" aria-labelledby="gdx-t-hisham">
                  <div className="gdx__photo">
                    <img src="/site-assets/83b00530204bf05f.webp" srcSet="/site-assets/15a2dd385acdfaf5.webp 400w, /site-assets/83b00530204bf05f.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Hisham Khalid, Hair Transplant Doctor, Artistic Hair Transplant Centre Brisbane" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002551412</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Hisham Khalid</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Brisbane</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Khalid's background spans orthopaedics, plastics and reconstructive procedure. Every plan starts with a careful assessment of the donor area, and he designs hairlines with future hair loss in mind so they still look natural years later.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Hisham Khalid's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-david" aria-labelledby="gdx-t-david">
                  <div className="gdx__photo">
                    <img src="/site-assets/7756cd67801ade8a.webp" srcSet="/site-assets/58eb43f36d562089.avif 400w, /site-assets/7756cd67801ade8a.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr David Ballantyne, Hair Transplant Doctor, Artistic Hair Transplant Centre Gold Coast" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0001212633</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr David Ballantyne</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Gold Coast</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MBBS, Melbourne University 2008</p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Ballantyne has spent more than five years focused on FUE hair transplants. At the Gold Coast clinic he has a special interest in combining AI analysis and hair metrics with treatment planning.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr David Ballantyne's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-muchi" aria-labelledby="gdx-t-muchi">
                  <div className="gdx__photo">
                    <img src="/site-assets/91c6b20d160bd61c.webp" srcSet="/site-assets/260792382409934d.webp 400w, /site-assets/91c6b20d160bd61c.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Muchi Mandishona, Hair Transplant Doctor, Artistic Hair Transplant Centre Perth" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--accent min-h-[28px] [letter-spacing:0.02em]">ISHRS member</span>
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002186052</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Muchi Mandishona</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Perth</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Muchi trained in the United Kingdom and has worked across Australia, the UK, UAE, India and South America. He is a substantive member of the International Society of Hair Restoration Procedure and is trained in Artistic Clinic's PFP technique.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Muchi Mandishona's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-leo" aria-labelledby="gdx-t-leo">
                  <div className="gdx__photo">
                    <img src="/site-assets/dfcc9a04c835c446.avif" srcSet="/site-assets/6f1993e8eee3113c.avif 400w, /site-assets/dfcc9a04c835c446.avif 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Leo Chong, Hair Transplant Doctor, Artistic Hair Transplant Centre Auckland" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>MCNZ 75673</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Leo Chong</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Auckland</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MBChB 2017</p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Chong graduated from the University of Auckland and brings a background in orthopaedics and trauma care. Since joining Artistic Clinic in 2024 he has focused on natural hairline design and clear, transparent information for every patient.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Leo Chong's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-jack" aria-labelledby="gdx-t-jack">
                  <div className="gdx__photo">
                    <img src="/site-assets/91491ab5d2027a0e.webp" srcSet="/site-assets/affb2092591f9982.avif 400w, /site-assets/91491ab5d2027a0e.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Jack Yeoman, Hair Transplant Doctor, Artistic Hair Transplant Centre Auckland" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>MCNZ 89436</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Jack Yeoman</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Auckland</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Yeoman has a special interest in hair restoration and male aesthetics, with FUE training in New Zealand and internationally. His approach centres on careful planning and natural-looking outcomes for each person.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Jack Yeoman's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-kristy" aria-labelledby="gdx-t-kristy">
                  <div className="gdx__photo">
                    <img src="/site-assets/afd918445c042716.webp" srcSet="/site-assets/a8dbddbed9d31ff8.webp 400w, /site-assets/afd918445c042716.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Kristy Truong, Hair Transplant Doctor, Artistic Hair Transplant Centre" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col [min-width:0px]">
                    <div className="gdx__chips flex-wrap">
                      <span className="gdx__chip gdx__chip--reg min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002351485</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Kristy Truong</h3>
                    <p className="gdx__meta flex-wrap">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Visiting doctor</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MD, Georgetown University 2012</p>
                  </div>
                  <div className="gdx__about flex-col">
                    <p className="gdx__bio">Dr Truong completed residency training in Otolaryngology, Head and Neck Procedure and fellowship training in Facial Plastic and Reconstructive Procedure in the United States. Her focus includes hair and brow transplants and hairline lowering.</p>
                    <a className="gdx__link self-start min-h-[44px] [text-underline-offset:5px]" href="/pages/our-medical-team">View Dr Kristy Truong's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
              </div>
            </div>
            <div className="gdx__picker flex-col">
              <div className="gdx__pickhead flex-wrap justify-between">
                <span className="gdx__label" id="gdx-label">Meet your doctor</span>
                <div className="gdx__pills" role="group" aria-label="Filter doctors by clinic">
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="all" aria-pressed="true">All doctors</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="sydney" aria-pressed="false">Sydney</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="melbourne" aria-pressed="false">Melbourne</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="brisbane" aria-pressed="false">Brisbane</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="gold-coast" aria-pressed="false">Gold Coast</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="perth" aria-pressed="false">Perth</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="auckland" aria-pressed="false">Auckland</button>
                </div>
              </div>
              <div className="gdx__rail is-scrollable fade-end">
                <ul className="gdx__tiles flex-nowrap scroll-smooth" role="tablist" aria-labelledby="gdx-label">
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all sydney">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-adam" aria-controls="gdx-p-adam" aria-selected="true" tabIndex={0}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/1a5e563751021568.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Adam Cho</span>{"\n              "}<span className="gdx__tclinic">Sydney</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all sydney">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-anwar" aria-controls="gdx-p-anwar" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/54fca2a0e47a3f55.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Anwar Al-Abedi</span>{"\n              "}<span className="gdx__tclinic">Sydney</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all melbourne">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-diana" aria-controls="gdx-p-diana" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/33929f7a1331d187.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Diana Phan</span>{"\n              "}<span className="gdx__tclinic">Melbourne</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all brisbane">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-gamze" aria-controls="gdx-p-gamze" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/4b53a670e50a72b9.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Gamze Aksakal</span>{"\n              "}<span className="gdx__tclinic">Brisbane</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all brisbane">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-hisham" aria-controls="gdx-p-hisham" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/d800e3084c85abff.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Hisham Khalid</span>{"\n              "}<span className="gdx__tclinic">Brisbane</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all gold-coast">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-david" aria-controls="gdx-p-david" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/e7a5e9897b2b163a.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr David Ballantyne</span>{"\n              "}<span className="gdx__tclinic">Gold Coast</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all perth">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-muchi" aria-controls="gdx-p-muchi" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/bc06ea30238fd5a6.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Muchi Mandishona</span>{"\n              "}<span className="gdx__tclinic">Perth</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all auckland">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-leo" aria-controls="gdx-p-leo" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/b3886ff922411970.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Leo Chong</span>{"\n              "}<span className="gdx__tclinic">Auckland</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all auckland">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-jack" aria-controls="gdx-p-jack" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/0f24693bb1efd7a5.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Jack Yeoman</span>{"\n              "}<span className="gdx__tclinic">Auckland</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all visiting">
                    <button className="gdx__tile flex-col [letter-spacing:0px]" type="button" role="tab" id="gdx-t-kristy" aria-controls="gdx-p-kristy" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face [box-shadow:rgb(255,255,255)_0px_0px_0px_3px]"><img src="/site-assets/74609ccb29cd675e.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Kristy Truong</span>{"\n              "}<span className="gdx__tclinic">Visiting doctor</span>{"\n            "}</button>
                  </li>
                </ul>
              </div>
              <div className="gdx__foot justify-between">
                <a className="gdx__more self-start [text-underline-offset:5px]" href="/pages/our-medical-team">Meet the full medical team</a>
                <div className="gdx__arrows"><button className="gdx__arrow justify-center [box-shadow:none]" type="button" data-dir="-1" aria-label="Scroll doctors left" disabled><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button className="gdx__arrow justify-center [box-shadow:none]" type="button" data-dir="1" aria-label="Scroll doctors right"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionChosenByOver15() {
  return (
    <section className="grr grr--grid" data-tags="true" data-more="false" data-more-label="See more results" id="grr-template--28561299636512__gro_results_rail_9YggXK" aria-labelledby="grr-h2-template--28561299636512__gro_results_rail_9YggXK">
      <div className="grr__wrap flex-col max-w-[1240px]">
        <div className="grr__top flex-col">
          <div className="grr__copy flex-col">
            <h2 className="grr__h2 text-balance [letter-spacing:-0.02em]" id="grr-h2-template--28561299636512__gro_results_rail_9YggXK">Chosen by over 15,000 Australians and New Zealanders for hair restoration</h2>
          </div>
        </div>
        <p className="grr__comply max-w-[74em]"><svg className="grr__comply-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg><span>{"\n          "}<strong>Individual results vary.</strong> Unretouched photos of Artistic Hair Transplant Centre patients, shown with written consent. Results relate to each individual and may not reflect your own. Procedures carry risk. Patient numbers based on Artistic Hair Transplant Centre' internal data across Australia and NZ, 2014 to 2025.</span></p>
        <div className="grr__controls [@media_screen_and_(min-width:768px)]:justify-between">
          <div className="grr__pills [@media_screen_and_(min-width:768px)]:flex-wrap" role="group" aria-label="Filter results by hair loss pattern"><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px]" type="button" data-filter="all" aria-pressed="true">All results</button><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px]" type="button" data-filter="receding" aria-pressed="false">Receding</button><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px]" type="button" data-filter="thinning" aria-pressed="false">Thinning</button><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [box-shadow:none] [letter-spacing:0px]" type="button" data-filter="balding" aria-pressed="false">Balding</button></div>
          <div className="grr__actions"><a className="grr__cta justify-center min-h-[48px] normal-case whitespace-nowrap [box-shadow:rgba(22,20,51,0.26)_0px_14px_32px] [letter-spacing:0px]" href="/pages/hair-transplant-before-after">See all results<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a><button className="grr__arrow justify-center [box-shadow:none]" type="button" data-dir="-1" aria-label="Scroll results left" disabled><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button className="grr__arrow justify-center [box-shadow:none]" type="button" data-dir="1" aria-label="Scroll results right"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
        </div>
        <div className="grr__rail is-scrollable fade-end">
          <ul className="grr__list" aria-label="Before and after results">
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/4981f754347d12a6.webp" srcSet="/site-assets/ef123db7e90de3ba.webp 300w, /site-assets/4981f754347d12a6.webp 450w, /site-assets/043a3abd089a9059.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 36, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/50b9589bce3b3da9.webp" srcSet="/site-assets/5384a3d0f6c4e769.webp 300w, /site-assets/50b9589bce3b3da9.webp 450w, /site-assets/062de07f2980c4df.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 36, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">36</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2268</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/485317c43a2183d5.webp" alt="" srcSet="/site-assets/465bbdd6fb80e568.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Muchi Mandishona</strong></a><span>Medical Practitioner - AHPRA No. MED0002186052</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/c2f65905700b80e1.webp" srcSet="/site-assets/8a91e048bc84b807.avif 300w, /site-assets/c2f65905700b80e1.webp 450w, /site-assets/d6ff4b23fd9bf7ad.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 49, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/40827aa8b8ed483a.webp" srcSet="/site-assets/49760f10d5af07b7.webp 300w, /site-assets/40827aa8b8ed483a.webp 450w, /site-assets/c8b6f465fe70e492.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 49, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">49</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3695</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/ea12a63181c5b2d9.avif" alt="" srcSet="/site-assets/ee490524adc9a51e.webp 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Kristy Truong</strong></a><span>Medical Practitioner - AHPRA No. MED0002351485</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="thinning balding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/cf9473a96f40c441.webp" srcSet="/site-assets/82e98ab936add43a.webp 300w, /site-assets/cf9473a96f40c441.webp 450w, /site-assets/3149211f4b1e3500.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/ff470d1ec318934e.webp" srcSet="/site-assets/a1c888a8b981188d.webp 300w, /site-assets/ff470d1ec318934e.webp 450w, /site-assets/d57b4cc1896e08be.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, 9 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 9 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">9 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">46</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3628</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/059f290c7f331506.webp" alt="" srcSet="/site-assets/2acc06fa8a7d1f1f.webp 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Anwar Al-Abedi</strong></a><span>Medical Practitioner - AHPRA No. MED0002571399</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/136980a584bfc2da.webp" srcSet="/site-assets/6372235fe7d8bc93.avif 300w, /site-assets/136980a584bfc2da.webp 450w, /site-assets/6fae2ee038c81361.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/c3174d7c4c0ac51a.webp" srcSet="/site-assets/9ea12bd609b661ee.avif 300w, /site-assets/c3174d7c4c0ac51a.webp 450w, /site-assets/d4356d75f7af148f.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/acea208c63072687.webp" srcSet="/site-assets/ca5f1bcc348326f9.avif 300w, /site-assets/acea208c63072687.webp 450w, /site-assets/8a44b37a3c4fec8a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 26, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/a15745d40b994da7.webp" srcSet="/site-assets/753019200d1b5872.avif 300w, /site-assets/a15745d40b994da7.webp 450w, /site-assets/7f1ce7100415da84.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 26, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">26</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">4500</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/c584e4534d071d93.webp" alt="" srcSet="/site-assets/be65c3b02976aec2.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr David Ballantyne</strong></a><span>Medical Practitioner - AHPRA No. MED0001212633</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/f0014501632faaed.webp" srcSet="/site-assets/07fc14f2c7e55829.avif 300w, /site-assets/f0014501632faaed.webp 450w, /site-assets/d8d73a41070b2317.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 29, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/889e10cacd27433d.avif" srcSet="/site-assets/9b359686be79b53a.avif 300w, /site-assets/889e10cacd27433d.avif 450w, /site-assets/39b1ead108cac2cd.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 29, 14 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 14 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">14 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">29</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/98e205cd7c47290e.webp" alt="" srcSet="/site-assets/6b656cdd56026039.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Diana Phan</strong></a><span>Medical Practitioner - AHPRA No. MED0001202627</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/9a3266ddc81247d6.webp" srcSet="/site-assets/c2f7973cc18fc8db.avif 300w, /site-assets/9a3266ddc81247d6.webp 450w, /site-assets/f02a1cd1732c9f7d.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/abe0515f7676a5b0.avif" srcSet="/site-assets/5b8287113bc9b243.webp 300w, /site-assets/abe0515f7676a5b0.avif 450w, /site-assets/5a0d457aa4a3fd87.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">46</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2233</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/3c2e9305868e459f.webp" alt="" srcSet="/site-assets/e21678769a7fea2f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Gamze Aksakal</strong></a><span>Medical Practitioner - AHPRA No. MED0002059035</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/ffeb81f558a81b98.avif" srcSet="/site-assets/23dab632d771959e.avif 300w, /site-assets/ffeb81f558a81b98.avif 450w, /site-assets/a37f0f0417b6fb77.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 28, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/a6742ad3318629ac.avif" srcSet="/site-assets/273e1e468d065744.avif 300w, /site-assets/a6742ad3318629ac.avif 450w, /site-assets/12e5bc5c14f50ccf.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 28, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">28</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">4487</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/57954957085c90de.avif" srcSet="/site-assets/9fbed55a0fa6b4f9.avif 300w, /site-assets/57954957085c90de.avif 450w, /site-assets/c52ce52f865c1451.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 30, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/2153d273645dc623.webp" srcSet="/site-assets/6cd31a479e4f7b00.avif 300w, /site-assets/2153d273645dc623.webp 450w, /site-assets/e29c91b4fee6eede.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 30, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">30</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">4152</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/c02ed938d5fac44f.webp" srcSet="/site-assets/0f0232720eaac4b1.avif 300w, /site-assets/c02ed938d5fac44f.webp 450w, /site-assets/11614e4730d3a14c.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/37ab021d4d4dca42.avif" srcSet="/site-assets/43cc387cada36a61.avif 300w, /site-assets/37ab021d4d4dca42.avif 450w, /site-assets/ad1b85171aadc5cb.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="1 year after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 1 year</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">1 year</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2505</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/b61644798e0c70a5.avif" alt="" srcSet="/site-assets/a531aa8d4673ca72.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Leo Chong</strong></a><span>Medical Practitioner - MCNZ No. 75673</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/bfa5cb8485f507bd.webp" srcSet="/site-assets/8050e6f8d298a4d8.webp 300w, /site-assets/bfa5cb8485f507bd.webp 450w, /site-assets/f18ac53162240daf.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/7f8ce7698a3767ec.avif" srcSet="/site-assets/6c4dd12f93d90a6d.webp 300w, /site-assets/7f8ce7698a3767ec.avif 450w, /site-assets/877631661d84a5d9.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2670</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/b61644798e0c70a5.avif" alt="" srcSet="/site-assets/a531aa8d4673ca72.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Leo Chong</strong></a><span>Medical Practitioner - MCNZ No. 75673</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/4f3a9718cbffc57c.avif" srcSet="/site-assets/e377e7f52223a8a3.avif 300w, /site-assets/4f3a9718cbffc57c.avif 450w, /site-assets/599c2f9ed1201c1a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/86c72a99e2d6eb3b.webp" srcSet="/site-assets/7c062a0e54806b1d.avif 300w, /site-assets/86c72a99e2d6eb3b.webp 450w, /site-assets/a3aa30ea914b55a4.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3,674</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/3429a2b4a668513d.webp" srcSet="/site-assets/072c1dae929a3bc2.avif 300w, /site-assets/3429a2b4a668513d.webp 450w, /site-assets/ed162a853fbcc61a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 51, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/170d94b04f0dff1e.avif" srcSet="/site-assets/b5b372ee25ca669e.avif 300w, /site-assets/170d94b04f0dff1e.avif 450w, /site-assets/ea0b040740f83080.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 51, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">51</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1,826</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/f13b974d61094823.webp" alt="" srcSet="/site-assets/0b7207ee23eb3372.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Hisham Khalid</strong></a><span>Medical Practitioner - AHPRA No. MED0002551412</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/9dc571a91e21db51.webp" srcSet="/site-assets/042599b20607db16.webp 300w, /site-assets/9dc571a91e21db51.webp 450w, /site-assets/2b415efd17a39887.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 37, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/98363f816d0c811e.webp" srcSet="/site-assets/ab87b4c7e1b9189a.avif 300w, /site-assets/98363f816d0c811e.webp 450w, /site-assets/29cd0ec2bab9020a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 37, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">37</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3474</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/485317c43a2183d5.webp" alt="" srcSet="/site-assets/465bbdd6fb80e568.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Muchi Mandishona</strong></a><span>Medical Practitioner - AHPRA No. MED0002186052</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/96ac64fc11f449cf.webp" srcSet="/site-assets/eda50191e31d38ea.avif 300w, /site-assets/96ac64fc11f449cf.webp 450w, /site-assets/7ce0a012b8405501.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/b2eab2e9856d517e.webp" srcSet="/site-assets/3e3a528ce4390d31.avif 300w, /site-assets/b2eab2e9856d517e.webp 450w, /site-assets/2cf6d2881cf1d8f3.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1991</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/059f290c7f331506.webp" alt="" srcSet="/site-assets/2acc06fa8a7d1f1f.webp 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Anwar Al-Abedi</strong></a><span>Medical Practitioner - AHPRA No. MED0002571399</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/cb5ee364ede3fceb.webp" srcSet="/site-assets/7b381b48c3e44c1b.avif 300w, /site-assets/cb5ee364ede3fceb.webp 450w, /site-assets/4d4951193ae31115.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 41, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/eeff8b2922266b68.avif" srcSet="/site-assets/de9526e137664324.avif 300w, /site-assets/eeff8b2922266b68.avif 450w, /site-assets/14284da724e2c162.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 41, 10 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 10 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">10 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">41</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1511</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/c584e4534d071d93.webp" alt="" srcSet="/site-assets/be65c3b02976aec2.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr David Ballantyne</strong></a><span>Medical Practitioner - AHPRA No. MED0001212633</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/25c1d196fa7076c6.webp" srcSet="/site-assets/5486e4e28f20af65.webp 300w, /site-assets/25c1d196fa7076c6.webp 450w, /site-assets/cb23d6be80cbd63f.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 35, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/023c0a305328fc48.avif" srcSet="/site-assets/d7b6cbf9defacb81.webp 300w, /site-assets/023c0a305328fc48.avif 450w, /site-assets/a4ba0c446a4a563a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 35, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">35</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2,778</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/f13b974d61094823.webp" alt="" srcSet="/site-assets/0b7207ee23eb3372.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Hisham Khalid</strong></a><span>Medical Practitioner - AHPRA No. MED0002551412</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [box-shadow:rgba(22,20,51,0.08)_0px_12px_30px] [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair">
                <figure className="grr__img"><img src="/site-assets/45393072bb7a8771.avif" srcSet="/site-assets/0da96af2648636ad.avif 300w, /site-assets/45393072bb7a8771.avif 450w, /site-assets/94dc21eff1e8c6a5.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 40, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/31d2595fb065c3f9.avif" srcSet="/site-assets/0cc617a288153134.webp 300w, /site-assets/31d2595fb065c3f9.avif 450w, /site-assets/96c4569a0b554937.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 40, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col">
                <dl className="grr__specs">
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">40</dd>
                  </div>
                  <div className="grr__spec flex-col [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1536</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc"><span className="grr__face flex-none justify-center [box-shadow:0_0_0_2px_#FFFFFF,0_0_0_3px_var(--grr-line)]" aria-hidden="true"><img src="/site-assets/485317c43a2183d5.webp" alt="" srcSet="/site-assets/465bbdd6fb80e568.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [min-width:0px]"><a className="grr__doclink" href="/pages/our-medical-team"><strong>Dr Muchi Mandishona</strong></a><span>Medical Practitioner - AHPRA No. MED0002186052</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
          </ul>
          <p className="grr__count justify-center" aria-live="polite">1 of 18 <span>Swipe to see more</span></p>
          <p className="grr__empty" hidden>No results match this filter yet. Choose another pattern or see all results.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWeUnderstandCostMatters() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_kRW6Qf">
      <div className="section section-full">
        <section className="gcpay [max-width:100vw]" id="payment-plans" aria-labelledby="gcpay-h2">
          <div className="gcpay__wrap max-w-[1240px]">
            <div className="gcpay__card">
              <div className="gcpay__copy flex-[1_1_360px] flex-col [min-width:0px]">
                <span className="gcpay__icon justify-center [box-shadow:rgba(22,20,51,0.06)_0px_8px_20px] [@media(max-width:600px)]:self-start" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                    <path d="M6 15h4" />
                  </svg>
                </span>
                <h2 className="gcpay__h2 normal-case text-balance [letter-spacing:-0.02em]" id="gcpay-h2">We understand cost matters. Here's how we can help.</h2>
                <p className="gcpay__p">Hair restoration procedures vary in cost depending on your individual needs and clinical recommendation. At Artistic Clinic, we offer flexible payment options for eligible patients, with all treatments subject to medical assessment and approval.</p>
                <a className="gcpay__cta justify-center min-h-[56px] normal-case whitespace-nowrap [letter-spacing:0px]" href="/pages/personal-assessment">Book a consult<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
              </div>
              <div className="gcpay__list [min-width:0px]">
                <div className="gcpay__methods flex-col">
                  <h3 className="normal-case [letter-spacing:0px]">Payment methods we accept:</h3>
                  <ul className="flex-col">
                    <li><span className="gcpay__mi flex-none justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg></span>Third-party payment plans (Humm, Handypay, TLC, Superannuation*)</li>
                    <li><span className="gcpay__mi flex-none justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /><path d="M6 15h4" /></svg></span>Standard Upfront Payments (Credit, Debit, Direct Debit, BPAY)</li>
                  </ul>
                </div>
                <details className={"gcpay__item [&[open]]:[box-shadow:rgba(22,20,51,0.06)_0px_14px_34px]"} {...({ name: "gcpay-providers" } as any)}>
                  <summary className="gcpay__sum select-none">
                    <span className="gcpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v20" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                    </span>
                    <h3 className="gcpay__name flex-auto normal-case [letter-spacing:0px]">Finance with HandyPay</h3>
                    <span className="gcpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcpay__body flex-col">
                    <p>We've partnered with award-winning finance provider Handypay, so that you can access a simple, affordable payment plan and get your treatment started today.</p>
                    <p>To be eligible for a Handypay payment plan you must:</p>
                    <ul className="flex-col">
                      <li>Be 18 years of age or older</li>
                      <li>Be a citizen or permanent resident of Australia</li>
                      <li>Have no outstanding or unpaid defaults</li>
                      <li>Have no history of bankruptcy, nor be party to court judgment</li>
                      <li>Not be in hardship with a different financial provider</li>
                      <li>Have a regular income via active employment, whether employed or self-employed</li>
                      <li>Meet Handypay's credit eligibility criteria</li>
                    </ul>
                    <a className="gcpay__go self-start min-h-[40px] [text-underline-offset:4px]" href="/pages/personal-assessment">Get started with HandyPay today.</a>
                  </div>
                </details>
                <details className={"gcpay__item [&[open]]:[box-shadow:rgba(22,20,51,0.06)_0px_14px_34px]"} {...({ name: "gcpay-providers" } as any)}>
                  <summary className="gcpay__sum select-none">
                    <span className="gcpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </span>
                    <h3 className="gcpay__name flex-auto normal-case [letter-spacing:0px]">Finance with Humm</h3>
                    <span className="gcpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcpay__body flex-col">
                    <p>We've partnered with Humm to offer payment plans. These may allow you to spread out the cost of hair transplant procedures over time.</p>
                    <p>Approval is subject to Humm's terms, fees, and conditions. Speak with a consultant to learn what's available and how to apply.</p>
                  </div>
                </details>
                <details className={"gcpay__item [&[open]]:[box-shadow:rgba(22,20,51,0.06)_0px_14px_34px]"} {...({ name: "gcpay-providers" } as any)}>
                  <summary className="gcpay__sum select-none">
                    <span className="gcpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M5 21V10M19 21V10M9 21v-6h6v6" />
                        <path d="m2 10 10-7 10 7" />
                      </svg>
                    </span>
                    <h3 className="gcpay__name flex-auto normal-case [letter-spacing:0px]">Finance with TLC</h3>
                    <span className="gcpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcpay__body flex-col">
                    <p>Artistic Hair Transplant Centre works with TLC to offer flexible payment terms. Our internal team can assist you in exploring up to 9 available funding lines.</p>
                    <p>Eligibility criteria apply. Lending is subject to third-party approval. Your consultant can walk you through available options and help you apply.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionWhyChooseGroClinics() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_G3KpPg">
      <div className="section section-full">
        <section className="gcw [max-width:100vw]" id="why-gro" aria-labelledby="gcw-h2">
          <div className="gcw__wrap flex-col max-w-[1240px]">
            <div className="gcw__head flex-wrap justify-between">
              <h2 className="gcw__h2 normal-case [letter-spacing:-0.02em]" id="gcw-h2">Why Choose Artistic Hair Transplant Centre Australia</h2>
              <a className="gcw__cta justify-center min-h-[56px] normal-case whitespace-nowrap [box-shadow:rgba(22,20,51,0.28)_0px_16px_36px] [letter-spacing:0px]" href="/pages/personal-assessment">Book a consult<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
            </div>
            <ul className="gcw__grid">
              <li className="gcw__tile gcw__tile--vid [box-shadow:rgba(22,20,51,0.18)_0px_30px_70px] [min-width:0px]">
                <div className="gcw__frame">
                  <button className="gcw__play" type="button" data-video="https://cdn.shopify.com/videos/c/o/v/8517878154784f17a0b0499720dfd4e1.mp4" aria-label="Play video: why Artistic Hair Transplant Centre">{"\n            "}<img src="/site-assets/00b6d33007bd3720.avif" srcSet="/site-assets/9b4c731579733570.avif 600w, /site-assets/00b6d33007bd3720.avif 1000w" sizes="(max-width: 640px) 100vw, 580px" alt="" width="1000" height="563" loading="lazy" decoding="async" />{"\n            "}<span className="gcw__btn justify-center [box-shadow:rgba(10,9,20,0.35)_0px_18px_40px]" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="#161433"><path d="M8 5.5v13l11-6.5z" /></svg></span>{"\n            "}<span className="gcw__cap" aria-hidden="true"><span className="gcw__watch min-h-[28px]"><svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z" /></svg>Watch</span><strong>Why Artistic Hair Transplant Centre</strong></span>{"\n          "}</button>
                </div>
              </li>
              <li className="gcw__tile gcw__tile--map justify-end [min-width:0px]">
                <svg className="gcw__map" viewBox="0 0 400 340" aria-hidden="true">
                  <g fill="rgba(255,255,255,.22)">
                    <circle cx="183.5" cy="25.3" r="2.6" />
                    <circle cx="193.4" cy="25.3" r="2.6" />
                    <circle cx="203.3" cy="25.3" r="2.6" />
                    <circle cx="213.2" cy="25.3" r="2.6" />
                    <circle cx="223.1" cy="25.3" r="2.6" />
                    <circle cx="282.4" cy="25.3" r="2.6" />
                    <circle cx="173.6" cy="35.5" r="2.6" />
                    <circle cx="183.5" cy="35.5" r="2.6" />
                    <circle cx="193.4" cy="35.5" r="2.6" />
                    <circle cx="203.3" cy="35.5" r="2.6" />
                    <circle cx="213.2" cy="35.5" r="2.6" />
                    <circle cx="223.1" cy="35.5" r="2.6" />
                    <circle cx="282.4" cy="35.5" r="2.6" />
                    <circle cx="292.2" cy="35.5" r="2.6" />
                    <circle cx="144.0" cy="45.7" r="2.6" />
                    <circle cx="173.6" cy="45.7" r="2.6" />
                    <circle cx="183.5" cy="45.7" r="2.6" />
                    <circle cx="193.4" cy="45.7" r="2.6" />
                    <circle cx="203.3" cy="45.7" r="2.6" />
                    <circle cx="213.2" cy="45.7" r="2.6" />
                    <circle cx="223.1" cy="45.7" r="2.6" />
                    <circle cx="282.4" cy="45.7" r="2.6" />
                    <circle cx="292.2" cy="45.7" r="2.6" />
                    <circle cx="124.2" cy="55.9" r="2.6" />
                    <circle cx="134.1" cy="55.9" r="2.6" />
                    <circle cx="144.0" cy="55.9" r="2.6" />
                    <circle cx="153.9" cy="55.9" r="2.6" />
                    <circle cx="163.8" cy="55.9" r="2.6" />
                    <circle cx="173.6" cy="55.9" r="2.6" />
                    <circle cx="183.5" cy="55.9" r="2.6" />
                    <circle cx="193.4" cy="55.9" r="2.6" />
                    <circle cx="203.3" cy="55.9" r="2.6" />
                    <circle cx="213.2" cy="55.9" r="2.6" />
                    <circle cx="223.1" cy="55.9" r="2.6" />
                    <circle cx="232.9" cy="55.9" r="2.6" />
                    <circle cx="282.4" cy="55.9" r="2.6" />
                    <circle cx="292.2" cy="55.9" r="2.6" />
                    <circle cx="302.1" cy="55.9" r="2.6" />
                    <circle cx="312.0" cy="55.9" r="2.6" />
                    <circle cx="104.5" cy="66.1" r="2.6" />
                    <circle cx="114.4" cy="66.1" r="2.6" />
                    <circle cx="124.2" cy="66.1" r="2.6" />
                    <circle cx="134.1" cy="66.1" r="2.6" />
                    <circle cx="144.0" cy="66.1" r="2.6" />
                    <circle cx="153.9" cy="66.1" r="2.6" />
                    <circle cx="163.8" cy="66.1" r="2.6" />
                    <circle cx="173.6" cy="66.1" r="2.6" />
                    <circle cx="183.5" cy="66.1" r="2.6" />
                    <circle cx="193.4" cy="66.1" r="2.6" />
                    <circle cx="203.3" cy="66.1" r="2.6" />
                    <circle cx="213.2" cy="66.1" r="2.6" />
                    <circle cx="223.1" cy="66.1" r="2.6" />
                    <circle cx="232.9" cy="66.1" r="2.6" />
                    <circle cx="282.4" cy="66.1" r="2.6" />
                    <circle cx="292.2" cy="66.1" r="2.6" />
                    <circle cx="302.1" cy="66.1" r="2.6" />
                    <circle cx="312.0" cy="66.1" r="2.6" />
                    <circle cx="94.6" cy="76.3" r="2.6" />
                    <circle cx="104.5" cy="76.3" r="2.6" />
                    <circle cx="114.4" cy="76.3" r="2.6" />
                    <circle cx="124.2" cy="76.3" r="2.6" />
                    <circle cx="134.1" cy="76.3" r="2.6" />
                    <circle cx="144.0" cy="76.3" r="2.6" />
                    <circle cx="153.9" cy="76.3" r="2.6" />
                    <circle cx="163.8" cy="76.3" r="2.6" />
                    <circle cx="173.6" cy="76.3" r="2.6" />
                    <circle cx="183.5" cy="76.3" r="2.6" />
                    <circle cx="193.4" cy="76.3" r="2.6" />
                    <circle cx="203.3" cy="76.3" r="2.6" />
                    <circle cx="213.2" cy="76.3" r="2.6" />
                    <circle cx="223.1" cy="76.3" r="2.6" />
                    <circle cx="232.9" cy="76.3" r="2.6" />
                    <circle cx="242.8" cy="76.3" r="2.6" />
                    <circle cx="252.7" cy="76.3" r="2.6" />
                    <circle cx="272.5" cy="76.3" r="2.6" />
                    <circle cx="282.4" cy="76.3" r="2.6" />
                    <circle cx="292.2" cy="76.3" r="2.6" />
                    <circle cx="302.1" cy="76.3" r="2.6" />
                    <circle cx="312.0" cy="76.3" r="2.6" />
                    <circle cx="94.6" cy="86.5" r="2.6" />
                    <circle cx="104.5" cy="86.5" r="2.6" />
                    <circle cx="114.4" cy="86.5" r="2.6" />
                    <circle cx="124.2" cy="86.5" r="2.6" />
                    <circle cx="134.1" cy="86.5" r="2.6" />
                    <circle cx="144.0" cy="86.5" r="2.6" />
                    <circle cx="153.9" cy="86.5" r="2.6" />
                    <circle cx="163.8" cy="86.5" r="2.6" />
                    <circle cx="173.6" cy="86.5" r="2.6" />
                    <circle cx="183.5" cy="86.5" r="2.6" />
                    <circle cx="193.4" cy="86.5" r="2.6" />
                    <circle cx="203.3" cy="86.5" r="2.6" />
                    <circle cx="213.2" cy="86.5" r="2.6" />
                    <circle cx="223.1" cy="86.5" r="2.6" />
                    <circle cx="232.9" cy="86.5" r="2.6" />
                    <circle cx="242.8" cy="86.5" r="2.6" />
                    <circle cx="252.7" cy="86.5" r="2.6" />
                    <circle cx="262.6" cy="86.5" r="2.6" />
                    <circle cx="272.5" cy="86.5" r="2.6" />
                    <circle cx="282.4" cy="86.5" r="2.6" />
                    <circle cx="292.2" cy="86.5" r="2.6" />
                    <circle cx="302.1" cy="86.5" r="2.6" />
                    <circle cx="312.0" cy="86.5" r="2.6" />
                    <circle cx="74.8" cy="96.7" r="2.6" />
                    <circle cx="84.7" cy="96.7" r="2.6" />
                    <circle cx="94.6" cy="96.7" r="2.6" />
                    <circle cx="104.5" cy="96.7" r="2.6" />
                    <circle cx="114.4" cy="96.7" r="2.6" />
                    <circle cx="124.2" cy="96.7" r="2.6" />
                    <circle cx="134.1" cy="96.7" r="2.6" />
                    <circle cx="144.0" cy="96.7" r="2.6" />
                    <circle cx="153.9" cy="96.7" r="2.6" />
                    <circle cx="163.8" cy="96.7" r="2.6" />
                    <circle cx="173.6" cy="96.7" r="2.6" />
                    <circle cx="183.5" cy="96.7" r="2.6" />
                    <circle cx="193.4" cy="96.7" r="2.6" />
                    <circle cx="203.3" cy="96.7" r="2.6" />
                    <circle cx="213.2" cy="96.7" r="2.6" />
                    <circle cx="223.1" cy="96.7" r="2.6" />
                    <circle cx="232.9" cy="96.7" r="2.6" />
                    <circle cx="242.8" cy="96.7" r="2.6" />
                    <circle cx="252.7" cy="96.7" r="2.6" />
                    <circle cx="262.6" cy="96.7" r="2.6" />
                    <circle cx="272.5" cy="96.7" r="2.6" />
                    <circle cx="282.4" cy="96.7" r="2.6" />
                    <circle cx="292.2" cy="96.7" r="2.6" />
                    <circle cx="302.1" cy="96.7" r="2.6" />
                    <circle cx="312.0" cy="96.7" r="2.6" />
                    <circle cx="321.9" cy="96.7" r="2.6" />
                    <circle cx="55.1" cy="106.9" r="2.6" />
                    <circle cx="64.9" cy="106.9" r="2.6" />
                    <circle cx="74.8" cy="106.9" r="2.6" />
                    <circle cx="84.7" cy="106.9" r="2.6" />
                    <circle cx="94.6" cy="106.9" r="2.6" />
                    <circle cx="104.5" cy="106.9" r="2.6" />
                    <circle cx="114.4" cy="106.9" r="2.6" />
                    <circle cx="124.2" cy="106.9" r="2.6" />
                    <circle cx="134.1" cy="106.9" r="2.6" />
                    <circle cx="144.0" cy="106.9" r="2.6" />
                    <circle cx="153.9" cy="106.9" r="2.6" />
                    <circle cx="163.8" cy="106.9" r="2.6" />
                    <circle cx="173.6" cy="106.9" r="2.6" />
                    <circle cx="183.5" cy="106.9" r="2.6" />
                    <circle cx="193.4" cy="106.9" r="2.6" />
                    <circle cx="203.3" cy="106.9" r="2.6" />
                    <circle cx="213.2" cy="106.9" r="2.6" />
                    <circle cx="223.1" cy="106.9" r="2.6" />
                    <circle cx="232.9" cy="106.9" r="2.6" />
                    <circle cx="242.8" cy="106.9" r="2.6" />
                    <circle cx="252.7" cy="106.9" r="2.6" />
                    <circle cx="262.6" cy="106.9" r="2.6" />
                    <circle cx="272.5" cy="106.9" r="2.6" />
                    <circle cx="282.4" cy="106.9" r="2.6" />
                    <circle cx="292.2" cy="106.9" r="2.6" />
                    <circle cx="302.1" cy="106.9" r="2.6" />
                    <circle cx="312.0" cy="106.9" r="2.6" />
                    <circle cx="321.9" cy="106.9" r="2.6" />
                    <circle cx="331.8" cy="106.9" r="2.6" />
                    <circle cx="25.4" cy="117.1" r="2.6" />
                    <circle cx="35.3" cy="117.1" r="2.6" />
                    <circle cx="45.2" cy="117.1" r="2.6" />
                    <circle cx="55.1" cy="117.1" r="2.6" />
                    <circle cx="64.9" cy="117.1" r="2.6" />
                    <circle cx="74.8" cy="117.1" r="2.6" />
                    <circle cx="84.7" cy="117.1" r="2.6" />
                    <circle cx="94.6" cy="117.1" r="2.6" />
                    <circle cx="104.5" cy="117.1" r="2.6" />
                    <circle cx="114.4" cy="117.1" r="2.6" />
                    <circle cx="124.2" cy="117.1" r="2.6" />
                    <circle cx="134.1" cy="117.1" r="2.6" />
                    <circle cx="144.0" cy="117.1" r="2.6" />
                    <circle cx="153.9" cy="117.1" r="2.6" />
                    <circle cx="163.8" cy="117.1" r="2.6" />
                    <circle cx="173.6" cy="117.1" r="2.6" />
                    <circle cx="183.5" cy="117.1" r="2.6" />
                    <circle cx="193.4" cy="117.1" r="2.6" />
                    <circle cx="203.3" cy="117.1" r="2.6" />
                    <circle cx="213.2" cy="117.1" r="2.6" />
                    <circle cx="223.1" cy="117.1" r="2.6" />
                    <circle cx="232.9" cy="117.1" r="2.6" />
                    <circle cx="242.8" cy="117.1" r="2.6" />
                    <circle cx="252.7" cy="117.1" r="2.6" />
                    <circle cx="262.6" cy="117.1" r="2.6" />
                    <circle cx="272.5" cy="117.1" r="2.6" />
                    <circle cx="282.4" cy="117.1" r="2.6" />
                    <circle cx="292.2" cy="117.1" r="2.6" />
                    <circle cx="302.1" cy="117.1" r="2.6" />
                    <circle cx="312.0" cy="117.1" r="2.6" />
                    <circle cx="321.9" cy="117.1" r="2.6" />
                    <circle cx="331.8" cy="117.1" r="2.6" />
                    <circle cx="341.6" cy="117.1" r="2.6" />
                    <circle cx="15.5" cy="127.3" r="2.6" />
                    <circle cx="25.4" cy="127.3" r="2.6" />
                    <circle cx="35.3" cy="127.3" r="2.6" />
                    <circle cx="45.2" cy="127.3" r="2.6" />
                    <circle cx="55.1" cy="127.3" r="2.6" />
                    <circle cx="64.9" cy="127.3" r="2.6" />
                    <circle cx="74.8" cy="127.3" r="2.6" />
                    <circle cx="84.7" cy="127.3" r="2.6" />
                    <circle cx="94.6" cy="127.3" r="2.6" />
                    <circle cx="104.5" cy="127.3" r="2.6" />
                    <circle cx="114.4" cy="127.3" r="2.6" />
                    <circle cx="124.2" cy="127.3" r="2.6" />
                    <circle cx="134.1" cy="127.3" r="2.6" />
                    <circle cx="144.0" cy="127.3" r="2.6" />
                    <circle cx="153.9" cy="127.3" r="2.6" />
                    <circle cx="163.8" cy="127.3" r="2.6" />
                    <circle cx="173.6" cy="127.3" r="2.6" />
                    <circle cx="183.5" cy="127.3" r="2.6" />
                    <circle cx="193.4" cy="127.3" r="2.6" />
                    <circle cx="203.3" cy="127.3" r="2.6" />
                    <circle cx="213.2" cy="127.3" r="2.6" />
                    <circle cx="223.1" cy="127.3" r="2.6" />
                    <circle cx="232.9" cy="127.3" r="2.6" />
                    <circle cx="242.8" cy="127.3" r="2.6" />
                    <circle cx="252.7" cy="127.3" r="2.6" />
                    <circle cx="262.6" cy="127.3" r="2.6" />
                    <circle cx="272.5" cy="127.3" r="2.6" />
                    <circle cx="282.4" cy="127.3" r="2.6" />
                    <circle cx="292.2" cy="127.3" r="2.6" />
                    <circle cx="302.1" cy="127.3" r="2.6" />
                    <circle cx="312.0" cy="127.3" r="2.6" />
                    <circle cx="321.9" cy="127.3" r="2.6" />
                    <circle cx="331.8" cy="127.3" r="2.6" />
                    <circle cx="341.6" cy="127.3" r="2.6" />
                    <circle cx="351.5" cy="127.3" r="2.6" />
                    <circle cx="25.4" cy="137.5" r="2.6" />
                    <circle cx="35.3" cy="137.5" r="2.6" />
                    <circle cx="45.2" cy="137.5" r="2.6" />
                    <circle cx="55.1" cy="137.5" r="2.6" />
                    <circle cx="64.9" cy="137.5" r="2.6" />
                    <circle cx="74.8" cy="137.5" r="2.6" />
                    <circle cx="84.7" cy="137.5" r="2.6" />
                    <circle cx="94.6" cy="137.5" r="2.6" />
                    <circle cx="104.5" cy="137.5" r="2.6" />
                    <circle cx="114.4" cy="137.5" r="2.6" />
                    <circle cx="124.2" cy="137.5" r="2.6" />
                    <circle cx="134.1" cy="137.5" r="2.6" />
                    <circle cx="144.0" cy="137.5" r="2.6" />
                    <circle cx="153.9" cy="137.5" r="2.6" />
                    <circle cx="163.8" cy="137.5" r="2.6" />
                    <circle cx="173.6" cy="137.5" r="2.6" />
                    <circle cx="183.5" cy="137.5" r="2.6" />
                    <circle cx="193.4" cy="137.5" r="2.6" />
                    <circle cx="203.3" cy="137.5" r="2.6" />
                    <circle cx="213.2" cy="137.5" r="2.6" />
                    <circle cx="223.1" cy="137.5" r="2.6" />
                    <circle cx="232.9" cy="137.5" r="2.6" />
                    <circle cx="242.8" cy="137.5" r="2.6" />
                    <circle cx="252.7" cy="137.5" r="2.6" />
                    <circle cx="262.6" cy="137.5" r="2.6" />
                    <circle cx="272.5" cy="137.5" r="2.6" />
                    <circle cx="282.4" cy="137.5" r="2.6" />
                    <circle cx="292.2" cy="137.5" r="2.6" />
                    <circle cx="302.1" cy="137.5" r="2.6" />
                    <circle cx="312.0" cy="137.5" r="2.6" />
                    <circle cx="321.9" cy="137.5" r="2.6" />
                    <circle cx="331.8" cy="137.5" r="2.6" />
                    <circle cx="341.6" cy="137.5" r="2.6" />
                    <circle cx="351.5" cy="137.5" r="2.6" />
                    <circle cx="361.4" cy="137.5" r="2.6" />
                    <circle cx="25.4" cy="147.7" r="2.6" />
                    <circle cx="35.3" cy="147.7" r="2.6" />
                    <circle cx="45.2" cy="147.7" r="2.6" />
                    <circle cx="55.1" cy="147.7" r="2.6" />
                    <circle cx="64.9" cy="147.7" r="2.6" />
                    <circle cx="74.8" cy="147.7" r="2.6" />
                    <circle cx="84.7" cy="147.7" r="2.6" />
                    <circle cx="94.6" cy="147.7" r="2.6" />
                    <circle cx="104.5" cy="147.7" r="2.6" />
                    <circle cx="114.4" cy="147.7" r="2.6" />
                    <circle cx="124.2" cy="147.7" r="2.6" />
                    <circle cx="134.1" cy="147.7" r="2.6" />
                    <circle cx="144.0" cy="147.7" r="2.6" />
                    <circle cx="153.9" cy="147.7" r="2.6" />
                    <circle cx="163.8" cy="147.7" r="2.6" />
                    <circle cx="173.6" cy="147.7" r="2.6" />
                    <circle cx="183.5" cy="147.7" r="2.6" />
                    <circle cx="193.4" cy="147.7" r="2.6" />
                    <circle cx="203.3" cy="147.7" r="2.6" />
                    <circle cx="213.2" cy="147.7" r="2.6" />
                    <circle cx="223.1" cy="147.7" r="2.6" />
                    <circle cx="232.9" cy="147.7" r="2.6" />
                    <circle cx="242.8" cy="147.7" r="2.6" />
                    <circle cx="252.7" cy="147.7" r="2.6" />
                    <circle cx="262.6" cy="147.7" r="2.6" />
                    <circle cx="272.5" cy="147.7" r="2.6" />
                    <circle cx="282.4" cy="147.7" r="2.6" />
                    <circle cx="292.2" cy="147.7" r="2.6" />
                    <circle cx="302.1" cy="147.7" r="2.6" />
                    <circle cx="312.0" cy="147.7" r="2.6" />
                    <circle cx="321.9" cy="147.7" r="2.6" />
                    <circle cx="331.8" cy="147.7" r="2.6" />
                    <circle cx="341.6" cy="147.7" r="2.6" />
                    <circle cx="351.5" cy="147.7" r="2.6" />
                    <circle cx="361.4" cy="147.7" r="2.6" />
                    <circle cx="371.3" cy="147.7" r="2.6" />
                    <circle cx="381.2" cy="147.7" r="2.6" />
                    <circle cx="25.4" cy="157.9" r="2.6" />
                    <circle cx="35.3" cy="157.9" r="2.6" />
                    <circle cx="45.2" cy="157.9" r="2.6" />
                    <circle cx="55.1" cy="157.9" r="2.6" />
                    <circle cx="64.9" cy="157.9" r="2.6" />
                    <circle cx="74.8" cy="157.9" r="2.6" />
                    <circle cx="84.7" cy="157.9" r="2.6" />
                    <circle cx="94.6" cy="157.9" r="2.6" />
                    <circle cx="104.5" cy="157.9" r="2.6" />
                    <circle cx="114.4" cy="157.9" r="2.6" />
                    <circle cx="124.2" cy="157.9" r="2.6" />
                    <circle cx="134.1" cy="157.9" r="2.6" />
                    <circle cx="144.0" cy="157.9" r="2.6" />
                    <circle cx="153.9" cy="157.9" r="2.6" />
                    <circle cx="163.8" cy="157.9" r="2.6" />
                    <circle cx="173.6" cy="157.9" r="2.6" />
                    <circle cx="183.5" cy="157.9" r="2.6" />
                    <circle cx="193.4" cy="157.9" r="2.6" />
                    <circle cx="203.3" cy="157.9" r="2.6" />
                    <circle cx="213.2" cy="157.9" r="2.6" />
                    <circle cx="223.1" cy="157.9" r="2.6" />
                    <circle cx="232.9" cy="157.9" r="2.6" />
                    <circle cx="242.8" cy="157.9" r="2.6" />
                    <circle cx="252.7" cy="157.9" r="2.6" />
                    <circle cx="262.6" cy="157.9" r="2.6" />
                    <circle cx="272.5" cy="157.9" r="2.6" />
                    <circle cx="282.4" cy="157.9" r="2.6" />
                    <circle cx="292.2" cy="157.9" r="2.6" />
                    <circle cx="302.1" cy="157.9" r="2.6" />
                    <circle cx="312.0" cy="157.9" r="2.6" />
                    <circle cx="321.9" cy="157.9" r="2.6" />
                    <circle cx="331.8" cy="157.9" r="2.6" />
                    <circle cx="341.6" cy="157.9" r="2.6" />
                    <circle cx="351.5" cy="157.9" r="2.6" />
                    <circle cx="361.4" cy="157.9" r="2.6" />
                    <circle cx="371.3" cy="157.9" r="2.6" />
                    <circle cx="381.2" cy="157.9" r="2.6" />
                    <circle cx="25.4" cy="168.1" r="2.6" />
                    <circle cx="35.3" cy="168.1" r="2.6" />
                    <circle cx="45.2" cy="168.1" r="2.6" />
                    <circle cx="55.1" cy="168.1" r="2.6" />
                    <circle cx="64.9" cy="168.1" r="2.6" />
                    <circle cx="74.8" cy="168.1" r="2.6" />
                    <circle cx="84.7" cy="168.1" r="2.6" />
                    <circle cx="94.6" cy="168.1" r="2.6" />
                    <circle cx="104.5" cy="168.1" r="2.6" />
                    <circle cx="114.4" cy="168.1" r="2.6" />
                    <circle cx="124.2" cy="168.1" r="2.6" />
                    <circle cx="134.1" cy="168.1" r="2.6" />
                    <circle cx="144.0" cy="168.1" r="2.6" />
                    <circle cx="153.9" cy="168.1" r="2.6" />
                    <circle cx="163.8" cy="168.1" r="2.6" />
                    <circle cx="173.6" cy="168.1" r="2.6" />
                    <circle cx="183.5" cy="168.1" r="2.6" />
                    <circle cx="193.4" cy="168.1" r="2.6" />
                    <circle cx="203.3" cy="168.1" r="2.6" />
                    <circle cx="213.2" cy="168.1" r="2.6" />
                    <circle cx="223.1" cy="168.1" r="2.6" />
                    <circle cx="232.9" cy="168.1" r="2.6" />
                    <circle cx="242.8" cy="168.1" r="2.6" />
                    <circle cx="252.7" cy="168.1" r="2.6" />
                    <circle cx="262.6" cy="168.1" r="2.6" />
                    <circle cx="272.5" cy="168.1" r="2.6" />
                    <circle cx="282.4" cy="168.1" r="2.6" />
                    <circle cx="292.2" cy="168.1" r="2.6" />
                    <circle cx="302.1" cy="168.1" r="2.6" />
                    <circle cx="312.0" cy="168.1" r="2.6" />
                    <circle cx="321.9" cy="168.1" r="2.6" />
                    <circle cx="331.8" cy="168.1" r="2.6" />
                    <circle cx="341.6" cy="168.1" r="2.6" />
                    <circle cx="351.5" cy="168.1" r="2.6" />
                    <circle cx="361.4" cy="168.1" r="2.6" />
                    <circle cx="371.3" cy="168.1" r="2.6" />
                    <circle cx="381.2" cy="168.1" r="2.6" />
                    <circle cx="25.4" cy="178.3" r="2.6" />
                    <circle cx="35.3" cy="178.3" r="2.6" />
                    <circle cx="45.2" cy="178.3" r="2.6" />
                    <circle cx="55.1" cy="178.3" r="2.6" />
                    <circle cx="64.9" cy="178.3" r="2.6" />
                    <circle cx="74.8" cy="178.3" r="2.6" />
                    <circle cx="84.7" cy="178.3" r="2.6" />
                    <circle cx="94.6" cy="178.3" r="2.6" />
                    <circle cx="104.5" cy="178.3" r="2.6" />
                    <circle cx="114.4" cy="178.3" r="2.6" />
                    <circle cx="124.2" cy="178.3" r="2.6" />
                    <circle cx="134.1" cy="178.3" r="2.6" />
                    <circle cx="144.0" cy="178.3" r="2.6" />
                    <circle cx="153.9" cy="178.3" r="2.6" />
                    <circle cx="163.8" cy="178.3" r="2.6" />
                    <circle cx="173.6" cy="178.3" r="2.6" />
                    <circle cx="183.5" cy="178.3" r="2.6" />
                    <circle cx="193.4" cy="178.3" r="2.6" />
                    <circle cx="203.3" cy="178.3" r="2.6" />
                    <circle cx="213.2" cy="178.3" r="2.6" />
                    <circle cx="223.1" cy="178.3" r="2.6" />
                    <circle cx="232.9" cy="178.3" r="2.6" />
                    <circle cx="242.8" cy="178.3" r="2.6" />
                    <circle cx="252.7" cy="178.3" r="2.6" />
                    <circle cx="262.6" cy="178.3" r="2.6" />
                    <circle cx="272.5" cy="178.3" r="2.6" />
                    <circle cx="282.4" cy="178.3" r="2.6" />
                    <circle cx="292.2" cy="178.3" r="2.6" />
                    <circle cx="302.1" cy="178.3" r="2.6" />
                    <circle cx="312.0" cy="178.3" r="2.6" />
                    <circle cx="321.9" cy="178.3" r="2.6" />
                    <circle cx="331.8" cy="178.3" r="2.6" />
                    <circle cx="341.6" cy="178.3" r="2.6" />
                    <circle cx="351.5" cy="178.3" r="2.6" />
                    <circle cx="361.4" cy="178.3" r="2.6" />
                    <circle cx="371.3" cy="178.3" r="2.6" />
                    <circle cx="381.2" cy="178.3" r="2.6" />
                    <circle cx="25.4" cy="188.5" r="2.6" />
                    <circle cx="35.3" cy="188.5" r="2.6" />
                    <circle cx="45.2" cy="188.5" r="2.6" />
                    <circle cx="55.1" cy="188.5" r="2.6" />
                    <circle cx="64.9" cy="188.5" r="2.6" />
                    <circle cx="74.8" cy="188.5" r="2.6" />
                    <circle cx="84.7" cy="188.5" r="2.6" />
                    <circle cx="94.6" cy="188.5" r="2.6" />
                    <circle cx="104.5" cy="188.5" r="2.6" />
                    <circle cx="114.4" cy="188.5" r="2.6" />
                    <circle cx="124.2" cy="188.5" r="2.6" />
                    <circle cx="134.1" cy="188.5" r="2.6" />
                    <circle cx="144.0" cy="188.5" r="2.6" />
                    <circle cx="153.9" cy="188.5" r="2.6" />
                    <circle cx="163.8" cy="188.5" r="2.6" />
                    <circle cx="173.6" cy="188.5" r="2.6" />
                    <circle cx="183.5" cy="188.5" r="2.6" />
                    <circle cx="193.4" cy="188.5" r="2.6" />
                    <circle cx="203.3" cy="188.5" r="2.6" />
                    <circle cx="213.2" cy="188.5" r="2.6" />
                    <circle cx="223.1" cy="188.5" r="2.6" />
                    <circle cx="232.9" cy="188.5" r="2.6" />
                    <circle cx="242.8" cy="188.5" r="2.6" />
                    <circle cx="252.7" cy="188.5" r="2.6" />
                    <circle cx="262.6" cy="188.5" r="2.6" />
                    <circle cx="272.5" cy="188.5" r="2.6" />
                    <circle cx="282.4" cy="188.5" r="2.6" />
                    <circle cx="292.2" cy="188.5" r="2.6" />
                    <circle cx="302.1" cy="188.5" r="2.6" />
                    <circle cx="312.0" cy="188.5" r="2.6" />
                    <circle cx="321.9" cy="188.5" r="2.6" />
                    <circle cx="331.8" cy="188.5" r="2.6" />
                    <circle cx="341.6" cy="188.5" r="2.6" />
                    <circle cx="351.5" cy="188.5" r="2.6" />
                    <circle cx="361.4" cy="188.5" r="2.6" />
                    <circle cx="371.3" cy="188.5" r="2.6" />
                    <circle cx="381.2" cy="188.5" r="2.6" />
                    <circle cx="25.4" cy="198.7" r="2.6" />
                    <circle cx="35.3" cy="198.7" r="2.6" />
                    <circle cx="45.2" cy="198.7" r="2.6" />
                    <circle cx="55.1" cy="198.7" r="2.6" />
                    <circle cx="64.9" cy="198.7" r="2.6" />
                    <circle cx="74.8" cy="198.7" r="2.6" />
                    <circle cx="84.7" cy="198.7" r="2.6" />
                    <circle cx="94.6" cy="198.7" r="2.6" />
                    <circle cx="104.5" cy="198.7" r="2.6" />
                    <circle cx="114.4" cy="198.7" r="2.6" />
                    <circle cx="124.2" cy="198.7" r="2.6" />
                    <circle cx="134.1" cy="198.7" r="2.6" />
                    <circle cx="144.0" cy="198.7" r="2.6" />
                    <circle cx="153.9" cy="198.7" r="2.6" />
                    <circle cx="163.8" cy="198.7" r="2.6" />
                    <circle cx="173.6" cy="198.7" r="2.6" />
                    <circle cx="183.5" cy="198.7" r="2.6" />
                    <circle cx="193.4" cy="198.7" r="2.6" />
                    <circle cx="203.3" cy="198.7" r="2.6" />
                    <circle cx="213.2" cy="198.7" r="2.6" />
                    <circle cx="223.1" cy="198.7" r="2.6" />
                    <circle cx="232.9" cy="198.7" r="2.6" />
                    <circle cx="242.8" cy="198.7" r="2.6" />
                    <circle cx="252.7" cy="198.7" r="2.6" />
                    <circle cx="262.6" cy="198.7" r="2.6" />
                    <circle cx="272.5" cy="198.7" r="2.6" />
                    <circle cx="282.4" cy="198.7" r="2.6" />
                    <circle cx="292.2" cy="198.7" r="2.6" />
                    <circle cx="302.1" cy="198.7" r="2.6" />
                    <circle cx="312.0" cy="198.7" r="2.6" />
                    <circle cx="321.9" cy="198.7" r="2.6" />
                    <circle cx="331.8" cy="198.7" r="2.6" />
                    <circle cx="341.6" cy="198.7" r="2.6" />
                    <circle cx="351.5" cy="198.7" r="2.6" />
                    <circle cx="361.4" cy="198.7" r="2.6" />
                    <circle cx="371.3" cy="198.7" r="2.6" />
                    <circle cx="381.2" cy="198.7" r="2.6" />
                    <circle cx="25.4" cy="208.9" r="2.6" />
                    <circle cx="35.3" cy="208.9" r="2.6" />
                    <circle cx="45.2" cy="208.9" r="2.6" />
                    <circle cx="55.1" cy="208.9" r="2.6" />
                    <circle cx="64.9" cy="208.9" r="2.6" />
                    <circle cx="74.8" cy="208.9" r="2.6" />
                    <circle cx="84.7" cy="208.9" r="2.6" />
                    <circle cx="94.6" cy="208.9" r="2.6" />
                    <circle cx="104.5" cy="208.9" r="2.6" />
                    <circle cx="114.4" cy="208.9" r="2.6" />
                    <circle cx="124.2" cy="208.9" r="2.6" />
                    <circle cx="134.1" cy="208.9" r="2.6" />
                    <circle cx="144.0" cy="208.9" r="2.6" />
                    <circle cx="153.9" cy="208.9" r="2.6" />
                    <circle cx="163.8" cy="208.9" r="2.6" />
                    <circle cx="173.6" cy="208.9" r="2.6" />
                    <circle cx="183.5" cy="208.9" r="2.6" />
                    <circle cx="193.4" cy="208.9" r="2.6" />
                    <circle cx="203.3" cy="208.9" r="2.6" />
                    <circle cx="213.2" cy="208.9" r="2.6" />
                    <circle cx="223.1" cy="208.9" r="2.6" />
                    <circle cx="232.9" cy="208.9" r="2.6" />
                    <circle cx="242.8" cy="208.9" r="2.6" />
                    <circle cx="252.7" cy="208.9" r="2.6" />
                    <circle cx="262.6" cy="208.9" r="2.6" />
                    <circle cx="272.5" cy="208.9" r="2.6" />
                    <circle cx="282.4" cy="208.9" r="2.6" />
                    <circle cx="292.2" cy="208.9" r="2.6" />
                    <circle cx="302.1" cy="208.9" r="2.6" />
                    <circle cx="312.0" cy="208.9" r="2.6" />
                    <circle cx="321.9" cy="208.9" r="2.6" />
                    <circle cx="331.8" cy="208.9" r="2.6" />
                    <circle cx="341.6" cy="208.9" r="2.6" />
                    <circle cx="351.5" cy="208.9" r="2.6" />
                    <circle cx="361.4" cy="208.9" r="2.6" />
                    <circle cx="371.3" cy="208.9" r="2.6" />
                    <circle cx="35.3" cy="219.1" r="2.6" />
                    <circle cx="45.2" cy="219.1" r="2.6" />
                    <circle cx="55.1" cy="219.1" r="2.6" />
                    <circle cx="64.9" cy="219.1" r="2.6" />
                    <circle cx="74.8" cy="219.1" r="2.6" />
                    <circle cx="84.7" cy="219.1" r="2.6" />
                    <circle cx="94.6" cy="219.1" r="2.6" />
                    <circle cx="104.5" cy="219.1" r="2.6" />
                    <circle cx="114.4" cy="219.1" r="2.6" />
                    <circle cx="124.2" cy="219.1" r="2.6" />
                    <circle cx="134.1" cy="219.1" r="2.6" />
                    <circle cx="144.0" cy="219.1" r="2.6" />
                    <circle cx="203.3" cy="219.1" r="2.6" />
                    <circle cx="213.2" cy="219.1" r="2.6" />
                    <circle cx="223.1" cy="219.1" r="2.6" />
                    <circle cx="232.9" cy="219.1" r="2.6" />
                    <circle cx="242.8" cy="219.1" r="2.6" />
                    <circle cx="252.7" cy="219.1" r="2.6" />
                    <circle cx="262.6" cy="219.1" r="2.6" />
                    <circle cx="272.5" cy="219.1" r="2.6" />
                    <circle cx="282.4" cy="219.1" r="2.6" />
                    <circle cx="292.2" cy="219.1" r="2.6" />
                    <circle cx="302.1" cy="219.1" r="2.6" />
                    <circle cx="312.0" cy="219.1" r="2.6" />
                    <circle cx="321.9" cy="219.1" r="2.6" />
                    <circle cx="331.8" cy="219.1" r="2.6" />
                    <circle cx="341.6" cy="219.1" r="2.6" />
                    <circle cx="351.5" cy="219.1" r="2.6" />
                    <circle cx="361.4" cy="219.1" r="2.6" />
                    <circle cx="371.3" cy="219.1" r="2.6" />
                    <circle cx="35.3" cy="229.3" r="2.6" />
                    <circle cx="45.2" cy="229.3" r="2.6" />
                    <circle cx="55.1" cy="229.3" r="2.6" />
                    <circle cx="64.9" cy="229.3" r="2.6" />
                    <circle cx="74.8" cy="229.3" r="2.6" />
                    <circle cx="84.7" cy="229.3" r="2.6" />
                    <circle cx="94.6" cy="229.3" r="2.6" />
                    <circle cx="104.5" cy="229.3" r="2.6" />
                    <circle cx="114.4" cy="229.3" r="2.6" />
                    <circle cx="223.1" cy="229.3" r="2.6" />
                    <circle cx="232.9" cy="229.3" r="2.6" />
                    <circle cx="242.8" cy="229.3" r="2.6" />
                    <circle cx="252.7" cy="229.3" r="2.6" />
                    <circle cx="262.6" cy="229.3" r="2.6" />
                    <circle cx="272.5" cy="229.3" r="2.6" />
                    <circle cx="282.4" cy="229.3" r="2.6" />
                    <circle cx="292.2" cy="229.3" r="2.6" />
                    <circle cx="302.1" cy="229.3" r="2.6" />
                    <circle cx="312.0" cy="229.3" r="2.6" />
                    <circle cx="321.9" cy="229.3" r="2.6" />
                    <circle cx="331.8" cy="229.3" r="2.6" />
                    <circle cx="341.6" cy="229.3" r="2.6" />
                    <circle cx="351.5" cy="229.3" r="2.6" />
                    <circle cx="361.4" cy="229.3" r="2.6" />
                    <circle cx="371.3" cy="229.3" r="2.6" />
                    <circle cx="35.3" cy="239.5" r="2.6" />
                    <circle cx="45.2" cy="239.5" r="2.6" />
                    <circle cx="55.1" cy="239.5" r="2.6" />
                    <circle cx="64.9" cy="239.5" r="2.6" />
                    <circle cx="74.8" cy="239.5" r="2.6" />
                    <circle cx="84.7" cy="239.5" r="2.6" />
                    <circle cx="94.6" cy="239.5" r="2.6" />
                    <circle cx="232.9" cy="239.5" r="2.6" />
                    <circle cx="242.8" cy="239.5" r="2.6" />
                    <circle cx="252.7" cy="239.5" r="2.6" />
                    <circle cx="262.6" cy="239.5" r="2.6" />
                    <circle cx="272.5" cy="239.5" r="2.6" />
                    <circle cx="282.4" cy="239.5" r="2.6" />
                    <circle cx="292.2" cy="239.5" r="2.6" />
                    <circle cx="302.1" cy="239.5" r="2.6" />
                    <circle cx="312.0" cy="239.5" r="2.6" />
                    <circle cx="321.9" cy="239.5" r="2.6" />
                    <circle cx="331.8" cy="239.5" r="2.6" />
                    <circle cx="341.6" cy="239.5" r="2.6" />
                    <circle cx="351.5" cy="239.5" r="2.6" />
                    <circle cx="361.4" cy="239.5" r="2.6" />
                    <circle cx="252.7" cy="249.7" r="2.6" />
                    <circle cx="262.6" cy="249.7" r="2.6" />
                    <circle cx="272.5" cy="249.7" r="2.6" />
                    <circle cx="282.4" cy="249.7" r="2.6" />
                    <circle cx="292.2" cy="249.7" r="2.6" />
                    <circle cx="302.1" cy="249.7" r="2.6" />
                    <circle cx="312.0" cy="249.7" r="2.6" />
                    <circle cx="321.9" cy="249.7" r="2.6" />
                    <circle cx="331.8" cy="249.7" r="2.6" />
                    <circle cx="341.6" cy="249.7" r="2.6" />
                    <circle cx="351.5" cy="249.7" r="2.6" />
                    <circle cx="361.4" cy="249.7" r="2.6" />
                    <circle cx="262.6" cy="259.9" r="2.6" />
                    <circle cx="272.5" cy="259.9" r="2.6" />
                    <circle cx="282.4" cy="259.9" r="2.6" />
                    <circle cx="292.2" cy="259.9" r="2.6" />
                    <circle cx="302.1" cy="259.9" r="2.6" />
                    <circle cx="312.0" cy="259.9" r="2.6" />
                    <circle cx="321.9" cy="259.9" r="2.6" />
                    <circle cx="331.8" cy="259.9" r="2.6" />
                    <circle cx="341.6" cy="259.9" r="2.6" />
                    <circle cx="351.5" cy="259.9" r="2.6" />
                    <circle cx="361.4" cy="259.9" r="2.6" />
                    <circle cx="262.6" cy="270.1" r="2.6" />
                    <circle cx="272.5" cy="270.1" r="2.6" />
                    <circle cx="282.4" cy="270.1" r="2.6" />
                    <circle cx="292.2" cy="270.1" r="2.6" />
                    <circle cx="302.1" cy="270.1" r="2.6" />
                    <circle cx="312.0" cy="270.1" r="2.6" />
                    <circle cx="321.9" cy="270.1" r="2.6" />
                    <circle cx="331.8" cy="270.1" r="2.6" />
                    <circle cx="341.6" cy="270.1" r="2.6" />
                    <circle cx="351.5" cy="270.1" r="2.6" />
                    <circle cx="292.2" cy="280.3" r="2.6" />
                    <circle cx="302.1" cy="280.3" r="2.6" />
                    <circle cx="312.0" cy="280.3" r="2.6" />
                    <circle cx="321.9" cy="280.3" r="2.6" />
                    <circle cx="331.8" cy="280.3" r="2.6" />
                    <circle cx="312.0" cy="310.9" r="2.6" />
                    <circle cx="321.9" cy="310.9" r="2.6" />
                    <circle cx="331.8" cy="310.9" r="2.6" />
                    <circle cx="321.9" cy="321.1" r="2.6" />
                    <circle cx="331.8" cy="321.1" r="2.6" />
                  </g>
                  <g style={{ "--d": "0.0s" } as CSSProperties}>
                    <circle className="gcw__pulse fill-none [stroke:rgb(255,255,255)] [stroke-width:2]" cx="36.3" cy="218.1" r="6" />
                    <circle cx="36.3" cy="218.1" r="5.5" fill="#fff" />
                    <text className="[fill:rgb(255,255,255)]" x="48.3" y="222.1" textAnchor="start">Perth</text>
                  </g>
                  <g style={{ "--d": "0.35s" } as CSSProperties}>
                    <circle className="gcw__pulse fill-none [stroke:rgb(255,255,255)] [stroke-width:2]" cx="386.2" cy="171.9" r="6" />
                    <circle cx="386.2" cy="171.9" r="5.5" fill="#fff" />
                    <text className="[fill:rgb(255,255,255)]" x="374.2" y="171.9" textAnchor="end">Brisbane</text>
                  </g>
                  <g style={{ "--d": "0.7s" } as CSSProperties}>
                    <circle className="gcw__pulse fill-none [stroke:rgb(255,255,255)] [stroke-width:2]" cx="389.9" cy="188.5" r="6" />
                    <circle cx="389.9" cy="188.5" r="5.5" fill="#fff" />
                    <text className="[fill:rgb(255,255,255)]" x="377.9" y="196.5" textAnchor="end">Gold Coast</text>
                  </g>
                  <g style={{ "--d": "1.0499999999999998s" } as CSSProperties}>
                    <circle className="gcw__pulse fill-none [stroke:rgb(255,255,255)] [stroke-width:2]" cx="368.9" cy="236.7" r="6" />
                    <circle cx="368.9" cy="236.7" r="5.5" fill="#fff" />
                    <text className="[fill:rgb(255,255,255)]" x="356.9" y="240.7" textAnchor="end">Sydney</text>
                  </g>
                  <g style={{ "--d": "1.4s" } as CSSProperties}>
                    <circle className="gcw__pulse fill-none [stroke:rgb(255,255,255)] [stroke-width:2]" cx="310.2" cy="275.0" r="6" />
                    <circle cx="310.2" cy="275.0" r="5.5" fill="#fff" />
                    <text className="[fill:rgb(255,255,255)]" x="298.2" y="281.0" textAnchor="end">Melbourne</text>
                  </g>
                </svg>
                <div className="gcw__map-copy flex-col max-w-[30em]">
                  <h3 className="gcw__h3 normal-case [letter-spacing:-0.01em]">Personalised Care Across Australia</h3>
                  <p>We're conveniently located in Sydney, Melbourne, Perth, Brisbane and the Gold Coast. Choosing locally means you may easily access further treatments and aftercare without travelling too far.</p>
                </div>
              </li>
              <li className="gcw__tile gcw__tile--num justify-center [min-width:0px]">
                <h3 className="gcw__h3 normal-case [letter-spacing:-0.01em]">15,000+ Clients Treated</h3>
                <p>Experienced hair restoration clinic, with over a decade of results across the country. That depth of experience informs every procedure we perform.</p>
              </li>
              <li className="gcw__tile gcw__tile--fue [min-width:0px]">
                <figure className="gcw__photo">
                  <img src="/site-assets/43cf722036219ba1.avif" srcSet="/site-assets/4edafc4317524d15.avif 400w, /site-assets/43cf722036219ba1.avif 600w" sizes="(max-width: 640px) 90vw, 360px" alt="Follicles being placed with an implanter during a Artistic Hair Transplant Centre procedure" width="600" height="320" loading="lazy" decoding="async" />
                  <span className="gcw__tag min-h-[26px]">10+ years refining FUE</span>
                </figure>
                <h3 className="gcw__h3 normal-case [letter-spacing:-0.01em]">Refined FUE Technique</h3>
                <p>Our approach to single-follicle extraction has been refined over 10+ years, designed to increase natural density and minimise visible scarring at the donor site.</p>
              </li>
              <li className="gcw__tile gcw__tile--doc [min-width:0px]">
                <div className="gcw__faces justify-center" aria-hidden="true"><img className="[box-shadow:rgb(255,255,255)_0px_0px_0px_3px,rgba(22,20,51,0.12)_0px_8px_18px]" src="/site-assets/3de1e8409c3c4eb2.avif" alt="" width="54" height="54" loading="lazy" decoding="async" /><img className="[box-shadow:rgb(255,255,255)_0px_0px_0px_3px,rgba(22,20,51,0.12)_0px_8px_18px]" src="/site-assets/efa89a14a43d22b1.avif" alt="" width="54" height="54" loading="lazy" decoding="async" /><img className="[box-shadow:rgb(255,255,255)_0px_0px_0px_3px,rgba(22,20,51,0.12)_0px_8px_18px]" src="/site-assets/82bef549d62e84d2.avif" alt="" width="54" height="54" loading="lazy" decoding="async" /><img className="[box-shadow:rgb(255,255,255)_0px_0px_0px_3px,rgba(22,20,51,0.12)_0px_8px_18px]" src="/site-assets/c6fa7010e7fa0137.avif" alt="" width="54" height="54" loading="lazy" decoding="async" /><span className="gcw__chip min-h-[28px]"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA</span></div>
                <h3 className="gcw__h3 normal-case [letter-spacing:-0.01em]">Doctor Hairline Design</h3>
                <p>Every hairline is personally planned by doctors, not delegated to technicians. You'll meet your doctor on the morning of your procedure.</p>
              </li>
              <li className="gcw__tile gcw__tile--hl [min-width:0px]">
                <figure className="gcw__photo">
                  <img src="/site-assets/f821690b6eb82744.avif" srcSet="/site-assets/1cd1dcb0bc8aef82.avif 400w, /site-assets/f821690b6eb82744.avif 600w" sizes="(max-width: 640px) 90vw, 360px" alt="A Artistic Hair Transplant Centre doctor planning a hairline" width="600" height="320" loading="lazy" decoding="async" />
                  <span className="gcw__tag min-h-[26px]">Mapped to your face</span>
                </figure>
                <h3 className="gcw__h3 normal-case [letter-spacing:-0.01em]">Natural Hairline Design</h3>
                <p>Every procedure is mapped to your facial structure, age, and growth pattern. The goal is a hairline that works with your natural growth pattern.</p>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionFrequentlyAskedQuestions() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__custom_html_ncWKib">
      <div className="section section-full">
        <section className="gcq2 [max-width:100vw]" id="faq" aria-labelledby="gcq2-h2">
          <div className="gcq2__wrap max-w-[1240px]">
            <div className="gcq2__grid">
              <div className="gcq2__side flex-col">
                <h2 className="gcq2__h2 normal-case [letter-spacing:-0.02em]" id="gcq2-h2">Frequently Asked Questions</h2>
                <p className="gcq2__sub">Our doctors answer the questions we frequently get asked:</p>
                <ul className="gcq2__cats" role="tablist" aria-label="Question topics">
                  <li role="presentation">
                    <button className="gcq2__cat [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="costs" id="gcq2-c-costs" aria-controls="gcq2-list" aria-selected="true" tabIndex={0}>
                      <span className="gcq2__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="5" width="20" height="14" rx="2" />
                          <path d="M2 10h20" />
                          <path d="M6 15h4" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Costs and Payment</span>
                      <span className="gcq2__count flex-none justify-center min-w-[26px]">5</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcq2__cat [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="procedure" id="gcq2-c-procedure" aria-controls="gcq2-list" aria-selected="false" tabIndex={-1}>
                      <span className="gcq2__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Understanding the Procedure</span>
                      <span className="gcq2__count flex-none justify-center min-w-[26px]">4</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcq2__cat [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="treatments" id="gcq2-c-treatments" aria-controls="gcq2-list" aria-selected="false" tabIndex={-1}>
                      <span className="gcq2__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7z" />
                          <path d="m8.5 8.5 7 7" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Treatment options</span>
                      <span className="gcq2__count flex-none justify-center min-w-[26px]">2</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcq2__cat [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="recovery" id="gcq2-c-recovery" aria-controls="gcq2-list" aria-selected="false" tabIndex={-1}>
                      <span className="gcq2__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 17l6-6 4 4 8-8" />
                          <path d="M14 7h7v7" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Recovery and results</span>
                      <span className="gcq2__count flex-none justify-center min-w-[26px]">3</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcq2__cat [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="general" id="gcq2-c-general" aria-controls="gcq2-list" aria-selected="false" tabIndex={-1}>
                      <span className="gcq2__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" />
                          <path d="M12 17h.01" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">General Questions</span>
                      <span className="gcq2__count flex-none justify-center min-w-[26px]">6</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcq2__cat [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="all" id="gcq2-c-all" aria-controls="gcq2-list" aria-selected="false" tabIndex={-1}>
                      <span className="gcq2__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">All questions</span>
                      <span className="gcq2__count flex-none justify-center min-w-[26px]">20</span>
                    </button>
                  </li>
                </ul>
                <div className="gcq2__help flex-col">
                  <p><strong>Still have a question?</strong>A hair growth advisor can talk it through with you.</p>
                  <a className="gcq2__cta justify-center min-h-[48px] normal-case whitespace-nowrap [letter-spacing:0px]" href="/pages/personal-assessment">Book a free 15-minute discovery call<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                </div>
              </div>
              <div className="gcq2__list flex-col [min-width:0px]" id="gcq2-list" role="tabpanel" aria-labelledby="gcq2-c-costs">
                <details className={"gcq2__item [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="costs" open {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How much does a hair transplant cost at Artistic Clinic?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>The exact cost of a hair transplant procedure depends on the number of grafts you need, your hair restoration goals and your clinical suitability. They typically range from around $12,000 to $17,000. Your consultants will provide a tailored, no-obligation quote after an initial assessment.</p>
                  </div>
                </details>
                <details className={"gcq2__item [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="costs" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Can I pay for my hair transplant in instalments?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Yes. We offer flexible payment options through third-party finance providers. Conditions apply, and eligibility can be discussed with your consultant.</p>
                  </div>
                </details>
                <details className={"gcq2__item [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="costs" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Can I use my super to fund my hair transplants?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Early release of superannuation is sometimes possible under ATO compassionate grounds. However, eligibility depends on your situation and the ATO's final decision. Access tends to be available only in very limited circumstances, and should only be considered as a last resort where all other options have been exhausted.</p>
                  </div>
                </details>
                <details className={"gcq2__item [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="costs" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Does a hair transplant cost more in Australia?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>In terms of upfront pricing, a hair transplant in Australia may cost more than in countries like Turkey or Thailand.</p>
                    <p>However, travelling to and from these clinics often comes with hidden costs you won't face with a local Australian or New Zealand clinic. These include:</p>
                    <ul className="flex-col">
                      <li><strong>Cost of travel:</strong> Unless you have found a package deal a clinic offers that includes flights and accommodations, you will need to pay for a ticket to and from the country you have chosen.</li>
                      <li><strong>Accommodation and travel:</strong> Without a package deal, you will need to pay out of pocket for your hotel and travel fees to reach the clinic. Keep in mind, this will also include recovery time if you are not flying back immediately, which can seriously blow up accommodation costs.</li>
                      <li><strong>Time off work and recovery:</strong> In order to use an overseas hair transplant clinic, you will need to take a week or more off work to travel, settle and recover, either abroad or once you're back.</li>
                    </ul>
                    <p>Comparatively, with an Australian clinic, you will only need to pay for the procedural plan.</p>
                  </div>
                </details>
                <details className={"gcq2__item [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="costs" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Are there any hidden fees in hair transplant procedure?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>At Artistic Hair Transplant Centre, we give a complete overview of your fees in our no-obligation quote. Our quote will include the AHPRA-registered doctor hairline design, local anaesthesia if needed, PFP procedure and a complete aftercare plan. Same price, same inclusions and same standard at all of our clinics.</p>
                    <p>Some other clinics may invoice differently, including separate consultation charges, operating theatre fees, separate billing for an anaesthetist, post-op medications, specialised aftercare and more.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="procedure" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>What is a hair transplant?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>A hair transplant involves moving healthy hair follicles from one area of the scalp to another. At Artistic Clinic, this is done using a technique called Follicular Unit Extraction (FUE), performed or overseen by registered doctors.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="procedure" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How does a hair transplant work?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>We extract hair follicles from the donor area and carefully implant them into areas of thinning or loss. Artistic Clinic's method uses precision tools and our internal follicle placement technique.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="procedure" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Is a hair transplant permanent?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Transplanted follicles are intended to be long-lasting. However, results vary, and ongoing hair loss in untreated areas can occur. If the root cause of hair loss isn't treated, transplanted hair may also be affected. A clinician can set realistic expectations during your assessment.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="procedure" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>What should I be wary of when choosing a hair transplant?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>A few red flags and risks to be wary of before committing to a hair transplant include:</p>
                    <ul className="flex-col">
                      <li><strong>No doctor involvement:</strong> Some clinics use technicians to plan and perform the procedure, with little to no involvement from AHPRA-registered doctors. At Artistic Clinic, all our procedures are overseen or performed by our experienced and qualified doctors.</li>
                      <li><strong>High-volume clinics:</strong> Some clinics may have a high volume of clients or promise 'unlimited' grafts. At Artistic Hair Transplant Centre, we tailor each treatment plan to our patients' unique features, including hair type, scalp health, colour, and more.</li>
                      <li><strong>High-pressure sales:</strong> Urgent 'day one' sales, discounts or rushed booking tactics may not have long-term aftercare baked into the pricing. At Artistic Clinic clinics, we do not rush your planning stage, and if you are not compatible with procedure, we let you know ASAP instead of forcing a sale.</li>
                      <li><strong>Lack of transparency:</strong> Hair transplants are not simple, and details like the exact method used, warnings about shock loss and the typical recovery procedure matter to your long-term results.</li>
                    </ul>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="treatments" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>What other treatments does Artistic Clinic offer besides hair transplants?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>In addition to hair transplants, our AHPRA-registered doctors offer the following services, depending on eligibility:</p>
                    <ul className="flex-col">
                      <li>Prescription haircare (following clinical approval)</li>
                      <li>Growth Factor Therapy (e.g. PRF)</li>
                      <li>Low-Level Light Therapy (LLLT)</li>
                      <li>Deep scalp cleansing treatments</li>
                      <li>Home-use support products</li>
                    </ul>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="treatments" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Am I eligible for a hair transplant?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>You may be eligible for a hair transplant depending on the exact cause of your hair loss, the stage of hair loss, your general health, and your clinical suitability. Our consultant will guide you through what determines your eligibility and will let you know during consultation if you are not compatible with a hair transplant.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="recovery" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How long does it take to recover from a hair transplant?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Recovery from the initial procedure may take 4 weeks with time off work, lifestyle restrictions and temporary limitations on activity. Individual recovery times and result timelines vary.</p>
                    <p>You may experience minor redness, scabbing and swelling for 1-2 weeks after your initial procedure. Within 2-4 weeks, scabbing may clear up, but you may experience temporary shedding. This is completely normal and is known as shock loss.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="recovery" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How long does a hair transplant take to work?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Hair growth varies from person to person. Many clients notice shedding in the first few weeks, followed by gradual regrowth from 3 to 6 months, with more visible changes by 12 months. Crown areas may also take up to 18 months.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="recovery" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Is a hair transplant painful?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Our PFP method is designed to be minimally invasive, with pain management options available. All procedures are performed by experienced registered practitioners with safety measures in place. Individual experiences and pain thresholds may vary, and some post-procedure sensitivity may be part of normal healing.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="general" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Does Medicare cover hair transplants?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>No, Medicare typically does not cover hair transplants, as hair transplants are considered cosmetic procedure, which is generally not covered. However, if a hair transplant is needed as a result of trauma, burns or other specific medical conditions, it may be eligible for a Medicare rebate under the reconstructive procedure classification.</p>
                    <p>Please check the Medicare website or consult your doctor or dermatologist to see whether you are eligible.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="general" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How much is 3,000 grafts of hair in Australia?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>The exact cost of 3,000 hair grafts in Australia varies by surgical technique and clinic rates, but typically ranges from $15,000 to $22,000. Individual grafts typically cost between $5.00 and $12.00 per graft.</p>
                    <p>At Artistic Hair Transplant Centre, we use a FUE method to minimise scarring and recovery time. This procedure typically costs $12,000 to $17,000, although costs may vary depending on the procedure.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="general" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>Is a hair transplant 100% successful?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>No, a hair transplant is not 100% successful, and many factors like skill, preparation, donor hair quality and pre-existing medical conditions may affect the final result.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="general" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How long do hair transplants really last?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>In most cases, a hair transplant is designed to be long-lasting. The transplanted follicles retain their original characteristics, which means they may not be as affected by DHT, the hormone that causes hair loss.</p>
                    <p>However, longevity depends on several factors, such as:</p>
                    <ul className="flex-col">
                      <li>The stability of your hair loss at the time of procedure</li>
                      <li>Your genetics and age</li>
                      <li>Post-operative care and medical management</li>
                      <li>Your overall scalp health and underlying conditions</li>
                    </ul>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="general" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>How many grafts do I need?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>The number of grafts you need depends on the area affected by balding:</p>
                    <ul className="flex-col">
                      <li>A hairline or temple-only transplant may need around 800 to 2,000 grafts.</li>
                      <li>A crown restoration may require 1,000 to 2,500 grafts.</li>
                      <li>Complete front-to-back coverage may need 3,500 or more grafts.</li>
                    </ul>
                    <p>At Artistic Hair Transplant Centre, we will give you a complete, no-obligation quote on how many grafts you need and any other factors that may affect your transplant.</p>
                  </div>
                </details>
                <details className={"gcq2__item is-hidden [&[open]]:[box-shadow:rgba(22,20,51,0.07)_0px_16px_40px]"} data-cat="general" {...({ name: "gcq2" } as any)}>
                  <summary className="gcq2__q justify-between min-h-[64px] select-none">
                    <h3>What happens 20 years after a hair transplant?</h3>
                    <span className="gcq2__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gcq2__a flex-col max-w-[66em]">
                    <p>Typically, your transplanted hair should keep growing, as the follicles are more resistant to balding and should now function as normal hair follicles. However, transplanted hair can still become finer and grey with age, and natural hair around your head may continue to recede or thin.</p>
                  </div>
                </details>
                <p className="gcq2__note whitespace-nowrap [clip:rect(0px,0px,0px,0px)]" aria-live="polite">5 questions in Costs and Payment</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionChooseATimeThat() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299636512__gro_content_form_2026_t4wpxX">
      <div className={"\x62g-custom text-custom"} style={{ "--background": "255 255 255", "--text-color": "255 255 255" } as CSSProperties}>
        <div className="simple-form-section flex-col justify-center [min-height:0px]" id="contact">
          <div className="simple-form-grid gro-booking-layout max-w-[1160px] [@media_screen_and_(min-width:1024px)]:justify-between">
            <div className="simple-text-content gbk__copy flex-col">
              <span className="gbk__eyebrow self-start min-h-[36px] uppercase [letter-spacing:0.14em]">Your next step</span>
              <h2 className="gbk__h2 text-balance [letter-spacing:-0.025em]">Choose a time <span className="gbk__h2-soft">that suits you</span></h2>
              <div className="gbk__body">
                <p>Whatever stage you're at, the first step is a conversation. Add your details, then choose a free call or a consultation and pick a time that suits you.</p>
              </div>
              <ol className="gbk__steps flex-col">
                <li>
                  <span className="gbk__n justify-center" aria-hidden="true">01</span>
                  <div>
                    <h3>Your details</h3>
                    <p>Name, mobile and email, so we can confirm your booking.</p>
                  </div>
                </li>
                <li>
                  <span className="gbk__n justify-center" aria-hidden="true">02</span>
                  <div>
                    <h3>Your time</h3>
                    <p>Next, choose a free 15-minute call with a Hair Growth Advisor or a paid consultation, then pick a time.</p>
                  </div>
                </li>
              </ol>
              <p className="phc-redirect gbk__redirect">Looking for prescription telehealth? <a href="/pages/personal-assessment"><strong>Book here</strong></a></p>
              <div className="desktop-phone gro-booking-phone">
                <p>Prefer a phone call?</p>
                <a className="gro-phone-pill gro-phone-pill--light justify-center min-h-[52px] whitespace-nowrap [letter-spacing:0.04em]" href="tel:+254722691272">{"\n              "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                  CALL US INSTEAD
                </a>
              </div>
            </div>
            <div className="simple-form-container justify-center max-w-[560px] [min-width:0px]">
              <div className="hubspot-form-container gbk__card gbk__card--navy [box-shadow:rgba(5,4,15,0.45)_0px_40px_90px]" id="hubspot-form-container">
                <div className="gbk__cardhead justify-between">
                  <p className="gbk__cardtitle">See available times</p>
                  <span className="gbk__chip flex-none min-h-[30px] uppercase [letter-spacing:0.12em]">2 quick steps</span>
                </div>
                <div style={{ width: "100%", minHeight: "640px" }} data-gro-booking="inline" data-gro-ready="1">
                  <div className="gcf__links flex-wrap gap-[8px]"><a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">Get My Personal Assessment</a><a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="tel:+254722691272">Call the clinic</a><a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment">WhatsApp</a></div>
                </div>
                <div className="form-disclaimer" style={{ color: "#575370" }}>
                  <div>
                    <p>Individual results may vary. A consultation is required to determine suitability.</p>
                    <p>Results referenced from clinical studies are population-level findings and do not necessarily reflect outcomes other patients may experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mobile-phone gro-booking-phone [@media_screen_and_(max-width:768px)]:text-left">
            <p style={{ color: "#ffffff" }}>Prefer a phone call?</p>
            <a className="gro-phone-pill gro-phone-pill--light justify-center min-h-[52px] whitespace-nowrap [letter-spacing:0.04em]" href="tel:+254722691272">{"\n            "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                CALL US INSTEAD
              </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="shopify-section" id="shopify-section-sections--28561283580192__footer">
      <div className="footer">
        <div className={"\x63ontainer"}>
          <div className="footer__wrapper">
            <div className={"footer__block-list \x65mpty:\x68idden [justify-content:var(--footer-block-list-justify-content,start)]"}>
              <div className="footer__block footer__block--menu max-w-[250px] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">Our Clinics</p>
                <ul className="v-stack gap-3" role="list">
                  <li><a className="inline-block link-faded break-all" href="/pages/personal-assessment">Nairobi, Kenya</a></li>
                </ul>
              </div>
              <div className="footer__block footer__block--menu max-w-[250px] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">About Us</p>
                <ul className="v-stack gap-3" role="list">
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/our-medical-team">Our Medical Team</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/our-medical-team">Our Support Team</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/#about-us">Our Mission</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/#about-us">Info Guide</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">FAQ</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/blogs/news">Blog</a>
                  </li>
                </ul>
              </div>
              <div className="footer__block footer__block--menu max-w-[250px] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">Services</p>
                <ul className="v-stack gap-3" role="list">
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/">Hair Transplant</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Prescription Haircare</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/hair-transplant-costs">Pricing</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/hair-transplant-before-after">Results</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Beard Transplant</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Forehead Reduction</a>
                  </li>
                </ul>
              </div>
              <div className="footer__block footer__block--menu max-w-[250px] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">Contact &amp; Support</p>
                <ul className="v-stack gap-3" role="list">
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Get In Touch</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/hair-transplant-costs">Pricing Form</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Customer Support</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Marketing Enquiries</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Privacy Policy</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Terms &amp; Conditions</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Prescription Terms &amp; Conditions</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} data-rri-open="" data-rri-open-source="footer-support-link" href="/pages/hair-transplant-costs">Risks &amp; Recovery</a>
                  </li>
                </ul>
              </div>
              <div className="footer__block footer__block--gro-logo content-start justify-items-start text-left" style={{ "--footer-gro-logo-border-color": "#ffffff", "--footer-gro-logo-padding-desktop": "0px", "--footer-gro-logo-padding-mobile": "48px" } as CSSProperties}>
                <div className="footer__gro-logo-placement" data-alignment="left" data-mobile-alignment="center" data-top-border-desktop="false" data-top-border-mobile="true">
                  <a className="flex-none [max-width:100%]" aria-label="Artistic Hair Transplant Centre" href="/" id="ArtisticBrandLogo-sections--28561283580192__footer-gro-logo"><span style={{ fontWeight: 700, fontSize: "18px", letterSpacing: "0.04em", color: "#fff" }}>ARTISTIC<br /><small style={{ fontSize: "9px", letterSpacing: "0.12em" }}>HAIR TRANSPLANT CENTRE</small></span></a>
                </div>
                <div className="footer-risk">
                  <p className="footer-risk__eyebrow uppercase [letter-spacing:0.1em]">IMPORTANT INFORMATION</p>
                  <p className="footer-risk__heading">Risks &amp; Recovery Information</p>
                  <p className="footer-risk__body">Read important information about procedure risks, recovery, limitations, alternatives, and suitability.</p>
                  <a className="footer-risk__button" data-rri-open="" data-rri-open-source="footer-cta" href="/pages/hair-transplant-costs">View PDF</a>
                </div>
              </div>
            </div>
            <div className={"footer__aside \x65mpty:\x68idden"}>
              <div className="footer__aside-top justify-between">
                <ul className="social-media flex-wrap" role="list">
                  <li>
                    <a className="tap-area" aria-label="Artistic Clinic News" href="/blogs/news">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M10.183 21.85v-8.868H7.2V9.526h2.983V6.982a4.17 4.17 0 0 1 4.44-4.572 22.33 22.33 0 0 1 2.667.144v3.084h-1.83a1.44 1.44 0 0 0-1.713 1.68v2.208h3.423l-.447 3.456h-2.97v8.868h-3.57Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="Patient Images" href="/pages/hair-transplant-before-after">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2.4c-2.607 0-2.934.011-3.958.058-1.022.046-1.72.209-2.33.446a4.705 4.705 0 0 0-1.7 1.107 4.706 4.706 0 0 0-1.108 1.7c-.237.611-.4 1.31-.446 2.331C2.41 9.066 2.4 9.392 2.4 12c0 2.607.011 2.934.058 3.958.046 1.022.209 1.72.446 2.33a4.706 4.706 0 0 0 1.107 1.7c.534.535 1.07.863 1.7 1.108.611.237 1.309.4 2.33.446 1.025.047 1.352.058 3.959.058s2.934-.011 3.958-.058c1.022-.046 1.72-.209 2.33-.446a4.706 4.706 0 0 0 1.7-1.107 4.706 4.706 0 0 0 1.108-1.7c.237-.611.4-1.31.446-2.33.047-1.025.058-1.352.058-3.959s-.011-2.934-.058-3.958c-.047-1.022-.209-1.72-.446-2.33a4.706 4.706 0 0 0-1.107-1.7 4.705 4.705 0 0 0-1.7-1.108c-.611-.237-1.31-.4-2.331-.446C14.934 2.41 14.608 2.4 12 2.4Zm0 1.73c2.563 0 2.867.01 3.88.056.935.042 1.443.199 1.782.33.448.174.768.382 1.104.718.336.336.544.656.718 1.104.131.338.287.847.33 1.783.046 1.012.056 1.316.056 3.879 0 2.563-.01 2.867-.056 3.88-.043.935-.199 1.444-.33 1.782a2.974 2.974 0 0 1-.719 1.104 2.974 2.974 0 0 1-1.103.718c-.339.131-.847.288-1.783.33-1.012.046-1.316.056-3.88.056-2.563 0-2.866-.01-3.878-.056-.936-.042-1.445-.199-1.783-.33a2.974 2.974 0 0 1-1.104-.718 2.974 2.974 0 0 1-.718-1.104c-.131-.338-.288-.847-.33-1.783-.047-1.012-.056-1.316-.056-3.879 0-2.563.01-2.867.056-3.88.042-.935.199-1.443.33-1.782.174-.448.382-.768.718-1.104a2.974 2.974 0 0 1 1.104-.718c.338-.131.847-.288 1.783-.33C9.133 4.14 9.437 4.13 12 4.13Zm0 11.07a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm0-8.13a4.93 4.93 0 1 0 0 9.86 4.93 4.93 0 0 0 0-9.86Zm6.276-.194a1.152 1.152 0 1 1-2.304 0 1.152 1.152 0 0 1 2.304 0Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="Patient Videos" href="/pages/hair-transplant-before-after#patient-videos">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M20.44 5.243c.929.244 1.66.963 1.909 1.876.451 1.654.451 5.106.451 5.106s0 3.452-.451 5.106a2.681 2.681 0 0 1-1.91 1.876c-1.684.443-8.439.443-8.439.443s-6.754 0-8.439-.443a2.682 2.682 0 0 1-1.91-1.876c-.45-1.654-.45-5.106-.45-5.106s0-3.452.45-5.106a2.681 2.681 0 0 1 1.91-1.876c1.685-.443 8.44-.443 8.44-.443s6.754 0 8.438.443Zm-5.004 6.982L9.792 15.36V9.091l5.646 3.134Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="About Artistic Clinic" href="/#about-us">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path d="M20.027 10.168a5.125 5.125 0 0 1-4.76-2.294v7.893a5.833 5.833 0 1 1-5.834-5.834c.122 0 .241.011.361.019v2.874c-.12-.014-.237-.036-.36-.036a2.977 2.977 0 0 0 0 5.954c1.644 0 3.096-1.295 3.096-2.94L12.56 2.4h2.75a5.122 5.122 0 0 0 4.72 4.573v3.195" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="Meet the Artistic Clinic Team" href="/pages/our-medical-team">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M7.349 5.478a1.875 1.875 0 1 0-3.749 0 1.875 1.875 0 1 0 3.749 0ZM7.092 19.2H3.857V8.78h3.235V19.2ZM12.22 8.78H9.121V19.2h3.228v-5.154c0-1.36.257-2.676 1.94-2.676 1.658 0 1.68 1.554 1.68 2.763V19.2H19.2v-5.715c0-2.806-.605-4.963-3.877-4.963-1.573 0-2.629.863-3.06 1.683h-.044V8.78Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="footer__aside-bottom justify-between">
                <ul className={"\x68-stack wrap gap-2 flex-wrap"}>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" fill="none" aria-labelledby="pi-american_express">
                      <title id="pi-american_express">American Express</title>
                      <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".07" fill="none" />
                      <path style={{ fill: "color(display-p3 0.0000 0.4431 0.8078)", fillOpacity: "1" } as CSSProperties} d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.4 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.6 0 35 0Z" fill="#0071CE" />
                      <path style={{ stroke: "black", strokeOpacity: "0.07" } as CSSProperties} d="M3 0.5H35C36.3348 0.5 37.5 1.58692 37.5 3V21C37.5 22.4239 36.4239 23.5 35 23.5H3C1.66524 23.5 0.5 22.4131 0.5 21V3C0.5 1.57614 1.57614 0.5 3 0.5Z" stroke="black" strokeOpacity="0.07" />
                      <path style={{ fill: "white", fillOpacity: "1" } as CSSProperties} d="M25.8662 6.33203V3H31L31.8662 5.5332L32.7334 3H37V14.2002H36.7998L34.8672 16.2656L36.7998 18.3594H37V21.2666H33.5996L31.9336 19.3994L30.2002 21.2666H19.4668V12.666H16L20.2666 3H24.4004L25.8662 6.33203ZM20.5996 20.2656H27V18.5322H22.666V17.3994H26.8662V15.666H22.666V14.5322H27V12.7988H20.5996V20.2656ZM30.5332 16.5322L27 20.2656H29.5996L31.8662 17.8662L34.0664 20.2656H36.7324L33.1992 16.4658L36.7324 12.7988H34.1328L31.8662 15.1992L29.7324 12.7988H27L30.5332 16.5322ZM17.666 11.7324H19.9326L20.5332 10.1992H23.999L24.666 11.7324H26.999L23.666 4.19922H20.999L17.666 11.7324ZM33.5996 4.19922L31.9326 8.86621L30.1992 4.19922H27V11.666H29.0664V6.39941L31 11.666H32.7998L34.7324 6.39941V11.666H36.7324V4.13281L33.5996 4.19922ZM23.2656 8.46582H21.2656L22.2656 5.99902L23.2656 8.46582Z" fill="white" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" x="0" y="0" width="38" height="24" viewBox="0 0 165.521 105.965" xmlSpace="preserve" aria-labelledby="pi-apple_pay" {...({ version: "1.1" } as any)}>
                      <title id="pi-apple_pay">Apple Pay</title>
                      <path fill="#000" d="M150.698 0H14.823c-.566 0-1.133 0-1.698.003-.477.004-.953.009-1.43.022-1.039.028-2.087.09-3.113.274a10.51 10.51 0 0 0-2.958.975 9.932 9.932 0 0 0-4.35 4.35 10.463 10.463 0 0 0-.975 2.96C.113 9.611.052 10.658.024 11.696a70.22 70.22 0 0 0-.022 1.43C0 13.69 0 14.256 0 14.823v76.318c0 .567 0 1.132.002 1.699.003.476.009.953.022 1.43.028 1.036.09 2.084.275 3.11a10.46 10.46 0 0 0 .974 2.96 9.897 9.897 0 0 0 1.83 2.52 9.874 9.874 0 0 0 2.52 1.83c.947.483 1.917.79 2.96.977 1.025.183 2.073.245 3.112.273.477.011.953.017 1.43.02.565.004 1.132.004 1.698.004h135.875c.565 0 1.132 0 1.697-.004.476-.002.952-.009 1.431-.02 1.037-.028 2.085-.09 3.113-.273a10.478 10.478 0 0 0 2.958-.977 9.955 9.955 0 0 0 4.35-4.35c.483-.947.789-1.917.974-2.96.186-1.026.246-2.074.274-3.11.013-.477.02-.954.022-1.43.004-.567.004-1.132.004-1.699V14.824c0-.567 0-1.133-.004-1.699a63.067 63.067 0 0 0-.022-1.429c-.028-1.038-.088-2.085-.274-3.112a10.4 10.4 0 0 0-.974-2.96 9.94 9.94 0 0 0-4.35-4.35A10.52 10.52 0 0 0 156.939.3c-1.028-.185-2.076-.246-3.113-.274a71.417 71.417 0 0 0-1.431-.022C151.83 0 151.263 0 150.698 0z" />
                      <path fill="#FFF" d="M150.698 3.532l1.672.003c.452.003.905.008 1.36.02.793.022 1.719.065 2.583.22.75.135 1.38.34 1.984.648a6.392 6.392 0 0 1 2.804 2.807c.306.6.51 1.226.645 1.983.154.854.197 1.783.218 2.58.013.45.019.9.02 1.36.005.557.005 1.113.005 1.671v76.318c0 .558 0 1.114-.004 1.682-.002.45-.008.9-.02 1.35-.022.796-.065 1.725-.221 2.589a6.855 6.855 0 0 1-.645 1.975 6.397 6.397 0 0 1-2.808 2.807c-.6.306-1.228.511-1.971.645-.881.157-1.847.2-2.574.22-.457.01-.912.017-1.379.019-.555.004-1.113.004-1.669.004H14.801c-.55 0-1.1 0-1.66-.004a74.993 74.993 0 0 1-1.35-.018c-.744-.02-1.71-.064-2.584-.22a6.938 6.938 0 0 1-1.986-.65 6.337 6.337 0 0 1-1.622-1.18 6.355 6.355 0 0 1-1.178-1.623 6.935 6.935 0 0 1-.646-1.985c-.156-.863-.2-1.788-.22-2.578a66.088 66.088 0 0 1-.02-1.355l-.003-1.327V14.474l.002-1.325a66.7 66.7 0 0 1 .02-1.357c.022-.792.065-1.717.222-2.587a6.924 6.924 0 0 1 .646-1.981c.304-.598.7-1.144 1.18-1.623a6.386 6.386 0 0 1 1.624-1.18 6.96 6.96 0 0 1 1.98-.646c.865-.155 1.792-.198 2.586-.22.452-.012.905-.017 1.354-.02l1.677-.003h135.875" />
                      <g>
                        <g>
                          <path fill="#000" d="M43.508 35.77c1.404-1.755 2.356-4.112 2.105-6.52-2.054.102-4.56 1.355-6.012 3.112-1.303 1.504-2.456 3.959-2.156 6.266 2.306.2 4.61-1.152 6.063-2.858" />
                          <path fill="#000" d="M45.587 39.079c-3.35-.2-6.196 1.9-7.795 1.9-1.6 0-4.049-1.8-6.698-1.751-3.447.05-6.645 2-8.395 5.1-3.598 6.2-.95 15.4 2.55 20.45 1.699 2.5 3.747 5.25 6.445 5.151 2.55-.1 3.549-1.65 6.647-1.65 3.097 0 3.997 1.65 6.696 1.6 2.798-.05 4.548-2.5 6.247-5 1.95-2.85 2.747-5.6 2.797-5.75-.05-.05-5.396-2.101-5.446-8.251-.05-5.15 4.198-7.6 4.398-7.751-2.399-3.548-6.147-3.948-7.447-4.048" />
                        </g>
                        <g>
                          <path fill="#000" d="M78.973 32.11c7.278 0 12.347 5.017 12.347 12.321 0 7.33-5.173 12.373-12.529 12.373h-8.058V69.62h-5.822V32.11h14.062zm-8.24 19.807h6.68c5.07 0 7.954-2.729 7.954-7.46 0-4.73-2.885-7.434-7.928-7.434h-6.706v14.894z" />
                          <path fill="#000" d="M92.764 61.847c0-4.809 3.665-7.564 10.423-7.98l7.252-.442v-2.08c0-3.04-2.001-4.704-5.562-4.704-2.938 0-5.07 1.507-5.51 3.82h-5.252c.157-4.86 4.731-8.395 10.918-8.395 6.654 0 10.995 3.483 10.995 8.89v18.663h-5.38v-4.497h-.13c-1.534 2.937-4.914 4.782-8.579 4.782-5.406 0-9.175-3.222-9.175-8.057zm17.675-2.417v-2.106l-6.472.416c-3.64.234-5.536 1.585-5.536 3.95 0 2.288 1.975 3.77 5.068 3.77 3.95 0 6.94-2.522 6.94-6.03z" />
                          <path fill="#000" d="M120.975 79.652v-4.496c.364.051 1.247.103 1.715.103 2.573 0 4.029-1.09 4.913-3.899l.52-1.663-9.852-27.293h6.082l6.863 22.146h.13l6.862-22.146h5.927l-10.216 28.67c-2.34 6.577-5.017 8.735-10.683 8.735-.442 0-1.872-.052-2.261-.157z" />
                        </g>
                      </g>
                    </svg>
                  </li>
                  <li className="contents">
                    <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" width="38" height="24" aria-labelledby="pi-diners_club">
                      <title id="pi-diners_club">Diners Club</title>
                      <path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" />
                      <path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" />
                      <path d="M12 12v3.7c0 .3-.2.3-.5.2-1.9-.8-3-3.3-2.3-5.4.4-1.1 1.2-2 2.3-2.4.4-.2.5-.1.5.2V12zm2 0V8.3c0-.3 0-.3.3-.2 2.1.8 3.2 3.3 2.4 5.4-.4 1.1-1.2 2-2.3 2.4-.4.2-.4.1-.4-.2V12zm7.2-7H13c3.8 0 6.8 3.1 6.8 7s-3 7-6.8 7h8.2c3.8 0 6.8-3.1 6.8-7s-3-7-6.8-7z" fill="#3086C8" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-labelledby="pi-discover" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title id="pi-discover">Discover</title>
                      <path fill="#000" opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" />
                      <path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32z" fill="#fff" />
                      <path d="M3.57 7.16H2v5.5h1.57c.83 0 1.43-.2 1.96-.63.63-.52 1-1.3 1-2.11-.01-1.63-1.22-2.76-2.96-2.76zm1.26 4.14c-.34.3-.77.44-1.47.44h-.29V8.1h.29c.69 0 1.11.12 1.47.44.37.33.59.84.59 1.37 0 .53-.22 1.06-.59 1.39zm2.19-4.14h1.07v5.5H7.02v-5.5zm3.69 2.11c-.64-.24-.83-.4-.83-.69 0-.35.34-.61.8-.61.32 0 .59.13.86.45l.56-.73c-.46-.4-1.01-.61-1.62-.61-.97 0-1.72.68-1.72 1.58 0 .76.35 1.15 1.35 1.51.42.15.63.25.74.31.21.14.32.34.32.57 0 .45-.35.78-.83.78-.51 0-.92-.26-1.17-.73l-.69.67c.49.73 1.09 1.05 1.9 1.05 1.11 0 1.9-.74 1.9-1.81.02-.89-.35-1.29-1.57-1.74zm1.92.65c0 1.62 1.27 2.87 2.9 2.87.46 0 .86-.09 1.34-.32v-1.26c-.43.43-.81.6-1.29.6-1.08 0-1.85-.78-1.85-1.9 0-1.06.79-1.89 1.8-1.89.51 0 .9.18 1.34.62V7.38c-.47-.24-.86-.34-1.32-.34-1.61 0-2.92 1.28-2.92 2.88zm12.76.94l-1.47-3.7h-1.17l2.33 5.64h.58l2.37-5.64h-1.16l-1.48 3.7zm3.13 1.8h3.04v-.93h-1.97v-1.48h1.9v-.93h-1.9V8.1h1.97v-.94h-3.04v5.5zm7.29-3.87c0-1.03-.71-1.62-1.95-1.62h-1.59v5.5h1.07v-2.21h.14l1.48 2.21h1.32l-1.73-2.32c.81-.17 1.26-.72 1.26-1.56zm-2.16.91h-.31V8.03h.33c.67 0 1.03.28 1.03.82 0 .55-.36.85-1.05.85z" fill="#231F20" />
                      <path d="M20.16 12.86a2.931 2.931 0 100-5.862 2.931 2.931 0 000 5.862z" fill="url(#pi-paint0_linear)" />
                      <path opacity=".65" d="M20.16 12.86a2.931 2.931 0 100-5.862 2.931 2.931 0 000 5.862z" fill="url(#pi-paint1_linear)" />
                      <path d="M36.57 7.506c0-.1-.07-.15-.18-.15h-.16v.48h.12v-.19l.14.19h.14l-.16-.2c.06-.01.1-.06.1-.13zm-.2.07h-.02v-.13h.02c.06 0 .09.02.09.06 0 .05-.03.07-.09.07z" fill="#231F20" />
                      <path d="M36.41 7.176c-.23 0-.42.19-.42.42 0 .23.19.42.42.42.23 0 .42-.19.42-.42 0-.23-.19-.42-.42-.42zm0 .77c-.18 0-.34-.15-.34-.35 0-.19.15-.35.34-.35.18 0 .33.16.33.35 0 .19-.15.35-.33.35z" fill="#231F20" />
                      <path d="M37 12.984S27.09 19.873 8.976 23h26.023a2 2 0 002-1.984l.024-3.02L37 12.985z" fill="#F48120" />
                      <defs>
                        <linearGradient id="pi-paint0_linear" x1="21.657" y1="12.275" x2="19.632" y2="9.104" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#F89F20" />
                          <stop offset=".25" stopColor="#F79A20" />
                          <stop offset=".533" stopColor="#F68D20" />
                          <stop offset=".62" stopColor="#F58720" />
                          <stop offset=".723" stopColor="#F48120" />
                          <stop offset="1" stopColor="#F37521" />
                        </linearGradient>
                        <linearGradient id="pi-paint1_linear" x1="21.338" y1="12.232" x2="18.378" y2="6.446" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#F58720" />
                          <stop offset=".359" stopColor="#E16F27" />
                          <stop offset=".703" stopColor="#D4602C" />
                          <stop offset=".982" stopColor="#D05B2E" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </li>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-google_pay">
                      <title id="pi-google_pay">Google Pay</title>
                      <path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000" opacity=".07" />
                      <path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" fill="#FFF" />
                      <path d="M18.093 11.976v3.2h-1.018v-7.9h2.691a2.447 2.447 0 0 1 1.747.692 2.28 2.28 0 0 1 .11 3.224l-.11.116c-.47.447-1.098.69-1.747.674l-1.673-.006zm0-3.732v2.788h1.698c.377.012.741-.135 1.005-.404a1.391 1.391 0 0 0-1.005-2.354l-1.698-.03zm6.484 1.348c.65-.03 1.286.188 1.778.613.445.43.682 1.03.65 1.649v3.334h-.969v-.766h-.049a1.93 1.93 0 0 1-1.673.931 2.17 2.17 0 0 1-1.496-.533 1.667 1.667 0 0 1-.613-1.324 1.606 1.606 0 0 1 .613-1.336 2.746 2.746 0 0 1 1.698-.515c.517-.02 1.03.093 1.49.331v-.208a1.134 1.134 0 0 0-.417-.901 1.416 1.416 0 0 0-.98-.368 1.545 1.545 0 0 0-1.319.717l-.895-.564a2.488 2.488 0 0 1 2.182-1.06zM23.29 13.52a.79.79 0 0 0 .337.662c.223.176.5.269.785.263.429-.001.84-.17 1.146-.472.305-.286.478-.685.478-1.103a2.047 2.047 0 0 0-1.324-.374 1.716 1.716 0 0 0-1.03.294.883.883 0 0 0-.392.73zm9.286-3.75l-3.39 7.79h-1.048l1.281-2.728-2.224-5.062h1.103l1.612 3.885 1.569-3.885h1.097z" fill="#5F6368" />
                      <path d="M13.986 11.284c0-.308-.024-.616-.073-.92h-4.29v1.747h2.451a2.096 2.096 0 0 1-.9 1.373v1.134h1.464a4.433 4.433 0 0 0 1.348-3.334z" fill="#4285F4" />
                      <path d="M9.629 15.721a4.352 4.352 0 0 0 3.01-1.097l-1.466-1.14a2.752 2.752 0 0 1-4.094-1.44H5.577v1.17a4.53 4.53 0 0 0 4.052 2.507z" fill="#34A853" />
                      <path d="M7.079 12.05a2.709 2.709 0 0 1 0-1.735v-1.17H5.577a4.505 4.505 0 0 0 0 4.075l1.502-1.17z" fill="#FBBC04" />
                      <path d="M9.629 8.44a2.452 2.452 0 0 1 1.74.68l1.3-1.293a4.37 4.37 0 0 0-3.065-1.183 4.53 4.53 0 0 0-4.027 2.5l1.502 1.171a2.715 2.715 0 0 1 2.55-1.875z" fill="#EA4335" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg width="38" height="24" role="img" aria-labelledby="pi-jcb" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg">
                      <title id="pi-jcb">JCB</title>
                      <g fill="none" fillRule="evenodd">
                        <g fillRule="nonzero">
                          <path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000" opacity=".07" />
                          <path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" fill="#FFF" />
                        </g>
                        <path d="M11.5 5H15v11.5a2.5 2.5 0 0 1-2.5 2.5H9V7.5A2.5 2.5 0 0 1 11.5 5z" fill="#006EBC" />
                        <path d="M18.5 5H22v11.5a2.5 2.5 0 0 1-2.5 2.5H16V7.5A2.5 2.5 0 0 1 18.5 5z" fill="#F00036" />
                        <path d="M25.5 5H29v11.5a2.5 2.5 0 0 1-2.5 2.5H23V7.5A2.5 2.5 0 0 1 25.5 5z" fill="#2AB419" />
                        <path d="M10.755 14.5c-1.06 0-2.122-.304-2.656-.987l.78-.676c.068 1.133 3.545 1.24 3.545-.19V9.5h1.802v3.147c0 .728-.574 1.322-1.573 1.632-.466.144-1.365.221-1.898.221zm8.116 0c-.674 0-1.388-.107-1.965-.366-.948-.425-1.312-1.206-1.3-2.199.012-1.014.436-1.782 1.468-2.165 1.319-.49 3.343-.261 3.926.27v.972c-.572-.521-1.958-.898-2.919-.46-.494.226-.737.917-.744 1.448-.006.56.245 1.252.744 1.497.953.467 2.39.04 2.919-.441v1.01c-.358.255-1.253.434-2.129.434zm8.679-2.587c.37-.235.582-.567.582-1.005 0-.438-.116-.687-.348-.939-.206-.207-.58-.469-1.238-.469H23v5h3.546c.696 0 1.097-.23 1.315-.415.283-.25.426-.53.426-.96 0-.431-.155-.908-.737-1.212zm-1.906-.281h-1.428v-1.444h1.495c.956 0 .944 1.444-.067 1.444zm.288 2.157h-1.716v-1.513h1.716c.986 0 1.083 1.513 0 1.513z" fill="#FFF" fillRule="nonzero" />
                      </g>
                    </svg>
                  </li>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" fill="none" aria-labelledby="pi-master">
                      <title id="pi-master">Mastercard</title>
                      <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".07" fill="none" />
                      <path style={{ fill: "color(display-p3 0.1098 0.1098 0.1098)", fillOpacity: "1" } as CSSProperties} d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.4 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.6 0 35 0Z" fill="#1C1C1C" />
                      <path style={{ fill: "color(display-p3 0.1373 0.1373 0.1373)", fillOpacity: "1" } as CSSProperties} d="M35 1C36.1 1 37 1.9 37 3V21C37 22.1 36.1 23 35 23H3C1.9 23 1 22.1 1 21V3C1 1.9 1.9 1 3 1H35Z" fill="#232323" />
                      <path style={{ fill: "color(display-p3 0.9216 0.0000 0.1059)", fillOpacity: "1" } as CSSProperties} d="M14.6364 19.2727C18.8538 19.2727 22.2727 15.8538 22.2727 11.6364C22.2727 7.41892 18.8538 4 14.6364 4C10.4189 4 7 7.41892 7 11.6364C7 15.8538 10.4189 19.2727 14.6364 19.2727Z" fill="#EB001B" />
                      <path style={{ fill: "color(display-p3 0.9686 0.6196 0.1059)", fillOpacity: "1" } as CSSProperties} d="M23.3637 19.2727C27.5811 19.2727 31 15.8538 31 11.6364C31 7.41892 27.5811 4 23.3637 4C19.1462 4 15.7273 7.41892 15.7273 11.6364C15.7273 15.8538 19.1462 19.2727 23.3637 19.2727Z" fill="#F79E1B" />
                      <path style={{ fill: "color(display-p3 1.0000 0.3725 0.0000)", fillOpacity: "1" } as CSSProperties} d="M22.2727 11.6362C22.2727 9.01797 20.9637 6.72706 19 5.41797C17.0364 6.83615 15.7273 9.12706 15.7273 11.6362C15.7273 14.1452 17.0364 16.5452 19 17.8543C20.9637 16.5452 22.2727 14.2543 22.2727 11.6362Z" fill="#FF5F00" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" width="38" height="24" role="img" aria-labelledby="pi-paypal">
                      <title id="pi-paypal">PayPal</title>
                      <path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" />
                      <path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" />
                      <path fill="#003087" d="M23.9 8.3c.2-1 0-1.7-.6-2.3-.6-.7-1.7-1-3.1-1h-4.1c-.3 0-.5.2-.6.5L14 15.6c0 .2.1.4.3.4H17l.4-3.4 1.8-2.2 4.7-2.1z" />
                      <path fill="#3086C8" d="M23.9 8.3l-.2.2c-.5 2.8-2.2 3.8-4.6 3.8H18c-.3 0-.5.2-.6.5l-.6 3.9-.2 1c0 .2.1.4.3.4H19c.3 0 .5-.2.5-.4v-.1l.4-2.4v-.1c0-.2.3-.4.5-.4h.3c2.1 0 3.7-.8 4.1-3.2.2-1 .1-1.8-.4-2.4-.1-.5-.3-.7-.5-.8z" />
                      <path fill="#012169" d="M23.3 8.1c-.1-.1-.2-.1-.3-.1-.1 0-.2 0-.3-.1-.3-.1-.7-.1-1.1-.1h-3c-.1 0-.2 0-.2.1-.2.1-.3.2-.3.4l-.7 4.4v.1c0-.3.3-.5.6-.5h1.3c2.5 0 4.1-1 4.6-3.8v-.2c-.1-.1-.3-.2-.5-.2h-.1z" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-shopify_pay">
                      <title id="pi-shopify_pay">Shop Pay</title>
                      <path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000" />
                      <path d="M35.889 0C37.05 0 38 .982 38 2.182v19.636c0 1.2-.95 2.182-2.111 2.182H2.11C.95 24 0 23.018 0 21.818V2.182C0 .982.95 0 2.111 0H35.89z" fill="#5A31F4" />
                      <path d="M9.35 11.368c-1.017-.223-1.47-.31-1.47-.705 0-.372.306-.558.92-.558.54 0 .934.238 1.225.704a.079.079 0 00.104.03l1.146-.584a.082.082 0 00.032-.114c-.475-.831-1.353-1.286-2.51-1.286-1.52 0-2.464.755-2.464 1.956 0 1.275 1.15 1.597 2.17 1.82 1.02.222 1.474.31 1.474.705 0 .396-.332.582-.993.582-.612 0-1.065-.282-1.34-.83a.08.08 0 00-.107-.035l-1.143.57a.083.083 0 00-.036.111c.454.92 1.384 1.437 2.627 1.437 1.583 0 2.539-.742 2.539-1.98s-1.155-1.598-2.173-1.82v-.003zM15.49 8.855c-.65 0-1.224.232-1.636.646a.04.04 0 01-.069-.03v-2.64a.08.08 0 00-.08-.081H12.27a.08.08 0 00-.08.082v8.194a.08.08 0 00.08.082h1.433a.08.08 0 00.081-.082v-3.594c0-.695.528-1.227 1.239-1.227.71 0 1.226.521 1.226 1.227v3.594a.08.08 0 00.081.082h1.433a.08.08 0 00.081-.082v-3.594c0-1.51-.981-2.577-2.355-2.577zM20.753 8.62c-.778 0-1.507.24-2.03.588a.082.082 0 00-.027.109l.632 1.088a.08.08 0 00.11.03 2.5 2.5 0 011.318-.366c1.25 0 2.17.891 2.17 2.068 0 1.003-.736 1.745-1.669 1.745-.76 0-1.288-.446-1.288-1.077 0-.361.152-.657.548-.866a.08.08 0 00.032-.113l-.596-1.018a.08.08 0 00-.098-.035c-.799.299-1.359 1.018-1.359 1.984 0 1.46 1.152 2.55 2.76 2.55 1.877 0 3.227-1.313 3.227-3.195 0-2.018-1.57-3.492-3.73-3.492zM28.675 8.843c-.724 0-1.373.27-1.845.746-.026.027-.069.007-.069-.029v-.572a.08.08 0 00-.08-.082h-1.397a.08.08 0 00-.08.082v8.182a.08.08 0 00.08.081h1.433a.08.08 0 00.081-.081v-2.683c0-.036.043-.054.069-.03a2.6 2.6 0 001.808.7c1.682 0 2.993-1.373 2.993-3.157s-1.313-3.157-2.993-3.157zm-.271 4.929c-.956 0-1.681-.768-1.681-1.783s.723-1.783 1.681-1.783c.958 0 1.68.755 1.68 1.783 0 1.027-.713 1.783-1.681 1.783h.001z" fill="#fff" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg viewBox="-36 25 38 24" xmlns="http://www.w3.org/2000/svg" width="38" height="24" role="img" aria-labelledby="pi-unionpay">
                      <title id="pi-unionpay">Union Pay</title>
                      <path fill="#005B9A" d="M-36 46.8v.7-.7zM-18.3 25v24h-7.2c-1.3 0-2.1-1-1.8-2.3l4.4-19.4c.3-1.3 1.9-2.3 3.2-2.3h1.4zm12.6 0c-1.3 0-2.9 1-3.2 2.3l-4.5 19.4c-.3 1.3.5 2.3 1.8 2.3h-4.9V25h10.8z" />
                      <path fill="#E9292D" d="M-19.7 25c-1.3 0-2.9 1.1-3.2 2.3l-4.4 19.4c-.3 1.3.5 2.3 1.8 2.3h-8.9c-.8 0-1.5-.6-1.5-1.4v-21c0-.8.7-1.6 1.5-1.6h14.7z" />
                      <path fill="#0E73B9" d="M-5.7 25c-1.3 0-2.9 1.1-3.2 2.3l-4.4 19.4c-.3 1.3.5 2.3 1.8 2.3H-26h.5c-1.3 0-2.1-1-1.8-2.3l4.4-19.4c.3-1.3 1.9-2.3 3.2-2.3h14z" />
                      <path fill="#059DA4" d="M2 26.6v21c0 .8-.6 1.4-1.5 1.4h-12.1c-1.3 0-2.1-1.1-1.8-2.3l4.5-19.4C-8.6 26-7 25-5.7 25H.5c.9 0 1.5.7 1.5 1.6z" />
                      <path fill="#fff" d="M-21.122 38.645h.14c.14 0 .28-.07.28-.14l.42-.63h1.19l-.21.35h1.4l-.21.63h-1.68c-.21.28-.42.42-.7.42h-.84l.21-.63m-.21.91h3.01l-.21.7h-1.19l-.21.7h1.19l-.21.7h-1.19l-.28 1.05c-.07.14 0 .28.28.21h.98l-.21.7h-1.89c-.35 0-.49-.21-.35-.63l.35-1.33h-.77l.21-.7h.77l.21-.7h-.7l.21-.7zm4.83-1.75v.42s.56-.42 1.12-.42h1.96l-.77 2.66c-.07.28-.35.49-.77.49h-2.24l-.49 1.89c0 .07 0 .14.14.14h.42l-.14.56h-1.12c-.42 0-.56-.14-.49-.35l1.47-5.39h.91zm1.68.77h-1.75l-.21.7s.28-.21.77-.21h1.05l.14-.49zm-.63 1.68c.14 0 .21 0 .21-.14l.14-.35h-1.75l-.14.56 1.54-.07zm-1.19.84h.98v.42h.28c.14 0 .21-.07.21-.14l.07-.28h.84l-.14.49c-.07.35-.35.49-.77.56h-.56v.77c0 .14.07.21.35.21h.49l-.14.56h-1.19c-.35 0-.49-.14-.49-.49l.07-2.1zm4.2-2.45l.21-.84h1.19l-.07.28s.56-.28 1.05-.28h1.47l-.21.84h-.21l-1.12 3.85h.21l-.21.77h-.21l-.07.35h-1.19l.07-.35h-2.17l.21-.77h.21l1.12-3.85h-.28m1.26 0l-.28 1.05s.49-.21.91-.28c.07-.35.21-.77.21-.77h-.84zm-.49 1.54l-.28 1.12s.56-.28.98-.28c.14-.42.21-.77.21-.77l-.91-.07zm.21 2.31l.21-.77h-.84l-.21.77h.84zm2.87-4.69h1.12l.07.42c0 .07.07.14.21.14h.21l-.21.7h-.77c-.28 0-.49-.07-.49-.35l-.14-.91zm-.35 1.47h3.57l-.21.77h-1.19l-.21.7h1.12l-.21.77h-1.26l-.28.42h.63l.14.84c0 .07.07.14.21.14h.21l-.21.7h-.7c-.35 0-.56-.07-.56-.35l-.14-.77-.56.84c-.14.21-.35.35-.63.35h-1.05l.21-.7h.35c.14 0 .21-.07.35-.21l.84-1.26h-1.05l.21-.77h1.19l.21-.7h-1.19l.21-.77zm-19.74-5.04c-.14.7-.42 1.19-.91 1.54-.49.35-1.12.56-1.89.56-.7 0-1.26-.21-1.54-.56-.21-.28-.35-.56-.35-.98 0-.14 0-.35.07-.56l.84-3.92h1.19l-.77 3.92v.28c0 .21.07.35.14.49.14.21.35.28.7.28s.7-.07.91-.28c.21-.21.42-.42.49-.77l.77-3.92h1.19l-.84 3.92m1.12-1.54h.84l-.07.49.14-.14c.28-.28.63-.42 1.05-.42.35 0 .63.14.77.35.14.21.21.49.14.91l-.49 2.38h-.91l.42-2.17c.07-.28.07-.49 0-.56-.07-.14-.21-.14-.35-.14-.21 0-.42.07-.56.21-.14.14-.28.35-.28.63l-.42 2.03h-.91l.63-3.57m9.8 0h.84l-.07.49.14-.14c.28-.28.63-.42 1.05-.42.35 0 .63.14.77.35s.21.49.14.91l-.49 2.38h-.91l.42-2.24c.07-.21 0-.42-.07-.49-.07-.14-.21-.14-.35-.14-.21 0-.42.07-.56.21-.14.14-.28.35-.28.63l-.42 2.03h-.91l.7-3.57m-5.81 0h.98l-.77 3.5h-.98l.77-3.5m.35-1.33h.98l-.21.84h-.98l.21-.84zm1.4 4.55c-.21-.21-.35-.56-.35-.98v-.21c0-.07 0-.21.07-.28.14-.56.35-1.05.7-1.33.35-.35.84-.49 1.33-.49.42 0 .77.14 1.05.35.21.21.35.56.35.98v.21c0 .07 0 .21-.07.28-.14.56-.35.98-.7 1.33-.35.35-.84.49-1.33.49-.35 0-.7-.14-1.05-.35m1.89-.7c.14-.21.28-.49.35-.84v-.35c0-.21-.07-.35-.14-.49a.635.635 0 0 0-.49-.21c-.28 0-.49.07-.63.28-.14.21-.28.49-.35.84v.28c0 .21.07.35.14.49.14.14.28.21.49.21.28.07.42 0 .63-.21m6.51-4.69h2.52c.49 0 .84.14 1.12.35.28.21.35.56.35.91v.28c0 .07 0 .21-.07.28-.07.49-.35.98-.7 1.26-.42.35-.84.49-1.4.49h-1.4l-.42 2.03h-1.19l1.19-5.6m.56 2.59h1.12c.28 0 .49-.07.7-.21.14-.14.28-.35.35-.63v-.28c0-.21-.07-.35-.21-.42-.14-.07-.35-.14-.7-.14h-.91l-.35 1.68zm8.68 3.71c-.35.77-.7 1.26-.91 1.47-.21.21-.63.7-1.61.7l.07-.63c.84-.28 1.26-1.4 1.54-1.96l-.28-3.78h1.19l.07 2.38.91-2.31h1.05l-2.03 4.13m-2.94-3.85l-.42.28c-.42-.35-.84-.56-1.54-.21-.98.49-1.89 4.13.91 2.94l.14.21h1.12l.7-3.29-.91.07m-.56 1.82c-.21.56-.56.84-.91.77-.28-.14-.35-.63-.21-1.19.21-.56.56-.84.91-.77.28.14.35.63.21 1.19" />
                    </svg>
                  </li>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" fill="none" aria-labelledby="pi-visa">
                      <title id="pi-visa">Visa</title>
                      <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".07" fill="none" />
                      <path style={{ fill: "color(display-p3 0.0784 0.1843 0.7412)", fillOpacity: "1" } as CSSProperties} d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.4 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.6 0 35 0Z" fill="#142FBD" />
                      <path style={{ fill: "color(display-p3 0.0824 0.1961 0.7961)", fillOpacity: "1" } as CSSProperties} d="M35 1C36.1 1 37 1.9 37 3V21C37 22.1 36.1 23 35 23H3C1.9 23 1 22.1 1 21V3C1 1.9 1.9 1 3 1H35Z" fill="#1532CB" />
                      <path style={{ fill: "white", fillOpacity: "1" } as CSSProperties} d="M29.5944 10.2167H29.2778C28.8556 11.2722 28.5389 11.8 28.2222 13.3833H30.2278C29.9111 11.8 29.9111 11.0611 29.5944 10.2167V10.2167ZM32.6556 16.4444H30.8611C30.7556 16.4444 30.7556 16.4444 30.65 16.3389L30.4389 15.3889L30.3333 15.1778H27.8C27.6944 15.1778 27.5889 15.1778 27.5889 15.3889L27.2722 16.3389C27.2722 16.4444 27.1667 16.4444 27.1667 16.4444H24.95L25.1611 15.9167L28.2222 8.73889C28.2222 8.21111 28.5389 8 29.0667 8H30.65C30.7556 8 30.8611 8 30.8611 8.21111L32.3389 15.0722C32.4444 15.4944 32.55 15.8111 32.55 16.2333C32.6556 16.3389 32.6556 16.3389 32.6556 16.4444V16.4444ZM18.5111 16.1278L18.9333 14.2278C19.0389 14.2278 19.1444 14.3333 19.1444 14.3333C19.8833 14.65 20.6222 14.8611 21.3611 14.7556C21.5722 14.7556 21.8889 14.65 22.1 14.5444C22.6278 14.3333 22.6278 13.8056 22.2056 13.3833C21.9944 13.1722 21.6778 13.0667 21.3611 12.8556C20.9389 12.6444 20.5167 12.4333 20.2 12.1167C18.9333 11.0611 19.3556 9.58333 20.0944 8.84444C20.7278 8.42222 21.0444 8 21.8889 8C23.1556 8 24.5278 8 25.1611 8.21111H25.2667C25.1611 8.84444 25.0556 9.37222 24.8444 10.0056C24.3167 9.79444 23.7889 9.58333 23.2611 9.58333C22.9444 9.58333 22.6278 9.58333 22.3111 9.68889C22.1 9.68889 21.9944 9.79444 21.8889 9.9C21.6778 10.1111 21.6778 10.4278 21.8889 10.6389L22.4167 11.0611C22.8389 11.2722 23.2611 11.4833 23.5778 11.6944C24.1056 12.0111 24.6333 12.5389 24.7389 13.1722C24.95 14.1222 24.6333 14.9667 23.7889 15.6C23.2611 16.0222 23.05 16.2333 22.3111 16.2333C20.8333 16.2333 19.6722 16.3389 18.7222 16.0222C18.6167 16.2333 18.6167 16.2333 18.5111 16.1278V16.1278ZM14.8167 16.4444C14.9222 15.7056 14.9222 15.7056 15.0278 15.3889C15.5556 13.0667 16.0833 10.6389 16.5056 8.31667C16.6111 8.10556 16.6111 8 16.8222 8H18.7222C18.5111 9.26667 18.3 10.2167 17.9833 11.3778C17.6667 12.9611 17.35 14.5444 16.9278 16.1278C16.9278 16.3389 16.8222 16.3389 16.6111 16.3389L14.8167 16.4444ZM5 8.21111C5 8.10556 5.21111 8 5.31667 8H8.90556C9.43333 8 9.85556 8.31667 9.96111 8.84444L10.9111 13.4889C10.9111 13.5944 10.9111 13.5944 11.0167 13.7C11.0167 13.5944 11.1222 13.5944 11.1222 13.5944L13.3389 8.21111C13.2333 8.10556 13.3389 8 13.4444 8H15.6611C15.6611 8.10556 15.6611 8.10556 15.5556 8.21111L12.2833 15.9167C12.1778 16.1278 12.1778 16.2333 12.0722 16.3389C11.9667 16.4444 11.7556 16.3389 11.5444 16.3389H9.96111C9.85556 16.3389 9.75 16.3389 9.75 16.1278L8.06111 9.58333C7.85 9.37222 7.53333 9.05556 7.11111 8.95C6.47778 8.63333 5.31667 8.42222 5.10556 8.42222L5 8.21111Z" fill="white" />
                    </svg>
                  </li>
                </ul>
                <div className="legit-script-logo">
                  <a href="/pages/our-medical-team" title="Verify LegitScript Approval for www.groclinics.com.au">
                    <img src="/site-assets/4a6947b66f7f9b75.png" alt="Artistic Hair Transplant Centre team - verify approval for www.groclinics.com.au" width="73" height="79" loading="lazy" />
                  </a>
                </div>
                <p className="footer__copyright text-sm text-subdued">© 2015 Artistic Hair Transplant Centre.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
