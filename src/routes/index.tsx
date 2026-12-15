import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getImportedNavMenuKey, useImportedSiteNavigation } from "@/hooks/use-imported-site-navigation";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Artistic Hair Transplant Centre | Nairobi, Kenya" },
      { name: "description", content: "Explore FUE hair transplants, scalp micropigmentation and PRP treatment at Artistic Hair Transplant Centre in Nairobi." },
      { property: "og:title", content: "Artistic Hair Transplant Centre | Nairobi, Kenya" },
      { property: "og:description", content: "Explore FUE hair transplants, scalp micropigmentation and PRP treatment at Artistic Hair Transplant Centre in Nairobi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "js native-share--disabled ghv-book-ready hydrated ghv-book-off", "dir": "ltr", "lang": "en", "style": { "--scrollbar-width": "15px" } as import("react").CSSProperties }, body: { "className": "zoom-image--enabled", "data-site-import-popup-incomplete": "document-menu-limit", "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const navigation = useImportedSiteNavigation();
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const menuRoot2 = useRef<Element | null>(null);
  const [overlayOpen4, setOverlayOpen4] = useState(null as boolean | null);
  const dialogRef3 = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current, menuRoot2.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  useEffect(() => {
    const node = dialogRef3.current;
    if (!node || overlayOpen4 === null) return;
    if (node instanceof HTMLDialogElement) {
      if (overlayOpen4 && !node.open) node.showModal();
      else if (!overlayOpen4 && node.open) node.close();
    }
    const display = node.style.getPropertyValue("display"), priority = node.style.getPropertyPriority("display");
    if (overlayOpen4 && getComputedStyle(node).display === "none") node.style.setProperty("display", "block", "important");
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOverlayOpen4(false); };
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("keydown", escape); if (display) node.style.setProperty("display", display, priority); else node.style.removeProperty("display"); };
  }, [overlayOpen4]);
  const [importedViewportWidth, setImportedViewportWidth] = useState(1440);
  useEffect(() => {
    const updateViewportWidth = () => setImportedViewportWidth(window.innerWidth);
    updateViewportWidth();
    window.addEventListener("resize", updateViewportWidth);
    return () => window.removeEventListener("resize", updateViewportWidth);
  }, []);
  const isMobile = importedViewportWidth <= 767;
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"[data-import-dialog-6=\"open\"]{visibility:visible!important;opacity:1!important;pointer-events:auto!important}[data-import-dialog-6=\"closed\"]{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"}</style>
      <div className="go3670563033" id="hs-web-interactives-top-push-anchor" />
      <a className={"skip-to-content \x73r-only"} href="#main">Skip to content</a>
      <header className="shopify-section shopify-section--header" id="shopify-section-sections--28561286725920__header">
        <header className="header" ref={node => { menuRoot0.current = node; }} onMouseLeave={() => { navigation.setActiveNavMenu(null); navigation.setMoreDropdownOpen(false); }}>
          <div className="header__wrapper justify-between [backdrop-filter:blur(var(--header-background-blur-radius))] [gap:var(--header-part-gap)] [@media(max-width:760px)]:justify-between">
            <div className="header__left gap-[25px]">
              <button className="mobile-menu-button" type="button" aria-label={navigation.mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={navigation.mobileMenuOpen} aria-controls="mobile-navigation" onClick={event => navigation.toggleMobileMenu(event.currentTarget)}>☰</button>
              <a className="header__logo flex-none justify-start justify-self-start [max-width:100%] [@media_screen_and_(max-width:699px)]:justify-start [@media_screen_and_(max-width:699px)]:justify-self-start" aria-label="Artistic Hair Transplant Centre" href="/" id="ArtisticBrandLogo-sections--28561286725920__header">
                <span className="artistic-wordmark" aria-hidden="true">ARTISTIC<small>HAIR TRANSPLANT CENTRE</small></span>
              </a>
              <nav className="header__nav gap-[20px]" onMouseOver={event => { const key = getImportedNavMenuKey(event.target); if (key) { navigation.setActiveNavMenu(key); navigation.setMoreDropdownOpen(false); } }} onFocusCapture={event => { const key = getImportedNavMenuKey(event.target); if (key) navigation.setActiveNavMenu(key); }} onClickCapture={event => { const key = getImportedNavMenuKey(event.target); if (key) { event.preventDefault(); navigation.setActiveNavMenu(key); } }}>
                <a className="nav-link [gap:1px]"  href="/#fue">
                    Hair Transplant
                    {"\n            "}</a>
                <a className="nav-link [gap:1px]"  href="/#smp">
                    Non-Surgical
                    {"\n            "}</a>
                <a className="nav-link [gap:1px]"  href="/#prp">
                    Scalp Care
                    {"\n            "}</a>
                <a className="nav-link [gap:1px]" href="/pages/hair-transplant-before-after">Before &amp; After</a>
                <a className="nav-link [gap:1px]" href="/blogs/news">Education</a>
                <a className="nav-link [gap:1px]" href="/pages/our-medical-team">Our Team</a>
                <a className="nav-link [gap:1px]"  href="/#about-us">
                    About Us
                    {"\n            "}</a>
              </nav>
            </div>
            <div className="header__actions flex-nowrap gap-[5px]">
              <button className="search-button justify-center" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-controls="search-drawer" aria-label="Search">
                <svg className="icon" role="presentation" strokeWidth="2" width="22" height="22" viewBox="0 0 22 22" {...({ focusable: "false" } as any)}>
                  <circle cx="11" cy="10" r="7" fill="none" stroke="currentColor" />
                  <path d="m16 15 3 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <a className="search-button justify-center" aria-label="Account" href="/account">
                <svg className="icon" role="presentation" strokeWidth="2" width="22" height="22" viewBox="0 0 22 22" {...({ focusable: "false" } as any)}>
                  <circle cx="11" cy="7" r="4" fill="none" stroke="currentColor" />
                  <path d="M3.5 19c1.421-2.974 4.247-5 7.5-5s6.079 2.026 7.5 5" fill="none" stroke="currentColor" strokeLinecap="round" />
                </svg>
              </a>
              <a className="cart-button justify-center" aria-expanded={overlayOpen4 === null ? false : overlayOpen4} onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen4(open => !open); }} aria-controls="cart-drawer" aria-label="Shopping cart" href="/cart">
                <svg className="icon" role="presentation" strokeWidth="2" width="22" height="22" viewBox="0 0 22 22" {...({ focusable: "false" } as any)}>
                  <path d="M11 7H3.577A2 2 0 0 0 1.64 9.497l2.051 8A2 2 0 0 0 5.63 19H16.37a2 2 0 0 0 1.937-1.503l2.052-8A2 2 0 0 0 18.422 7H11Zm0 0V1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="cart-count hidden min-w-[16px] text-center">0</span>
              </a>
              <button className="chat-button justify-center" type="button" aria-label="Chat" />
              <a className="button book-consult-btn" href="/pages/personal-assessment">
                Book Now
              </a>
            </div>
            <div className="mobile-actions">
              <a className="search-button justify-center" aria-label="Account" href="/account">
                <svg className="icon" role="presentation" strokeWidth="2" width="22" height="22" viewBox="0 0 22 22" {...({ focusable: "false" } as any)}>
                  <circle cx="11" cy="7" r="4" fill="none" stroke="currentColor" />
                  <path d="M3.5 19c1.421-2.974 4.247-5 7.5-5s6.079 2.026 7.5 5" fill="none" stroke="currentColor" strokeLinecap="round" />
                </svg>
              </a>
              <a className="cart-button justify-center" aria-expanded={overlayOpen4 === null ? false : overlayOpen4} onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen4(open => !open); }} aria-controls="cart-drawer" aria-label="Shopping cart" href="/cart">
                <svg className="icon" role="presentation" strokeWidth="2" width="22" height="22" viewBox="0 0 22 22" {...({ focusable: "false" } as any)}>
                  <path d="M11 7H3.577A2 2 0 0 0 1.64 9.497l2.051 8A2 2 0 0 0 5.63 19H16.37a2 2 0 0 0 1.937-1.503l2.052-8A2 2 0 0 0 18.422 7H11Zm0 0V1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="cart-count hidden min-w-[16px] text-center">0</span>
              </a>
              <button className="mobile-menu-button" type="button" aria-label={navigation.mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={navigation.mobileMenuOpen} aria-controls="mobile-navigation" onClick={event => navigation.toggleMobileMenu(event.currentTarget)}>☰</button>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] ${navigation.activeNavMenu === "hair-transplant" ? "open" : ""}`} id="mega-menu-hair-transplant" aria-hidden={navigation.activeNavMenu !== "hair-transplant"} inert={navigation.activeNavMenu !== "hair-transplant"}>
              <div className="mega-menu-content [gap:2.5rem]">
                <div className="sub-menu-container flex-[60_1_0%] gap-[40px] justify-between [@media(min-width:1150px)]:gap-[40px]">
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
                    <a href="/pages/personal-assessment">Our Method</a>
                    <a href="/pages/our-medical-team">Our Medical Team</a>
                    <a href="/pages/personal-assessment">Free Info Guide</a>
                    <a href="/pages/personal-assessment">FAQ</a>
                  </div>
                  <div className="mega-menu-section [min-width:0px] [@media(min-width:1150px)]:[min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Transplant Clinics</div>
                    <a href="/pages/personal-assessment">Melbourne</a>
                    <a href="/pages/personal-assessment">Sydney</a>
                    <a href="/pages/personal-assessment">Brisbane</a>
                    <a href="/pages/personal-assessment">Perth</a>
                    <a href="/pages/personal-assessment">Gold Coast</a>
                    <button className="more-dropdown-trigger [gap:0.25rem]" type="button" data-more-dropdown="" aria-expanded={navigation.moreDropdownOpen} aria-controls="more-dropdown-clinics" onClick={() => navigation.setMoreDropdownOpen(open => !open)}>
                          More
                        </button>
                    <div className={`more-dropdown-content min-w-[200px] ${navigation.moreDropdownOpen ? "open" : ""}`} id="more-dropdown-clinics">
                      <p>We also have offerings in: <a href="/pages/personal-assessment" title="Clinic - Adelaide"><strong>Adelaide</strong></a>, <a href="/pages/personal-assessment" title="Hair Transplant Hobart"><span style={{ textDecoration: "underline" }}><strong>Hobart</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Cairns | Natural, Permanent Results"><strong>Cairns,</strong></a> <a href="/pages/personal-assessment" title="Hair Transplant Newcastle"><span style={{ textDecoration: "underline" }}><strong>Newcastle</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Townsville"><strong>Townsville</strong></a>, <a href="/pages/personal-assessment" title="Hair Transplant Sunshine Coast"><span style={{ textDecoration: "underline" }}><strong>Sunshine Coast</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Canberra"><span style={{ textDecoration: "underline" }}><strong>Canberra</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Wollongong"><span style={{ textDecoration: "underline" }}><strong>Wollongong</strong></span></a>, &amp; <a href="/pages/personal-assessment" title="Hair Transplant Geelong"><span style={{ textDecoration: "underline" }}><strong>Geelong</strong></span></a>.</p>
                    </div>
                  </div>
                </div>
                <div className="blog-mega-menu-section flex-[40_1_0%]">
                  <div className="section-title uppercase [letter-spacing:1.5px]">Related Blogs</div>
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/6e140b062da6a716.avif" alt="How to Choose a Safe Hair Transplant Clinic in Australia" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">How to Choose a Safe Hair Transplant Clinic in Australia</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Hair restoration is becoming more common in Australia, but not all providers meet the same medical standards. In this article, Dr Anwar from Artistic Hair Transplant Centre Sydney explains the key red flags to look for when choosing a hair transplant clinic—so you can make a safe, informed decision.</p>
                    </div>
                  </div>
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/bdc007634825722d.avif" alt="Your Hair Transplant Timeline: What to Expect Before, During and..." width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">Your Hair Transplant Timeline: What to Expect Before, During and...</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Considering hair restoration? In this edition of Hair Loss 101, we walk you through what to expect before, during, and after a procedure at Artistic Hair Transplant Centre, using our refined approach to follicular unit extraction (FUE) with a focus on precision and comfort.</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a className="[gap:0.5rem]" href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] ${navigation.activeNavMenu === "non-surgical" ? "open" : ""}`} id="mega-menu-non-surgical" aria-hidden={navigation.activeNavMenu !== "non-surgical"} inert={navigation.activeNavMenu !== "non-surgical"}>
              <div className="mega-menu-content [gap:2.5rem]">
                <div className="sub-menu-container flex-[60_1_0%] gap-[40px] justify-between">
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">Non-Surgical Solutions</div>
                    <a href="/pages/personal-assessment">Prescription Haircare</a>
                    <a href="/pages/personal-assessment">Platelet Rich Fibrin</a>
                    <a href="/pages/personal-assessment">Growth Factor Therapy</a>
                    <a href="/pages/personal-assessment">Low Level Light Therapy</a>
                    <a href="/pages/personal-assessment">Scalp Microneedling</a>
                    <a href="/pages/personal-assessment">Exomide Scalp Treatment</a>
                    <a href="/pages/personal-assessment">View All <span className="view-all-arrow">→</span></a>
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
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/a0fd1df5a7e449f2.avif" alt={"How Hair Grows: Anagen, Catagen, Telogen & Exogen Hair Phases"} width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">How Hair Grows: Anagen, Catagen, Telogen &amp; Exogen Hair Phases</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Ever wondered what’s really happening on your scalp? Hair doesn’t just grow—it cycles. In this edition of Hair Loss 101, we break down the science behind the four distinct stages of hair growth and why understanding them is essential to managing hair thinning or loss.</p>
                    </div>
                  </div>
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/4cacda13848418ab.avif" alt="6 Common Causes of Hair Loss" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">6 Common Causes of Hair Loss</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">The Norwood Scale, also known as the Norwood-Hamilton Scale, is the standard classification system for male pattern hair loss. Whether you're just starting to notice thinning or exploring hair restoration options, understanding the scale is a helpful first step. Here's everything you need to know.</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a className="[gap:0.5rem]" href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] ${navigation.activeNavMenu === "scalp-care" ? "open" : ""}`} id="mega-menu-scalp-care" aria-hidden={navigation.activeNavMenu !== "scalp-care"} inert={navigation.activeNavMenu !== "scalp-care"}>
              <div className="mega-menu-content [gap:2.5rem]">
                <div className="sub-menu-container flex-[60_1_0%] gap-[40px] justify-between">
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
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/81f56a0ecb867524.avif" alt="Best Foods to Support Healthy Hair Growth" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">Best Foods to Support Healthy Hair Growth</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">A balanced diet plays a critical role in maintaining overall health—including the health of your hair and scalp. Nutritional deficiencies can impact the normal hair growth cycle, contributing to ex...</p>
                    </div>
                  </div>
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/e7d724e1a0a9941d.avif" alt="How Often Should You Really Wash Your Hair?" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">How Often Should You Really Wash Your Hair?</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">One, two, three, one, two, three, wash. How often should we really be washing our hair? Between how sensitive hair can be, and how easy it is to under-or overdo washing, we decided to deep dive int...</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a className="[gap:0.5rem]" href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={`mega-menu-dropdown max-w-[90vw] ${navigation.activeNavMenu === "about-us" ? "open" : ""}`} id="mega-menu-about-us" aria-hidden={navigation.activeNavMenu !== "about-us"} inert={navigation.activeNavMenu !== "about-us"}>
              <div className="mega-menu-content [gap:2.5rem]">
                <div className="sub-menu-container flex-[60_1_0%] gap-[40px] justify-between">
                  <div className="mega-menu-section [min-width:0px]">
                    <div className="section-title uppercase [letter-spacing:1.5px]">About Us</div>
                    <a href="/pages/personal-assessment">The Artistic Clinic Mission</a>
                    <a href="/pages/our-medical-team">Our Medical Team</a>
                    <a href="/pages/personal-assessment">Our Hair Growth Advisors</a>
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
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/35a8f994fbb3373a.avif" alt="10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey" width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">In 2014, Artistic Hair Transplant Centre opened its first hair transplant clinic in Sydney, aiming to change how Australians approach hair restoration. With one doctor and one nurse, our mission was clear: deliver ethical, medically guided care for hair loss. Today, that mission continues - across a national network of doctor-led clinics in Australia and New Zealand.</p>
                    </div>
                  </div>
                  <div className="blog-item [gap:1rem]">
                    <img src="/site-assets/1d91a9ed60260370.avif" alt="What We've Learned Over The Decade." width="90" height="90" />
                    <div>
                      <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        <a href="/blogs/news">What We've Learned Over The Decade.</a>
                      </div>
                      <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:3]">Over the past decade, Artistic Hair Transplant Centre has grown from a single clinic to a network with locations in Sydney, Melbourne, Brisbane, Perth, the Gold Coast, and Auckland. Each clinic offers in-person consultations and assessments, providing personalised recommendations based on each client’s goals and medical needs.</p>
                    </div>
                  </div>
                  <div className="blog-view-all">
                    <a className="[gap:0.5rem]" href="/blogs/news">View all</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className={`mobile-nav-overlay${navigation.mobileMenuOpen ? " open" : ""}`} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden={!navigation.mobileMenuOpen} inert={!navigation.mobileMenuOpen} onClick={event => { if (event.target === event.currentTarget) navigation.closeMobileMenu(); }}>
          <div className="mobile-nav-content [@media(min-width:760px)_and_(max-width:1149px)]:max-w-[calc(-40px_+_100vw)]">
            <button className="mobile-close-btn justify-center [backdrop-filter:blur(10px)]" type="button" aria-label="Close menu" onClick={navigation.closeMobileMenu}>×</button>
            <div className="mobile-scroll">
              <div className={`mobile-nav-container flex-col ${navigation.mobileSubmenuTitle ? "show-submenu" : ""}`} id="mobile-container">
                <div className="mobile-main-view flex-1 flex-col" onClick={event => { const target = event.target; if (!(target instanceof Element)) return; const link = target.closest("a.menu-link.has-submenu"); if (!(link instanceof HTMLAnchorElement)) return; event.preventDefault(); navigation.openMobileSubmenu(link); }}>
                  <div className="main-menu-content flex-1">
                    <div className="menu-item">
                      <a className="menu-link" data-submenu="hair-transplant" data-submenu-title="Hair Transplant" href="/pages/hair-transplant-costs">
                          Hair Transplant
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" data-submenu="non-surgical" data-submenu-title="Non-Surgical" href="/#smp">
                          Non-Surgical
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" data-submenu="scalp-care" data-submenu-title="Scalp Care" href="/#prp">
                          Scalp Care
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/hair-transplant-before-after">Before &amp; After</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/blogs/news">Education</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/our-medical-team">Our Team</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" data-submenu="about-us" data-submenu-title="About Us" href="/#about-us">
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
              <a href="/pages/personal-assessment">Platelet Rich Fibrin</a>
              <a href="/pages/personal-assessment">Growth Factor Therapy</a>
              <a href="/pages/personal-assessment">Low Level Light Therapy</a>
              <a href="/pages/personal-assessment">Scalp Microneedling</a>
              <a href="/pages/personal-assessment">Exomide Scalp Treatment</a>
              <a href="/pages/personal-assessment">View All <span className="view-all-arrow">→</span></a>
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
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/57194e82a5e99a92.avif" alt={"How Hair Grows: Anagen, Catagen, Telogen & Exogen Hair Phases"} width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">How Hair Grows: Anagen, Catagen, Telogen &amp; Exogen Hair Phases</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Ever wondered what’s really happening on your scalp? Hair doesn’t just grow—it cycles. In this edition of Hair Loss 101, we break down the science behind the four distinct stages of hair growth and why understanding them is essential to managing hair thinning or loss.</p>
                </div>
              </div>
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/bdbabf4f7df4a755.webp" alt="6 Common Causes of Hair Loss" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">6 Common Causes of Hair Loss</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">The Norwood Scale, also known as the Norwood-Hamilton Scale, is the standard classification system for male pattern hair loss. Whether you're just starting to notice thinning or exploring hair restoration options, understanding the scale is a helpful first step. Here's everything you need to know.</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a className="[gap:0.5rem]" href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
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
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/bd84c2635873afcc.webp" alt="Best Foods to Support Healthy Hair Growth" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">Best Foods to Support Healthy Hair Growth</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">A balanced diet plays a critical role in maintaining overall health—including the health of your hair and scalp. Nutritional deficiencies can impact the normal hair growth cycle, contributing to ex...</p>
                </div>
              </div>
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/d9526d62295412a7.avif" alt="How Often Should You Really Wash Your Hair?" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">How Often Should You Really Wash Your Hair?</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">One, two, three, one, two, three, wash. How often should we really be washing our hair? Between how sensitive hair can be, and how easy it is to under-or overdo washing, we decided to deep dive int...</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a className="[gap:0.5rem]" href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
              </div>
            </div>
          </div>
          <div data-submenu="about-us">
            <div className="submenu-section">
              <div className="section-title uppercase [letter-spacing:1.5px]">About Us</div>
              <a href="/pages/personal-assessment">The Artistic Clinic Mission</a>
              <a href="/pages/our-medical-team">Our Medical Team</a>
              <a href="/pages/personal-assessment">Our Hair Growth Advisors</a>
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
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/d7bae5ca677f5c11.webp" alt="10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">10 Years of Hair Transplants in Australia: Artistic Hair Transplant Centre’ Journey</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">In 2014, Artistic Hair Transplant Centre opened its first hair transplant clinic in Sydney, aiming to change how Australians approach hair restoration. With one doctor and one nurse, our mission was clear: deliver ethical, medically guided care for hair loss. Today, that mission continues - across a national network of doctor-led clinics in Australia and New Zealand.</p>
                </div>
              </div>
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/b2eae3c129896236.avif" alt="What We've Learned Over The Decade." width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">What We've Learned Over The Decade.</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Over the past decade, Artistic Hair Transplant Centre has grown from a single clinic to a network with locations in Sydney, Melbourne, Brisbane, Perth, the Gold Coast, and Auckland. Each clinic offers in-person consultations and assessments, providing personalised recommendations based on each client’s goals and medical needs.</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a className="[gap:0.5rem]" href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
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
              <a href="/pages/personal-assessment">Our Method</a>
              <a href="/pages/our-medical-team">Our Medical Team</a>
              <a href="/pages/personal-assessment">Free Info Guide</a>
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
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/900574e1ffda3733.avif" alt="How to Choose a Safe Hair Transplant Clinic in Australia" width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">How to Choose a Safe Hair Transplant Clinic in Australia</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Hair restoration is becoming more common in Australia, but not all providers meet the same medical standards. In this article, Dr Anwar from Artistic Hair Transplant Centre Sydney explains the key red flags to look for when choosing a hair transplant clinic—so you can make a safe, informed decision.</p>
                </div>
              </div>
              <div className="submenu-blog-item [gap:1rem]">
                <img src="/site-assets/dcdc0d8710d60466.avif" alt="Your Hair Transplant Timeline: What to Expect Before, During and..." width="60" height="85" />
                <div>
                  <div className="blog-title [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                    <a href="/blogs/news">Your Hair Transplant Timeline: What to Expect Before, During and...</a>
                  </div>
                  <p className="[-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Considering hair restoration? In this edition of Hair Loss 101, we walk you through what to expect before, during, and after a procedure at Artistic Hair Transplant Centre, using our refined approach to follicular unit extraction (FUE) with a focus on precision and comfort.</p>
                </div>
              </div>
              <div className="blog-view-all">
                <a className="[gap:0.5rem]" href="/blogs/news">View all <span className="view-all-arrow">→</span></a>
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
            <div className="v-stack [gap:var(--spacing-4)]">
              <div className="v-stack [gap:var(--spacing-2)]">
                <p className="bold">Cookie policy</p>
                <div className="prose text-xs">
                  <p>We use cookies and similar technologies to provide the best experience on our website. Refer to our Privacy Policy for more information.</p>
                </div>
              </div>
              <div className={"\x68-stack [gap:var(--spacing-2)]"}><button className="button button--sm" type="button" data-action="accept">Accept</button><button className="button button--sm button--subdued" type="button" data-action="decline">Decline</button></div>
            </div>
          </div>
        </div>
      </div>
      <div className="shopify-section" id="shopify-section-sections--28561288200480__cart-drawer">
        <div data-ce="cart-drawer" className="cart-drawer drawer drawer--lg lov-shadow-0" aria-hidden={overlayOpen4 === null ? undefined : !overlayOpen4} data-import-dialog-6={overlayOpen4 === null ? undefined : overlayOpen4 ? "open" : "closed"} data-site-import-open={overlayOpen4 ? "true" : "false"} inert={overlayOpen4 === null ? false : !overlayOpen4} ref={node => { dialogRef3.current = node; }} id="cart-drawer" role="dialog" aria-modal="true">
          <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen4(false); }} part="outside-close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-0">
            <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-0" {...({ focusable: "false" } as any)}>
              <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-0" />
            </svg>
          </button>
          <div part="overlay" data-ce-shadow-root="lov-shadow-0" />
          <div part="content" data-ce-shadow-root="lov-shadow-0">
            <header part="header" hidden data-ce-shadow-root="lov-shadow-0">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen4(false); }} part="close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-0">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-0" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-0" />
                </svg>
              </button>
            </header>
            <div part="body" data-ce-shadow-root="lov-shadow-0">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen4(false); }} is="close-button" aria-label="Close" data-ce-shadow-slot="lov-shadow-0">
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
          <button style={{ opacity: "1" }} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} part="outside-close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-1">
            <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-1" {...({ focusable: "false" } as any)}>
              <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-1" />
            </svg>
          </button>
          <div part="overlay" data-ce-shadow-root="lov-shadow-1" />
          <div style={{ clipPath: "inset(0 0 0 0 round var(--rounded-sm);;" } as CSSProperties} part="content" data-ce-shadow-root="lov-shadow-1">
            <header style={{ opacity: "0" }} part="header" hidden data-ce-shadow-root="lov-shadow-1">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} part="close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-1">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-1" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-1" />
                </svg>
              </button>
            </header>
            <div style={{ opacity: "1" }} part="body" data-ce-shadow-root="lov-shadow-1">
              <form className={"v-stack gap-5 \x73m:\x67ap-8"} method="get" role="search" data-hs-cf-bound="true" data-ce-shadow-slot="lov-shadow-1">
                <div className="search-input"><input type="search" name="q" placeholder="Search for..." autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck="false" aria-label="Search" /><button className="text-subdued" type="reset">Clear</button><button onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button" is="close-button">{"\n        "}<span className={"\x73r-only"}>Close</span><svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>{"\n        "}<path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" />{"\n      "}</svg></button></div>
                <input type="hidden" name="type" defaultValue="article,page" />
                <div data-ce="predictive-search" className="predictive-search" {...({ "section-id": "sections--28561288200480__search-drawer&resources[type]=article,page,query,product,collection" } as any)} />
              </form>
            </div>
            <footer style={{ opacity: "0" }} part="footer" hidden data-ce-shadow-root="lov-shadow-1" />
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
        <ImportedSectionHairTransplantAustralia />
        <ImportedSectionOurServices />
        <ImportedSectionGroClinicsMission />
        <ImportedSectionArtisticTeamPreview />
        <section className="shopify-section">
          <div className="section section-full">
            <section className="gms artistic-home-gallery" aria-labelledby="artistic-home-gallery-heading">
              <div className="gms__wrap flex-wrap max-w-[1240px]">
                <div className="gms__copy flex-[1_1_440px] flex-col gap-[18px] [min-width:0px]">
                  <span className="gms__lead uppercase [letter-spacing:0.12em]">Patient stories</span>
                  <h2 className="gms__h2 text-balance [letter-spacing:-0.02em]" id="artistic-home-gallery-heading">See hair restoration at Artistic Clinic</h2>
                  <p className="gms__p">Explore patient images and watch treatment stories from Artistic Hair Transplant Centre in Nairobi.</p>
                  <div className="gcf__links flex-wrap gap-[8px]">
                    <a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/hair-transplant-before-after">View patient images</a>
                    <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/hair-transplant-before-after#patient-videos">Watch patient videos</a>
                  </div>
                </div>
                <div className="artistic-home-gallery-images">
                  <img src="https://static.wixstatic.com/media/949d69_352965b6a49946c0b3d87ec6f10fc807~mv2.jpg/v1/fill/w_700%2Ch_600%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Watermark_1595462013655.jpg" alt="Hair restoration patient photo from Artistic Clinic" loading="lazy" />
                  <img src="https://static.wixstatic.com/media/949d69_ec67b4708d2e49a0aba7a7650321ad00~mv2.jpg/v1/fill/w_700%2Ch_520%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Watermark_1600243151248.jpg" alt="Hair transplant result photo from Artistic Clinic" loading="lazy" />
                </div>
              </div>
            </section>
          </div>
        </section>
        <section className="shopify-section">
          <div className="section section-full">
            <section className="gms" id="contact" aria-labelledby="artistic-contact-heading">
              <div className="gms__wrap flex-wrap max-w-[1240px]">
                <div className="gms__copy flex-[1_1_500px] flex-col gap-[16px]">
                  <span className="gms__lead uppercase [letter-spacing:0.12em]">Nairobi, Kenya</span>
                  <h2 className="gms__h2 text-balance [letter-spacing:-0.02em]" id="artistic-contact-heading">Talk with Artistic Clinic</h2>
                  <p className="gms__p">Contact our team to discuss FUE hair transplants, scalp micropigmentation or PRP treatment and arrange a personal assessment.</p>
                  <div className="gcf__links flex-wrap gap-[8px]">
                    <a className="gcf__btn gap-[8px] min-h-[42px]" href="tel:+254722691272">Call +254 722 691 272</a>
                    <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment">Request an assessment</a>
                  </div>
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
        <div className="gro-booking-cta gap-[10px] [backdrop-filter:blur(18px)_saturate(160%)]" id="gro-booking-cta-gro-booking-cta" data-gro-booking-cta="" data-hours-enabled="true" data-hours-tz="Africa/Nairobi" data-hours-open="9" data-hours-close="16" data-hours-days="Mon,Tue,Wed,Thu,Fri," data-gro-ready="true" data-ready="true">
          <a className="gro-booking-cta__button gro-booking-cta__button--filled gap-[10px] justify-center min-h-[52px] normal-case whitespace-nowrap [letter-spacing:0px]" aria-label="BOOK NOW" href="/pages/personal-assessment">BOOK NOW
      </a>
          <a className="gro-booking-cta__button gro-booking-cta__button--icon-circle flex-[0_0_52px] gap-[10px] justify-center min-h-[52px] normal-case whitespace-nowrap [letter-spacing:0px]" aria-label="Call" data-hours-only="true" hidden href="tel:+254722691272">
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.14.99.38 1.95.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.32 1.82.56 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
      <div className="shopify-section" id="shopify-section-gro-rri-modal">
        <dialog className="rriModal [@media(max-width:600px)]:[max-width:100vw] backdrop:[backdrop-filter:blur(2px)]" id="gro-rri-modal" aria-labelledby="gro-rri-modal-heading">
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
              <div className="rri__sections flex-col [gap:var(--gro-space-6)]">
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
              <div className="rri__footer flex-wrap justify-between [gap:var(--gro-space-3)]">
                <p className="rri__meta">Version 1.0 · Last updated 7 May 2026</p>
                <a className="rri__pdf-button whitespace-nowrap" href="/pages/personal-assessment" rel="noopener noreferrer" target="_blank">Download Full PDF</a>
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
      <div className="gs">
        <div className="gs-modal [-webkit-backdrop-filter:blur(6px)] [backdrop-filter:blur(6px)]" data-modal="" hidden>
          <div className="gs-dialog" hidden={openMenu0 === "observed-2" ? undefined : (true)} ref={node => { menuRoot2.current = node; }} style={openMenu0 === "observed-2" ? { transform: "translateY(0px) scale(1)", opacity: "1" } : ({ transform: "translateY(0px) scale(1)", opacity: "1", display: "none" })} role="dialog" aria-modal="true" aria-label="Your hair snapshot" data-site-import-observed-popup="" id="site-import-popup-2">
            <div className="gs-dhead"><span className="gs-brand">{"\n          "}<svg viewBox="0 0 984.08 984.08" aria-hidden="true"><path fill="currentColor" d="M775.08,304.63v51.98h105.59v104.79h52.38v-156.77h-157.98ZM711.86,402.48c-37.56,0-67.3,12.34-89.21,37.01-21.92,24.68-32.87,58.6-32.87,101.73s10.95,76.97,32.87,101.47c21.91,24.51,51.64,36.76,89.21,36.76s67.82-12.25,89.73-36.76c21.91-24.51,32.87-58.32,32.87-101.47s-11.05-77.05-33.13-101.73c-22.09-24.67-51.91-37.01-89.47-37.01ZM756.99,600.25c-10.96,14.16-26.01,21.23-45.13,21.23s-33.65-7.16-44.6-21.48c-10.96-14.32-16.43-33.91-16.43-58.76s5.56-44.6,16.7-59.28c11.12-14.66,25.91-22,44.34-22s34.17,7.25,45.13,21.74c10.95,14.5,16.43,34.35,16.43,59.54s-5.48,44.87-16.43,59.02ZM470.56,436.13v-27.44h-61.04v264.56h61.04v-148.07c0-22.77,4.86-39,14.61-48.66,9.73-9.66,21.56-14.49,35.48-14.49s25.71,2.95,36.79,8.77l17.26-50.35c-14.22-11.97-30.66-17.96-49.36-17.96-25.74,0-44,11.22-54.78,33.65ZM217.45,545.89h64.17v5.69c0,18.99-6.7,35.04-20.08,48.15-13.39,13.12-30.18,19.68-50.35,19.68-31.65,0-55.48-12.25-71.47-36.76-16.01-24.5-24-54.7-24-90.6,0-15.19,1.56-29.85,4.7-44.01,3.13-14.14,8.17-27.7,15.13-40.64,6.95-12.94,16.95-23.3,30-31.07,13.04-7.76,28.25-11.64,45.65-11.64,27.82,0,58.2,16.32,82.37,58.05l45.45-45.11c-14.27-22.78-31.13-40.64-50.61-53.59-19.48-12.94-45.22-19.41-77.21-19.41-21.22,0-40.78,3.71-58.69,11.13-17.92,7.42-32.96,17.26-45.13,29.51-12.18,12.25-22.61,26.49-31.3,42.71-8.7,16.23-15.05,33.14-19.04,50.74-4.01,17.6-6,35.38-6,53.33,0,24.51,3.13,47.63,9.39,69.37,6.26,21.74,15.65,41.59,28.17,59.54,12.52,17.95,29.3,32.18,50.34,42.71,21.04,10.52,45.13,15.79,72.26,15.79,39.3,0,71.48-12.51,96.51-37.54,25.05-25.02,37.56-59.8,37.56-104.32v-50.22h-127.82v58.5Z" /></svg>{"\n          "}<b>Hair snapshot</b>{"\n        "}</span><span className="gs-dright">{"\n          "}<span className="gs-stepno" data-stepno="">Step 2 of 8</span>{"\n          "}<button className="gs-x" onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button" data-close="" aria-label="Close and return to the page">{"\n            "}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>{"\n          "}</button>{"\n        "}</span></div>
            <div className="gs-progress" aria-hidden="true">
              <span style={{ width: "16.5%" }} data-bar="" />
            </div>
            <div className="gs-body" data-body="">
              <section className="gs-q is-enter" style={{ transform: "translateY(0px)", opacity: "1" }} data-q="">
                <h2 className="gs-h">A little about you</h2>
                <div className="gs-age">
                  <div className="gs-age-row">
                    <label htmlFor="gs-age">How old are you?</label>
                    <span className="gs-age-num" data-age-num="">34<small>years</small></span>
                  </div>
                  <input id="gs-age" type="range" min="18" max="75" step="1" defaultValue="34" />
                </div>
                <p className="gs-sub">How long have you been noticing it?</p>
                <div className="gs-opts" role="group">
                  <button className="gs-opt" type="button" data-act="duration" data-id="lt1" aria-pressed="false">Less than a year<span className="gs-tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" /></svg></span></button>
                  <button className="gs-opt" type="button" data-act="duration" data-id="1-2" aria-pressed="false">1 to 2 years<span className="gs-tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" /></svg></span></button>
                  <button className="gs-opt" type="button" data-act="duration" data-id="3-5" aria-pressed="false">3 to 5 years<span className="gs-tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" /></svg></span></button>
                  <button className="gs-opt" type="button" data-act="duration" data-id="5plus" aria-pressed="false">More than 5 years<span className="gs-tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" /></svg></span></button>
                </div>
              </section>
              <ImportedAsideYourScan />
            </div>
            <div className="gs-nav" data-nav=""><button className="gs-back" onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button" data-back="">Back</button><button className="gs-btn" style={{ opacity: "0.35" }} type="button" data-next="" disabled>Next</button></div>
          </div>
        </div>
      </div>
      <div data-ce="shop-cart-sync" data-instance-id="7c79ee9f-824b-493e-9b6d-4543e561f3d6" />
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

function ImportedSectionHairTransplantAustralia() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_hVdRNK">
      <div className="section section-full">
        <section className="ghv is-looping [max-width:100vw]" id="gro-home-hero" aria-labelledby="ghv-h1">
          <div className="ghv__wrap max-w-[1240px]">
            <div className="ghv__left flex-[1_1_400px] flex-col gap-[clamp(16px,1.8vw,22px)]">
              <h1 className="ghv__h1 normal-case [letter-spacing:0px] [@media(max-width:600px)]:[order:1]" id="ghv-h1">Hair Transplant in Nairobi, Kenya</h1>
              <h2 className="ghv__h2 max-w-[16em] normal-case text-balance [letter-spacing:-0.03em] [@media(max-width:600px)]:[order:2]"><span>Natural hair restoration, shaped around you.</span> We start by understanding you.</h2>
              <div className="ghv__copy flex-col gap-[10px] max-w-[34em] [@media(max-width:600px)]:[order:5]" id="ghv-copy">
                <p className="ghv__p1 [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">Artistic Hair Transplant Centre provides hair restoration care in Nairobi, Kenya. Every plan starts with your hair, your goals and a careful assessment before we recommend a treatment.</p>
                <p className="ghv__more">Our team offers FUE hair transplants, scalp micropigmentation and PRP treatment. We explain your options and help you choose care that suits your needs.</p>
                <p className="ghv__more">From your first consultation through aftercare, our team is here to guide you with clear information and personal support.</p>
                <button className="ghv__toggle self-start gap-[8px] min-h-[36px] [letter-spacing:0px] [text-underline-offset:6px]" type="button" aria-expanded="false" aria-controls="ghv-copy">{"\n          "}<span>Read more</span>{"\n          "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>{"\n        "}</button>
              </div>
              <div className="ghv__ctablock flex-col gap-[14px] [@media(max-width:600px)]:[order:4]">
                <a className="ghv__cta justify-center min-h-[56px] normal-case whitespace-nowrap [letter-spacing:0px]" data-ghv-snap="" href="/pages/personal-assessment">Get My Personal Assessment<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                <div className="ghv__sub [@media(max-width:600px)]:flex-col">
                  <ul className="ghv__docs flex-none" aria-label="Some of the Artistic Hair Transplant Centre doctors">
                    <li>
                      <img src="https://static.wixstatic.com/media/949d69_00df8f78fce74a7bb91c92287171f4a4~mv2.png/v1/fill/w_180%2Ch_180%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Dor%2C%201_edited_edited_edited.png" alt="Dr Abhishek Malviya" width="36" height="36" decoding="async" />
                    </li>
                    <li>
                      <img src="https://static.wixstatic.com/media/949d69_8db7be3ad92d4ee79f009c606000fb45~mv2.jpg/v1/fill/w_180%2Ch_180%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_0444_edited_edited.jpg" alt="Jared H. Babu" width="36" height="36" decoding="async" />
                    </li>
                    <li>
                      <img src="https://static.wixstatic.com/media/949d69_25c7c0f46b914221a3fe6f5e65416c50~mv2.jpg/v1/crop/x_0%2Cy_15%2Cw_969%2Ch_1292/fill/w_180%2Ch_180%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_6525%5B1%5D_edited_edited.jpg" alt="Dr Mercy Makana Ndege" width="36" height="36" decoding="async" />
                    </li>
                    <li>
                      <img src="https://static.wixstatic.com/media/949d69_42d0c7558971430aa78ab0b7fd4c5f79~mv2.jpeg/v1/fill/w_180%2Ch_180%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_0466.jpeg" alt="Grace Gitau" width="36" height="36" decoding="async" />
                    </li>
                  </ul>
                  <p className="ghv__alt gap-[7px] [@media(max-width:600px)]:justify-center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Free, and takes about 2 minutes.</p>
                </div>
              </div>
            </div>
            <div className="ghv__media gap-[14px] [@media(max-width:600px)]:[order:3]">
              <div className="ghv__frame isolate">
                <img className="ghv__cover" src="https://static.wixstatic.com/media/949d69_948f998ae7f34a1fb0c9c07c014453c1~mv2.jpg/v1/crop/x_151%2Cy_66%2Cw_446%2Ch_397/fill/w_361%2Ch_317%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/hair%20procedure%20done%20artistic%20clinic.jpg" alt="Hair transplant procedure at Artistic Hair Transplant Centre" width="1600" height="900" fetchPriority="high" decoding="async" />
                {!isVideoPlaying && <button className="ghv__play [letter-spacing:0px]" type="button" onClick={() => setIsVideoPlaying(true)} aria-label="Play Artistic Clinic patient video"><span className="ghv__btn justify-center [backdrop-filter:blur(10px)]" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z" /></svg></span><span className="ghv__cap" aria-hidden="true"><strong className="max-w-[17em] text-balance [letter-spacing:-0.015em]">Hair transplant surgery in Nairobi</strong><small>Play patient video</small></span></button>}
                {isVideoPlaying && <iframe style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, zIndex: 5 }} src="https://www.youtube-nocookie.com/embed/01BY3bLQenU?autoplay=1&rel=0" title="Hair Transplant Surgery Day in Nairobi, Kenya | COOPSCORNER" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
                <div className="ghv__end flex-col justify-center text-center" aria-live="polite"><p className="max-w-[18em] text-balance [letter-spacing:-0.02em]">Find out what's actually right for you.</p><a className="ghv__end-cta gap-[10px] normal-case [letter-spacing:0px]" data-ghv-snap="" href="/pages/personal-assessment">Get My Personal Assessment<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a><button className="ghv__again [letter-spacing:0px] [text-underline-offset:4px]" type="button">Watch again</button></div>
              </div>
            </div>
            <ul className="ghv__proof [@media(max-width:600px)]:[order:6] [@media(min-width:601px)_and_(max-width:1023px)]:gap-y-[14px]" aria-label="Why people choose Artistic Clinic">
              <li className="gap-[10px] [min-width:0px]">
                <span className="ghv__icon flex-none justify-center" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21v-1a7 7 0 0 1 14 0v1" />
                  </svg>
                </span>
                <span><strong>Afro-textured hair</strong> restoration experience</span>
              </li>
              <li className="gap-[10px] [min-width:0px]">
                <span className="ghv__icon flex-none justify-center" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span><strong>Nairobi-based care</strong> for your hair goals</span>
              </li>
              <li className="gap-[10px] [min-width:0px]">
                <span className="ghv__icon flex-none justify-center" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span><strong>Personal assessment</strong> with our clinic team</span>
              </li>
              <li className="ghv__proof-legit gap-[10px] [min-width:0px]">
                <span className="gap-[12px]">
                  <span className="ghv__icon flex-none justify-center" aria-hidden="true">A</span>
                  <span className="flex-col [gap:1px]"><b>Artistic Clinic</b><small>Hair restoration in Nairobi</small></span>
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionRealisticTreatmentsAndResults() {
  return (
    <section className="grr grr--grey" data-tags="true" data-more="false" data-more-label="See more results" id="grr-template--28561294557472__gro_results_rail_mNTxqD" aria-labelledby="grr-h2-template--28561294557472__gro_results_rail_mNTxqD">
      <div className="grr__wrap flex-col max-w-[1240px]">
        <div className="grr__top flex-col gap-[20px]">
          <div className="grr__copy flex-col gap-[12px]">
            <span className="grr__eyebrow gap-[8px]">Real patients, unretouched photos</span>
            <h2 className="grr__h2 text-balance [letter-spacing:-0.02em]" id="grr-h2-template--28561294557472__gro_results_rail_mNTxqD">Realistic Treatments and Results:</h2>
            <p className="grr__intro max-w-[40em]">Artistic Hair Transplant Centre is a hair restoration clinic chosen by over 15,000 Australians across the country, and if you are not right for a hair transplant, we will tell you, without any pushy sales. We support you every step of the way to help you achieve realistic and natural-looking results:</p>
          </div>
        </div>
        <p className="grr__comply gap-[10px] max-w-[74em]"><svg className="grr__comply-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg><span>{"\n          "}<strong>Individual results vary.</strong> Unretouched photos of Artistic Hair Transplant Centre patients, shown with written consent. Results relate to each individual and may not reflect your own. Procedures carry risk. Patient numbers based on Artistic Hair Transplant Centre' internal data across Australia and NZ, 2014 to 2025.</span></p>
        <div className="grr__controls [@media_screen_and_(min-width:768px)]:justify-between">
          <div className="grr__pills gap-[8px] [scrollbar-width:none] [@media_screen_and_(min-width:768px)]:flex-wrap" role="group" aria-label="Filter results by hair loss pattern"><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [letter-spacing:0px]" type="button" data-filter="all" aria-pressed="true">All results</button><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [letter-spacing:0px]" type="button" data-filter="receding" aria-pressed="false">Receding</button><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [letter-spacing:0px]" type="button" data-filter="thinning" aria-pressed="false">Thinning</button><button className="grr__pill flex-none min-h-[42px] whitespace-nowrap [letter-spacing:0px]" type="button" data-filter="balding" aria-pressed="false">Balding</button></div>
          <div className="grr__actions gap-[10px]"><a className="grr__cta gap-[10px] justify-center min-h-[48px] normal-case whitespace-nowrap [letter-spacing:0px]" href="/pages/hair-transplant-before-after">See all results<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a><button className="grr__arrow justify-center" type="button" data-dir="-1" aria-label="Scroll results left" disabled><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button className="grr__arrow justify-center" type="button" data-dir="1" aria-label="Scroll results right"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
        </div>
        <div className="grr__rail is-scrollable fade-end">
          <ul className="grr__list [scroll-snap-type:x_mandatory] [scrollbar-width:none]" aria-label="Before and after results">
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/4981f754347d12a6.webp" srcSet="/site-assets/ef123db7e90de3ba.webp 300w, /site-assets/4981f754347d12a6.webp 450w, /site-assets/043a3abd089a9059.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 36, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/50b9589bce3b3da9.webp" srcSet="/site-assets/5384a3d0f6c4e769.webp 300w, /site-assets/50b9589bce3b3da9.webp 450w, /site-assets/062de07f2980c4df.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 36, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">36</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2268</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/485317c43a2183d5.webp" alt="" srcSet="/site-assets/465bbdd6fb80e568.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Muchi Mandishona</strong></a><span>Medical Practitioner - AHPRA No. MED0002186052</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/c2f65905700b80e1.webp" srcSet="/site-assets/8a91e048bc84b807.avif 300w, /site-assets/c2f65905700b80e1.webp 450w, /site-assets/d6ff4b23fd9bf7ad.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 49, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/40827aa8b8ed483a.webp" srcSet="/site-assets/49760f10d5af07b7.webp 300w, /site-assets/40827aa8b8ed483a.webp 450w, /site-assets/c8b6f465fe70e492.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 49, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">49</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3695</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/ea12a63181c5b2d9.avif" alt="" srcSet="/site-assets/ee490524adc9a51e.webp 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Kristy Truong</strong></a><span>Medical Practitioner - AHPRA No. MED0002351485</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="thinning balding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/cf9473a96f40c441.webp" srcSet="/site-assets/82e98ab936add43a.webp 300w, /site-assets/cf9473a96f40c441.webp 450w, /site-assets/3149211f4b1e3500.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/ff470d1ec318934e.webp" srcSet="/site-assets/a1c888a8b981188d.webp 300w, /site-assets/ff470d1ec318934e.webp 450w, /site-assets/d57b4cc1896e08be.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, 9 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 9 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">9 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">46</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3628</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/059f290c7f331506.webp" alt="" srcSet="/site-assets/2acc06fa8a7d1f1f.webp 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Anwar Al-Abedi</strong></a><span>Medical Practitioner - AHPRA No. MED0002571399</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/136980a584bfc2da.webp" srcSet="/site-assets/6372235fe7d8bc93.avif 300w, /site-assets/136980a584bfc2da.webp 450w, /site-assets/6fae2ee038c81361.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/c3174d7c4c0ac51a.webp" srcSet="/site-assets/9ea12bd609b661ee.avif 300w, /site-assets/c3174d7c4c0ac51a.webp 450w, /site-assets/d4356d75f7af148f.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/acea208c63072687.webp" srcSet="/site-assets/ca5f1bcc348326f9.avif 300w, /site-assets/acea208c63072687.webp 450w, /site-assets/8a44b37a3c4fec8a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 26, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/a15745d40b994da7.webp" srcSet="/site-assets/753019200d1b5872.avif 300w, /site-assets/a15745d40b994da7.webp 450w, /site-assets/7f1ce7100415da84.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 26, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">26</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">4500</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/c584e4534d071d93.webp" alt="" srcSet="/site-assets/be65c3b02976aec2.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr David Ballantyne</strong></a><span>Medical Practitioner - AHPRA No. MED0001212633</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/f0014501632faaed.webp" srcSet="/site-assets/07fc14f2c7e55829.avif 300w, /site-assets/f0014501632faaed.webp 450w, /site-assets/d8d73a41070b2317.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 29, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/889e10cacd27433d.avif" srcSet="/site-assets/9b359686be79b53a.avif 300w, /site-assets/889e10cacd27433d.avif 450w, /site-assets/39b1ead108cac2cd.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 29, 14 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 14 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">14 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">29</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/98e205cd7c47290e.webp" alt="" srcSet="/site-assets/6b656cdd56026039.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Diana Phan</strong></a><span>Medical Practitioner - AHPRA No. MED0001202627</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/9a3266ddc81247d6.webp" srcSet="/site-assets/c2f7973cc18fc8db.avif 300w, /site-assets/9a3266ddc81247d6.webp 450w, /site-assets/f02a1cd1732c9f7d.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/abe0515f7676a5b0.avif" srcSet="/site-assets/5b8287113bc9b243.webp 300w, /site-assets/abe0515f7676a5b0.avif 450w, /site-assets/5a0d457aa4a3fd87.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 46, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">46</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2233</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/3c2e9305868e459f.webp" alt="" srcSet="/site-assets/e21678769a7fea2f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Gamze Aksakal</strong></a><span>Medical Practitioner - AHPRA No. MED0002059035</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/ffeb81f558a81b98.avif" srcSet="/site-assets/23dab632d771959e.avif 300w, /site-assets/ffeb81f558a81b98.avif 450w, /site-assets/a37f0f0417b6fb77.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 28, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/a6742ad3318629ac.avif" srcSet="/site-assets/273e1e468d065744.avif 300w, /site-assets/a6742ad3318629ac.avif 450w, /site-assets/12e5bc5c14f50ccf.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 28, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">28</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">4487</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/57954957085c90de.avif" srcSet="/site-assets/9fbed55a0fa6b4f9.avif 300w, /site-assets/57954957085c90de.avif 450w, /site-assets/c52ce52f865c1451.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 30, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/2153d273645dc623.webp" srcSet="/site-assets/6cd31a479e4f7b00.avif 300w, /site-assets/2153d273645dc623.webp 450w, /site-assets/e29c91b4fee6eede.webp 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 30, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">30</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">4152</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/c02ed938d5fac44f.webp" srcSet="/site-assets/0f0232720eaac4b1.avif 300w, /site-assets/c02ed938d5fac44f.webp 450w, /site-assets/11614e4730d3a14c.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/37ab021d4d4dca42.avif" srcSet="/site-assets/43cc387cada36a61.avif 300w, /site-assets/37ab021d4d4dca42.avif 450w, /site-assets/ad1b85171aadc5cb.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="1 year after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 1 year</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">1 year</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2505</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/b61644798e0c70a5.avif" alt="" srcSet="/site-assets/a531aa8d4673ca72.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Leo Chong</strong></a><span>Medical Practitioner - MCNZ No. 75673</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/bfa5cb8485f507bd.webp" srcSet="/site-assets/8050e6f8d298a4d8.webp 300w, /site-assets/bfa5cb8485f507bd.webp 450w, /site-assets/f18ac53162240daf.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/7f8ce7698a3767ec.avif" srcSet="/site-assets/6c4dd12f93d90a6d.webp 300w, /site-assets/7f8ce7698a3767ec.avif 450w, /site-assets/877631661d84a5d9.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2670</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/b61644798e0c70a5.avif" alt="" srcSet="/site-assets/a531aa8d4673ca72.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Leo Chong</strong></a><span>Medical Practitioner - MCNZ No. 75673</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding balding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/4f3a9718cbffc57c.avif" srcSet="/site-assets/e377e7f52223a8a3.avif 300w, /site-assets/4f3a9718cbffc57c.avif 450w, /site-assets/599c2f9ed1201c1a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/86c72a99e2d6eb3b.webp" srcSet="/site-assets/7c062a0e54806b1d.avif 300w, /site-assets/86c72a99e2d6eb3b.webp 450w, /site-assets/a3aa30ea914b55a4.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3,674</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Balding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" srcSet="/site-assets/f0ebb17f8503135f.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Adam Cho</strong></a><span>Medical Practitioner - AHPRA No. MED0001200342</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/3429a2b4a668513d.webp" srcSet="/site-assets/072c1dae929a3bc2.avif 300w, /site-assets/3429a2b4a668513d.webp 450w, /site-assets/ed162a853fbcc61a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 51, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/170d94b04f0dff1e.avif" srcSet="/site-assets/b5b372ee25ca669e.avif 300w, /site-assets/170d94b04f0dff1e.avif 450w, /site-assets/ea0b040740f83080.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 51, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">51</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1,826</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/f13b974d61094823.webp" alt="" srcSet="/site-assets/0b7207ee23eb3372.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Hisham Khalid</strong></a><span>Medical Practitioner - AHPRA No. MED0002551412</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/9dc571a91e21db51.webp" srcSet="/site-assets/042599b20607db16.webp 300w, /site-assets/9dc571a91e21db51.webp 450w, /site-assets/2b415efd17a39887.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 37, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/98363f816d0c811e.webp" srcSet="/site-assets/ab87b4c7e1b9189a.avif 300w, /site-assets/98363f816d0c811e.webp 450w, /site-assets/29cd0ec2bab9020a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 37, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">37</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">3474</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/485317c43a2183d5.webp" alt="" srcSet="/site-assets/465bbdd6fb80e568.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Muchi Mandishona</strong></a><span>Medical Practitioner - AHPRA No. MED0002186052</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/96ac64fc11f449cf.webp" srcSet="/site-assets/eda50191e31d38ea.avif 300w, /site-assets/96ac64fc11f449cf.webp 450w, /site-assets/7ce0a012b8405501.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/b2eab2e9856d517e.webp" srcSet="/site-assets/3e3a528ce4390d31.avif 300w, /site-assets/b2eab2e9856d517e.webp 450w, /site-assets/2cf6d2881cf1d8f3.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1991</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/059f290c7f331506.webp" alt="" srcSet="/site-assets/2acc06fa8a7d1f1f.webp 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Anwar Al-Abedi</strong></a><span>Medical Practitioner - AHPRA No. MED0002571399</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/cb5ee364ede3fceb.webp" srcSet="/site-assets/7b381b48c3e44c1b.avif 300w, /site-assets/cb5ee364ede3fceb.webp 450w, /site-assets/4d4951193ae31115.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 41, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/eeff8b2922266b68.avif" srcSet="/site-assets/de9526e137664324.avif 300w, /site-assets/eeff8b2922266b68.avif 450w, /site-assets/14284da724e2c162.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 41, 10 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 10 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">10 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">41</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1511</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/c584e4534d071d93.webp" alt="" srcSet="/site-assets/be65c3b02976aec2.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr David Ballantyne</strong></a><span>Medical Practitioner - AHPRA No. MED0001212633</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/25c1d196fa7076c6.webp" srcSet="/site-assets/5486e4e28f20af65.webp 300w, /site-assets/25c1d196fa7076c6.webp 450w, /site-assets/cb23d6be80cbd63f.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 35, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/023c0a305328fc48.avif" srcSet="/site-assets/d7b6cbf9defacb81.webp 300w, /site-assets/023c0a305328fc48.avif 450w, /site-assets/a4ba0c446a4a563a.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 35, 12 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 12 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">12 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">35</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">2,778</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/f13b974d61094823.webp" alt="" srcSet="/site-assets/0b7207ee23eb3372.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Hisham Khalid</strong></a><span>Medical Practitioner - AHPRA No. MED0002551412</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
            <li className="grr__card [scroll-snap-align:start]" data-cats="receding thinning">
              <div className="grr__pair gap-[3px]">
                <figure className="grr__img"><img src="/site-assets/45393072bb7a8771.avif" srcSet="/site-assets/0da96af2648636ad.avif 300w, /site-assets/45393072bb7a8771.avif 450w, /site-assets/94dc21eff1e8c6a5.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 40, before hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">Before</span></figure>
                <figure className="grr__img"><img src="/site-assets/31d2595fb065c3f9.avif" srcSet="/site-assets/0cc617a288153134.webp 300w, /site-assets/31d2595fb065c3f9.avif 450w, /site-assets/96c4569a0b554937.avif 600w" sizes="(min-width: 768px) 186px, 42vw" alt="Age 40, 6 months after hair restoration" width="450" height="600" loading="lazy" decoding="async" /><span className="grr__label grr__label--after min-h-[26px] uppercase whitespace-nowrap [letter-spacing:0.06em]">After · 6 months</span></figure>
              </div>
              <div className="grr__body flex-auto flex-col gap-[14px]">
                <dl className="grr__specs gap-[10px]">
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Time since</dt>
                    <dd className="text-ellipsis">6 months</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Age</dt>
                    <dd className="text-ellipsis">40</dd>
                  </div>
                  <div className="grr__spec flex-col gap-[2px] [min-width:0px]">
                    <dt className="uppercase [letter-spacing:0.08em]">Grafts</dt>
                    <dd className="text-ellipsis">1536</dd>
                  </div>
                </dl>
                <ul className="grr__tags flex-wrap gap-[6px]">
                  <li className="min-h-[26px]">Receding</li>
                  <li className="min-h-[26px]">Thinning</li>
                  <li className="min-h-[26px]">Hair transplant</li>
                </ul>
                <div className="grr__doc gap-[10px]"><span className="grr__face flex-none justify-center" aria-hidden="true"><img src="/site-assets/485317c43a2183d5.webp" alt="" srcSet="/site-assets/465bbdd6fb80e568.avif 38w" width="38" height="38" loading="lazy" decoding="async" />{"\n"}</span><span className="grr__docname flex-col [gap:1px] [min-width:0px]"><a className="grr__doclink" href="/pages/personal-assessment"><strong>Dr Muchi Mandishona</strong></a><span>Medical Practitioner - AHPRA No. MED0002186052</span></span></div>
                <div className="grr__disc">
                  <p>Results vary between individuals. All procedures carry risk.</p>
                </div>
              </div>
            </li>
          </ul>
          <p className="grr__count gap-[8px] justify-center" aria-live="polite">1 of 18 <span>Swipe to see more</span></p>
          <p className="grr__empty" hidden>No results match this filter yet. Choose another pattern or see all results.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionArtisticTeamPreview() {
  const team = [
    { name: "Dr Mercy Makana Ndege", role: "Consultant Plastic, Reconstructive & Aesthetic Surgeon", image: "https://static.wixstatic.com/media/949d69_25c7c0f46b914221a3fe6f5e65416c50~mv2.jpg/v1/crop/x_0%2Cy_15%2Cw_969%2Ch_1292/fill/w_500%2Ch_600%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_6525%5B1%5D_edited_edited.jpg" },
    { name: "Dr Abhishek Malviya", role: "Dermatologist / Hair Trichologist · MBBS, MD", image: "https://static.wixstatic.com/media/949d69_00df8f78fce74a7bb91c92287171f4a4~mv2.png/v1/fill/w_500%2Ch_500%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Dor%2C%201_edited_edited_edited.png" },
    { name: "Jared H. Babu", role: "Lead Trichologist / Micropigmentologist · Founder", image: "https://static.wixstatic.com/media/949d69_8db7be3ad92d4ee79f009c606000fb45~mv2.jpg/v1/fill/w_500%2Ch_600%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_0444_edited_edited.jpg" },
    { name: "Grace Gitau", role: "Hair Trichologist", image: "https://static.wixstatic.com/media/949d69_42d0c7558971430aa78ab0b7fd4c5f79~mv2.jpeg/v1/fill/w_500%2Ch_600%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_0466.jpeg" },
  ];

  return (
    <section className="shopify-section">
      <div className="section section-full">
        <section className="gdd artistic-team-preview [max-width:100vw]" aria-labelledby="artistic-team-preview-heading">
          <div className="gdd__wrap max-w-[1240px]">
            <div className="gdd__head flex-col gap-[14px] max-w-[46rem]">
              <span className="gdd__eyebrow uppercase [letter-spacing:0.08em]">Artistic Hair Transplant Centre · Nairobi</span>
              <h2 className="gdd__h2 normal-case text-balance [letter-spacing:-0.02em]" id="artistic-team-preview-heading">Meet our team</h2>
              <p className="gdd__lead">Meet the specialists behind Artistic Clinic’s FUE, scalp micropigmentation and hair restoration care.</p>
            </div>
            <ul className="gdd__cards flex-1">
              {team.map((member) => (
                <li className="[min-width:0px]" key={member.name}>
                  <article className="gdd__card">
                    <div className="gdd__img"><img src={member.image} alt={member.name} loading="lazy" decoding="async" /></div>
                    <div className="gdd__body flex-1 flex-col">
                      <span className="gdd__role uppercase [letter-spacing:0.08em]">Artistic Clinic team</span>
                      <h3 className="normal-case [letter-spacing:-0.01em]">{member.name}</h3>
                      <p className="gdd__reg">{member.role}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
            <a className="gdd__clinic-link [text-underline-offset:4px]" href="/pages/our-medical-team">Meet the full team</a>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionOurServices() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_qrw3F6">
      <div className="section section-full">
        <section className="gsv [max-width:100vw]" id="our-services" aria-labelledby="gsv-h2">
          <div className="gsv__wrap flex-col gap-[clamp(28px,3.5vw,40px)] max-w-[1240px]">
            <div className="gsv__head flex-wrap justify-between [gap:14px_48px]">
              <div className="gsv__titles flex-col gap-[10px]">
                <span className="gsv__eyebrow gap-[8px]">Options for every stage of hair loss</span>
                <h2 className="gsv__h2 [letter-spacing:-0.02em]" id="gsv-h2">Our Services</h2>
              </div>
            <p className="gsv__intro max-w-[30em]">Explore hair restoration treatments available at Artistic Hair Transplant Centre in Nairobi:</p>
            </div>
            <ul className="gsv__grid [@media(max-width:640px)]:[scroll-padding:0px_24px] [@media(max-width:640px)]:[scroll-snap-type:x_mandatory] [@media(max-width:640px)]:[scrollbar-width:none]">
              <li id="fue" className="gsv__card gsv__card--ht isolate justify-end [min-width:0px] [@media(max-width:640px)]:[scroll-snap-align:start]">
                <div className="gsv__media">
                  <img src="https://static.wixstatic.com/media/949d69_948f998ae7f34a1fb0c9c07c014453c1~mv2.jpg/v1/crop/x_151%2Cy_66%2Cw_446%2Ch_397/fill/w_361%2Ch_317%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/hair%20procedure%20done%20artistic%20clinic.jpg" sizes="(max-width: 640px) 80vw, (max-width: 1060px) 45vw, 290px" alt="FUE hair transplant procedure at Artistic Hair Transplant Centre" width="1000" height="1150" loading="lazy" decoding="async" />
                </div>
                <div className="gsv__body flex-col">
                  <h3 className="gsv__title whitespace-nowrap [letter-spacing:-0.01em]">
                    <a href="/pages/hair-transplant-costs">FUE Hair Transplant</a>
                  </h3>
                  <p className="gsv__text [@media(hover:none),(pointer:coarse)]:[-webkit-box-orient:vertical] [@media(hover:none),(pointer:coarse)]:[-webkit-line-clamp:2]">FUE hair restoration planned around your pattern of hair loss and personal goals.</p>
                  <span className="gsv__go justify-center [backdrop-filter:blur(8px)]" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </li>
              <li id="smp" className="gsv__card isolate justify-end [min-width:0px] [@media(max-width:640px)]:[scroll-snap-align:start]">
                <div className="gsv__media">
                  <img src="https://static.wixstatic.com/media/949d69_c918538ab48441ffa497f73d9f2681ff~mv2_d_3024_4032_s_4_2.jpg/v1/fill/w_319%2Ch_318%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/20170907_134431.jpg" sizes="(max-width: 640px) 80vw, (max-width: 1060px) 45vw, 290px" alt="Scalp micropigmentation treatment at Artistic Hair Transplant Centre" width="700" height="440" loading="lazy" decoding="async" />
                </div>
                <div className="gsv__body flex-col">
                  <h3 className="gsv__title whitespace-nowrap [letter-spacing:-0.01em]">
                    <a href="/pages/personal-assessment?interest=smp">Scalp Micropigmentation</a>
                  </h3>
                  <p className="gsv__text [@media(hover:none),(pointer:coarse)]:[-webkit-box-orient:vertical] [@media(hover:none),(pointer:coarse)]:[-webkit-line-clamp:2]">A non-surgical option that creates the look of fuller hair with carefully placed pigment.</p>
                  <span className="gsv__go justify-center [backdrop-filter:blur(8px)]" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </li>
              <li id="prp" className="gsv__card isolate justify-end [min-width:0px] [@media(max-width:640px)]:[scroll-snap-align:start]">
                <div className="gsv__media">
                  <img src="https://static.wixstatic.com/media/949d69_4f713082e0af468abd2199729aa7ca8f~mv2.jpg/v1/crop/x_0%2Cy_184%2Cw_1536%2Ch_1526/fill/w_370%2Ch_368%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/PRP%202.jpg" sizes="(max-width: 640px) 80vw, (max-width: 1060px) 45vw, 290px" alt="PRP treatment at Artistic Hair Transplant Centre" width="700" height="440" loading="lazy" decoding="async" />
                </div>
                <div className="gsv__body flex-col">
                  <h3 className="gsv__title whitespace-nowrap [letter-spacing:-0.01em]">
                    <a href="/pages/personal-assessment?interest=prp">PRP Hair Treatment</a>
                  </h3>
                  <p className="gsv__text [@media(hover:none),(pointer:coarse)]:[-webkit-box-orient:vertical] [@media(hover:none),(pointer:coarse)]:[-webkit-line-clamp:2]">Ask our team about PRP treatment and whether it may suit your hair restoration plan.</p>
                  <span className="gsv__go justify-center [backdrop-filter:blur(8px)]" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </li>
              <li className="gsv__card isolate justify-end [min-width:0px] [@media(max-width:640px)]:[scroll-snap-align:start]">
                <div className="gsv__media">
                  <img src="https://static.wixstatic.com/media/949d69_5770681139f7471c8db60bb65c5a910e~mv2.jpg/v1/fill/w_300%2Ch_399%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/949d69_5770681139f7471c8db60bb65c5a910e~mv2.jpg" sizes="(max-width: 640px) 80vw, (max-width: 1060px) 45vw, 290px" alt="Hair restoration patient results from Artistic Hair Transplant Centre" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                <div className="gsv__body flex-col">
                  <h3 className="gsv__title whitespace-nowrap [letter-spacing:-0.01em]">
                    <a href="/pages/hair-transplant-before-after#patient-videos">Patient Videos</a>
                  </h3>
                  <p className="gsv__text [@media(hover:none),(pointer:coarse)]:[-webkit-box-orient:vertical] [@media(hover:none),(pointer:coarse)]:[-webkit-line-clamp:2]">Watch patient stories and learn more about hair transplant procedures in Nairobi.</p>
                  <span className="gsv__go justify-center [backdrop-filter:blur(8px)]" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionGroClinicsMission() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_RmxVDW">
      <div className="section section-full">
        <section className="gms [max-width:100vw]" id="about-us" aria-labelledby="gms-h2">
          <div className="gms__wrap flex-wrap max-w-[1240px]">
            <div className="gms__copy flex-[1_1_440px] flex-col gap-[18px] [min-width:0px]">
              <h2 className="gms__h2 text-balance [letter-spacing:-0.02em]" id="gms-h2">About Artistic Hair Transplant Centre</h2>
              <figure className="gms__quote">
                <blockquote>“Every client is unique. We take time to understand your goals and guide you through suitable hair restoration options.”</blockquote>
                <figcaption className="gap-[10px]">
                  <span className="gms__qav flex-none justify-center" aria-hidden="true">M</span>
                  <span><strong>Artistic Clinic</strong> Nairobi, Kenya</span>
                </figcaption>
              </figure>
              <p className="gms__p">Artistic Hair Transplant Centre offers personalised hair restoration care, including FUE hair transplants, scalp micropigmentation and PRP treatment. Our team will discuss your goals and explain the options available to you.</p>
            </div>
            <div className="flex-[1.1_1_440px] [min-width:0px]">
              <div className="gms__frame">
                {isVideoPlaying ? <iframe style={{ width: "100%", aspectRatio: "16 / 9", border: 0, borderRadius: "26px" }} src="https://www.youtube-nocookie.com/embed/l8-zbqBpvMs?autoplay=1&rel=0" title="The BEST Black-Afro Hair Transplant in the WORLD! | COOPSCORNER" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button className="gms__play" type="button" onClick={() => setIsVideoPlaying(true)} aria-label="Play Artistic Clinic patient video"><img src="https://i.ytimg.com/vi/l8-zbqBpvMs/hqdefault.jpg" alt="Patient story video from Artistic Hair Transplant Centre" width="1000" height="563" loading="lazy" decoding="async" /><span className="gms__btn justify-center" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="#161433"><path d="M8 5.5v13l11-6.5z" /></svg></span><span className="gms__cap flex-col gap-[2px]" aria-hidden="true"><strong>Hair restoration patient story</strong><span>Artistic Hair Transplant Centre</span></span></button>}
              </div>
            </div>
            <div className="gms__care flex-[1_1_100%] flex-col gap-[14px]">
              <p className="gms__lead uppercase [letter-spacing:0.12em]">Our comprehensive level of care includes:</p>
              <ul className="gms__list">
                <li className="gap-[10px]"><span className="gms__tick flex-none justify-center" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>A free, no-commitment 15-minute initial discovery call</li>
                <li className="gap-[10px]"><span className="gms__tick flex-none justify-center" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Tailored treatment plans built around your hair, scalp health and goals</li>
                <li className="gap-[10px]"><span className="gms__tick flex-none justify-center" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Scalp assessment and careful donor area preservation</li>
                <li className="gap-[10px]"><span className="gms__tick flex-none justify-center" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>Follow-up care for up to 18 months, with dedicated out-of-hours support</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionMeetTheDoctorsAt() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_Jimexg">
      <div className="section section-full">
        <section className="gdx [max-width:100vw]" id="our-doctors" aria-labelledby="gdx-h2">
          <div className="gdx__wrap flex-col max-w-[1240px]">
            <div className="gdx__top flex-wrap [gap:36px_64px]">
              <div className="gdx__copy flex-[1_1_420px] flex-col gap-[16px] justify-center [min-width:0px] [@media(max-width:760px)]:[order:1]"><h2 className="gdx__h2 text-balance [letter-spacing:-0.02em]" id="gdx-h2">Meet the Doctors at Artistic Hair Transplant Centre Australia</h2><p>Our hair transplant doctors have medical training and extensive experience in hair transplantation and cosmetic procedures. Every Artistic Hair Transplant Centre doctor is registered with the Australian Health Practitioner Regulation Agency (AHPRA), with relevant medical qualifications, registration and/or relevant postgraduate training.</p><p className="gdx__more-copy" id="gdx-more">The team is led by Dr <a href="/pages/personal-assessment">Adam Cho</a> (MED0001200342), a Fellow of the Faculty of Medicine of the Australasian College of Cosmetic Procedure. He brings more than a decade of experience in clinical governance, risk management and medical leadership.</p><button className="gdx__toggle self-start gap-[8px] min-h-[40px] [letter-spacing:0px] [text-underline-offset:6px]" type="button" aria-expanded="false" aria-controls="gdx-more"><span>Read more</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button><a className="gdx__cta self-start min-h-[56px] normal-case [letter-spacing:0px] [@media(max-width:760px)]:justify-center [@media(max-width:760px)]:whitespace-nowrap" href="/pages/personal-assessment">Book a free 15-minute discovery call<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a></div>
              <div className="gdx__card [min-width:0px] [@media(max-width:760px)]:[order:3]" aria-live="polite">
                <article className="gdx__panel is-active" style={{ opacity: "1" }} role="tabpanel" id="gdx-p-adam" aria-labelledby="gdx-t-adam">
                  <div className="gdx__photo">
                    <img src="/site-assets/cbbf2b4c98ef8a17.webp" srcSet="/site-assets/4e505c568a3909d0.avif 400w, /site-assets/cbbf2b4c98ef8a17.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Adam Cho, Medical Director, Artistic Hair Transplant Centre Sydney" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--accent gap-[6px] min-h-[28px] [letter-spacing:0.02em]">Medical Director</span>
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0001200342</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Adam Cho</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Medical Director</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Sydney</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MBBS 2008, FFMACCS 2019</p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Artistic Clinic's Medical Director since 2019 and a Fellow of the Faculty of Medicine of the Australasian College of Cosmetic Procedure. Dr Cho has a special interest in complex cases, including revision transplants and limited donor hair, and plans every case with the view that donor hair is finite.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Adam Cho's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-anwar" aria-labelledby="gdx-t-anwar">
                  <div className="gdx__photo">
                    <img src="/site-assets/3fae259523501914.webp" srcSet="/site-assets/64169038473fb51c.avif 400w, /site-assets/3fae259523501914.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Anwar Al-Abedi, Hair Transplant Doctor, Artistic Hair Transplant Centre Sydney" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002571399</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Anwar Al-Abedi</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Sydney</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">BMedSc 2016, MD 2021</p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Al-Abedi completed hair restoration training in the United States through a program endorsed by the International Society of Hair Restoration Procedure (ISHRS), as well as Artistic Clinic's own academy program. He focuses on personalised care and natural-looking results.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Anwar Al-Abedi's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-diana" aria-labelledby="gdx-t-diana">
                  <div className="gdx__photo">
                    <img src="/site-assets/268ceeb0b4965caf.avif" srcSet="/site-assets/a92cb748ac6ba73f.avif 400w, /site-assets/268ceeb0b4965caf.avif 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Diana Phan, Hair Transplant Doctor, Artistic Hair Transplant Centre Melbourne" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0001202627</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Diana Phan</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Melbourne</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Phan works in hair restoration and non-surgical cosmetic procedures, with a particular focus on assessment and design. She is trained in FUE and takes a meticulous approach to placing each follicle so it blends with existing hair.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Diana Phan's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-gamze" aria-labelledby="gdx-t-gamze">
                  <div className="gdx__photo">
                    <img src="/site-assets/657f2e71c6b94108.webp" srcSet="/site-assets/34300bc3bbd22036.webp 400w, /site-assets/657f2e71c6b94108.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Gamze Aksakal, Hair Transplant Doctor, Artistic Hair Transplant Centre Brisbane" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002059035</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Gamze Aksakal</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Brisbane</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">BA 2013, BSc 2013, MD 2016, MSurg 2018</p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Gamze holds a medical degree from The University of Melbourne and a Master of Procedure from The University of Sydney. Over eight years she has worked across plastic, general, orthopaedic, paediatric and urology units, with a special interest in procedural medicine.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Gamze Aksakal's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-hisham" aria-labelledby="gdx-t-hisham">
                  <div className="gdx__photo">
                    <img src="/site-assets/83b00530204bf05f.webp" srcSet="/site-assets/15a2dd385acdfaf5.webp 400w, /site-assets/83b00530204bf05f.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Hisham Khalid, Hair Transplant Doctor, Artistic Hair Transplant Centre Brisbane" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002551412</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Hisham Khalid</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Brisbane</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Khalid's background spans orthopaedics, plastics and reconstructive procedure. Every plan starts with a careful assessment of the donor area, and he designs hairlines with future hair loss in mind so they still look natural years later.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Hisham Khalid's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-david" aria-labelledby="gdx-t-david">
                  <div className="gdx__photo">
                    <img src="/site-assets/7756cd67801ade8a.webp" srcSet="/site-assets/58eb43f36d562089.avif 400w, /site-assets/7756cd67801ade8a.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr David Ballantyne, Hair Transplant Doctor, Artistic Hair Transplant Centre Gold Coast" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0001212633</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr David Ballantyne</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Gold Coast</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MBBS, Melbourne University 2008</p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Ballantyne has spent more than five years focused on FUE hair transplants. At the Gold Coast clinic he has a special interest in combining AI analysis and hair metrics with treatment planning.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr David Ballantyne's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-muchi" aria-labelledby="gdx-t-muchi">
                  <div className="gdx__photo">
                    <img src="/site-assets/91c6b20d160bd61c.webp" srcSet="/site-assets/260792382409934d.webp 400w, /site-assets/91c6b20d160bd61c.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Muchi Mandishona, Hair Transplant Doctor, Artistic Hair Transplant Centre Perth" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--accent gap-[6px] min-h-[28px] [letter-spacing:0.02em]">ISHRS member</span>
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002186052</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Muchi Mandishona</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Perth</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Muchi trained in the United Kingdom and has worked across Australia, the UK, UAE, India and South America. He is a substantive member of the International Society of Hair Restoration Procedure and is trained in Artistic Clinic's PFP technique.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Muchi Mandishona's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-leo" aria-labelledby="gdx-t-leo">
                  <div className="gdx__photo">
                    <img src="/site-assets/dfcc9a04c835c446.avif" srcSet="/site-assets/6f1993e8eee3113c.avif 400w, /site-assets/dfcc9a04c835c446.avif 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Leo Chong, Hair Transplant Doctor, Artistic Hair Transplant Centre Auckland" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>MCNZ 75673</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Leo Chong</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Auckland</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MBChB 2017</p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Chong graduated from the University of Auckland and brings a background in orthopaedics and trauma care. Since joining Artistic Clinic in 2024 he has focused on natural hairline design and clear, transparent information for every patient.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Leo Chong's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-jack" aria-labelledby="gdx-t-jack">
                  <div className="gdx__photo">
                    <img src="/site-assets/91491ab5d2027a0e.webp" srcSet="/site-assets/affb2092591f9982.avif 400w, /site-assets/91491ab5d2027a0e.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Jack Yeoman, Hair Transplant Doctor, Artistic Hair Transplant Centre Auckland" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>MCNZ 89436</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Jack Yeoman</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Auckland</span>
                    </p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Yeoman has a special interest in hair restoration and male aesthetics, with FUE training in New Zealand and internationally. His approach centres on careful planning and natural-looking outcomes for each person.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Jack Yeoman's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
                <article className="gdx__panel" role="tabpanel" id="gdx-p-kristy" aria-labelledby="gdx-t-kristy">
                  <div className="gdx__photo">
                    <img src="/site-assets/afd918445c042716.webp" srcSet="/site-assets/a8dbddbed9d31ff8.webp 400w, /site-assets/afd918445c042716.webp 640w" sizes="(max-width: 760px) 36vw, 190px" alt="Dr Kristy Truong, Hair Transplant Doctor, Artistic Hair Transplant Centre" width="640" height="640" loading="lazy" decoding="async" />
                  </div>
                  <div className="gdx__head flex-col gap-[8px] [min-width:0px]">
                    <div className="gdx__chips flex-wrap gap-[6px]">
                      <span className="gdx__chip gdx__chip--reg gap-[6px] min-h-[28px] [letter-spacing:0.02em]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA MED0002351485</span>
                    </div>
                    <h3 className="gdx__name [letter-spacing:-0.02em]">Dr Kristy Truong</h3>
                    <p className="gdx__meta flex-wrap gap-[8px]">
                      <span>Hair Transplant Doctor</span>
                      <span className="gdx__dot" aria-hidden="true" />
                      <span className="gdx__where gap-[5px]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Visiting doctor</span>
                    </p>
                    <p className="gdx__quals [letter-spacing:0.02em]">MD, Georgetown University 2012</p>
                  </div>
                  <div className="gdx__about flex-col gap-[6px]">
                    <p className="gdx__bio">Dr Truong completed residency training in Otolaryngology, Head and Neck Procedure and fellowship training in Facial Plastic and Reconstructive Procedure in the United States. Her focus includes hair and brow transplants and hairline lowering.</p>
                    <a className="gdx__link self-start gap-[8px] min-h-[44px]" href="/pages/personal-assessment">View Dr Kristy Truong's profile<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                  </div>
                </article>
              </div>
            </div>
            <div className="gdx__picker flex-col gap-[16px] [@media(max-width:760px)]:[order:2]">
              <div className="gdx__pickhead flex-wrap justify-between [gap:12px_24px]">
                <span className="gdx__label" id="gdx-label">Meet your doctor</span>
                <div className="gdx__pills gap-[8px] [@media(max-width:760px)]:[scrollbar-width:none]" role="group" aria-label="Filter doctors by clinic">
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="all" aria-pressed="true">All doctors</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="sydney" aria-pressed="false">Sydney</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="melbourne" aria-pressed="false">Melbourne</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="brisbane" aria-pressed="false">Brisbane</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="gold-coast" aria-pressed="false">Gold Coast</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="perth" aria-pressed="false">Perth</button>
                  <button className="gdx__pill min-h-[40px] whitespace-nowrap [letter-spacing:0px] [@media(max-width:760px)]:flex-none" type="button" data-filter="auckland" aria-pressed="false">Auckland</button>
                </div>
              </div>
              <div className="gdx__rail is-scrollable fade-end">
                <ul className="gdx__tiles flex-nowrap scroll-smooth [scroll-snap-type:x] [scrollbar-width:none]" role="tablist" aria-labelledby="gdx-label">
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all sydney">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-adam" aria-controls="gdx-p-adam" aria-selected="true" tabIndex={0}>{"\n              "}<span className="gdx__face"><img src="/site-assets/1a5e563751021568.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Adam Cho</span>{"\n              "}<span className="gdx__tclinic">Sydney</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all sydney">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-anwar" aria-controls="gdx-p-anwar" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/54fca2a0e47a3f55.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Anwar Al-Abedi</span>{"\n              "}<span className="gdx__tclinic">Sydney</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all melbourne">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-diana" aria-controls="gdx-p-diana" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/33929f7a1331d187.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Diana Phan</span>{"\n              "}<span className="gdx__tclinic">Melbourne</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all brisbane">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-gamze" aria-controls="gdx-p-gamze" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/4b53a670e50a72b9.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Gamze Aksakal</span>{"\n              "}<span className="gdx__tclinic">Brisbane</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all brisbane">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-hisham" aria-controls="gdx-p-hisham" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/d800e3084c85abff.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Hisham Khalid</span>{"\n              "}<span className="gdx__tclinic">Brisbane</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all gold-coast">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-david" aria-controls="gdx-p-david" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/e7a5e9897b2b163a.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr David Ballantyne</span>{"\n              "}<span className="gdx__tclinic">Gold Coast</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all perth">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-muchi" aria-controls="gdx-p-muchi" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/bc06ea30238fd5a6.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Muchi Mandishona</span>{"\n              "}<span className="gdx__tclinic">Perth</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all auckland">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-leo" aria-controls="gdx-p-leo" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/b3886ff922411970.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Leo Chong</span>{"\n              "}<span className="gdx__tclinic">Auckland</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all auckland">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-jack" aria-controls="gdx-p-jack" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/0f24693bb1efd7a5.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Jack Yeoman</span>{"\n              "}<span className="gdx__tclinic">Auckland</span>{"\n            "}</button>
                  </li>
                  <li className="[scroll-snap-align:start]" role="presentation" data-cats="all visiting">
                    <button className="gdx__tile flex-col gap-[8px] [letter-spacing:0px]" type="button" role="tab" id="gdx-t-kristy" aria-controls="gdx-p-kristy" aria-selected="false" tabIndex={-1}>{"\n              "}<span className="gdx__face"><img src="/site-assets/74609ccb29cd675e.avif" alt="" width="72" height="72" loading="lazy" decoding="async" /></span>{"\n              "}<span className="gdx__tname">Dr Kristy Truong</span>{"\n              "}<span className="gdx__tclinic">Visiting doctor</span>{"\n            "}</button>
                  </li>
                </ul>
              </div>
              <div className="gdx__foot gap-[16px] justify-between">
                <a className="gdx__more self-start" href="/pages/our-medical-team">Meet the full medical team</a>
                <div className="gdx__arrows gap-[8px]"><button className="gdx__arrow justify-center" type="button" data-dir="-1" aria-label="Scroll doctors left" disabled><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button className="gdx__arrow justify-center" type="button" data-dir="1" aria-label="Scroll doctors right"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSection() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_PqBWBB">
      <div className="section section-full">
        <section className="gcr [max-width:100vw]" id="your-care" aria-label="Your care at Artistic Hair Transplant Centre">
          <div className="gcr__wrap max-w-[1240px]">
            <div className="gcr__grid">
              <div className="gcr__side flex-col gap-[18px] [min-width:0px]">
                <span className="gcr__eyebrow gap-[8px]">Your care at Artistic Clinic, step by step</span>
                <ul className="gcr__tabs flex-col gap-[4px]" role="tablist" aria-label="Topics">
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-training" aria-controls="gcr-p-training" aria-selected="true" tabIndex={0}>
                      <span className="gcr__tn flex-none">01</span>
                      <span>Artistic Clinic Internal Training</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-hairline" aria-controls="gcr-p-hairline" aria-selected="false" tabIndex={-1}>
                      <span className="gcr__tn flex-none">02</span>
                      <span>Natural-looking hairline</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-scarring" aria-controls="gcr-p-scarring" aria-selected="false" tabIndex={-1}>
                      <span className="gcr__tn flex-none">03</span>
                      <span>Minimal scarring</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-aftercare" aria-controls="gcr-p-aftercare" aria-selected="false" tabIndex={-1}>
                      <span className="gcr__tn flex-none">04</span>
                      <span>Ongoing aftercare</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-response" aria-controls="gcr-p-response" aria-selected="false" tabIndex={-1}>
                      <span className="gcr__tn flex-none">05</span>
                      <span>Response times</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-day" aria-controls="gcr-p-day" aria-selected="false" tabIndex={-1}>
                      <span className="gcr__tn flex-none">06</span>
                      <span>Day of your procedure</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gcr__tab gap-[12px] min-h-[46px] [letter-spacing:0px]" type="button" role="tab" id="gcr-t-recovery" aria-controls="gcr-p-recovery" aria-selected="false" tabIndex={-1}>
                      <span className="gcr__tn flex-none">07</span>
                      <span>Recovery and shock loss</span>
                    </button>
                  </li>
                </ul>
                <a className="gcr__cta gap-[14px] justify-between min-h-[52px] text-left normal-case [letter-spacing:0px]" href="/pages/personal-assessment">
                  <span>Book a free 15-minute discovery call</span>
                  <span className="gcr__arr flex-none justify-center" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
              <div className="gcr__panels [min-width:0px] [scroll-margin-top:var(--gcr-sticky)] [@media(max-width:860px)]:flex-col [@media(max-width:860px)]:gap-[10px]">
                <div className="gcr__panel is-active is-open" style={{ opacity: "1" }} role="tabpanel" id="gcr-p-training" aria-labelledby="gcr-t-training">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="true" aria-controls="gcr-b-training">
                    <span className="gcr__tn flex-none">01</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Artistic Clinic Internal Training</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-training">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">Artistic Clinic Internal Training</h3>
                    <div className="gcr__split flex-wrap [gap:22px_32px]">
                      <div className="gcr__col flex-[1.3_1_320px] flex-col gap-[14px] [min-width:0px]">
                        <p>Last year, Artistic Clinic invested more than $500,000 in training, research and development, reflecting our commitment to continually investing in our expertise and standards of care.</p>
                        <p>Our hair transplant doctors and support nurses also receive internal training in our Precise Follicle Placement (PFP) technique, a refinement of Follicular Unit Extraction (FUE). This approach is designed to support natural-looking hair density, follicle angles and growth direction through three key principles:</p>
                      </div>
                      <figure className="gcr__fig [min-width:0px]" style={{ aspectRatio: "4 / 3.4" }}>
                        <img src="/site-assets/cad69cc386a043f8.webp" srcSet="/site-assets/c21783d558e4db60.webp 450w, /site-assets/cad69cc386a043f8.webp 700w, /site-assets/e1563a4887537fe3.webp 900w" sizes="(max-width: 860px) 100vw, 340px" alt="Follicles being placed with an implanter during a Artistic Hair Transplant Centre procedure" width="700" height="600" loading="lazy" decoding="async" />
                      </figure>
                    </div>
                    <ul className="gcr__principles">
                      <li>
                        <p><strong>Precise Follicle Placement:</strong> Each graft is placed individually using single and multi-implanters, allowing the angle, depth and direction of each follicle to be carefully controlled.</p>
                      </li>
                      <li>
                        <p><strong>Donor Area Preservation:</strong> We use a refined extraction punch to remove grafts while aiming to minimise the impact on surrounding tissue. This approach is intended to help preserve the donor area for potential future procedures.</p>
                      </li>
                      <li>
                        <p><strong>Careful Planning:</strong> We plan hairlines with long-term hair loss patterns in mind, helping to guide decisions that consider how hair loss may progress over time.</p>
                      </li>
                    </ul>
                    <p>Training in the PFP technique supports a consistent approach to care, with guidance and support before, during and after your procedure.</p>
                    <p className="gcr__disc">PFP is Artistic Clinic's internal method under the broader FUE category and may not lead to different clinical outcomes. Results vary from person to person.</p>
                  </div>
                </div>
                <div className="gcr__panel" role="tabpanel" id="gcr-p-hairline" aria-labelledby="gcr-t-hairline">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="false" aria-controls="gcr-b-hairline">
                    <span className="gcr__tn flex-none">02</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Natural-looking hairline</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-hairline">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">Our Approach to Creating A Natural-looking Hairline</h3>
                    <div className="gcr__split flex-wrap [gap:22px_32px]">
                      <div className="gcr__col flex-[1.3_1_320px] flex-col gap-[14px] [min-width:0px]">
                        <p>We know how important the new hairline is. That’s why all hairlines are planned by our doctors. Our process in creating a new natural-looking hairline balances a few factors:</p>
                        <ul className="gcr__rows flex-col gap-[10px]">
                          <li className="gap-[12px]">
                            <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="9" />
                                <circle cx="12" cy="12" r="5" />
                                <circle cx="12" cy="12" r="1.5" />
                              </svg>
                            </span>
                            <p><strong>Your hair restoration goals:</strong> You will work collaboratively with your doctor on the hairline you have in mind.</p>
                          </li>
                          <li className="gap-[12px]">
                            <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="9" r="5" />
                                <path d="M5 21c1.5-4 4-6 7-6s5.5 2 7 6" />
                              </svg>
                            </span>
                            <p><strong>Your facial proportions:</strong> Your doctor has the expertise to guide the right hairline to suit your face.</p>
                          </li>
                          <li className="gap-[12px]">
                            <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 17l6-6 4 4 8-8" />
                                <path d="M14 7h7v7" />
                              </svg>
                            </span>
                            <p><strong>Any long-term hair loss:</strong> Your hairline will be designed with your underlying cause in mind to support your long-term hair restoration plan.</p>
                          </li>
                          <li className="gap-[12px]">
                            <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                              </svg>
                            </span>
                            <p><strong>The natural ageing process:</strong> The hairline will be designed with an aim to suit you today and as you age.</p>
                          </li>
                        </ul>
                      </div>
                      <figure className="gcr__fig [min-width:0px]" style={{ aspectRatio: "4 / 4.6" }}>
                        <img src="/site-assets/4764852cada6f4fc.webp" srcSet="/site-assets/d637251af6dc845d.avif 450w, /site-assets/4764852cada6f4fc.webp 700w, /site-assets/ee21a9cf9bba89c0.avif 900w" sizes="(max-width: 860px) 100vw, 340px" alt="Hairline planning at Artistic Hair Transplant Centre" width="700" height="600" loading="lazy" decoding="async" />
                      </figure>
                    </div>
                  </div>
                </div>
                <div className="gcr__panel" role="tabpanel" id="gcr-p-scarring" aria-labelledby="gcr-t-scarring">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="false" aria-controls="gcr-b-scarring">
                    <span className="gcr__tn flex-none">03</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Minimal scarring</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-scarring">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">Designed to Minimise Visible Scarring</h3>
                    <div className="gcr__split flex-wrap [gap:22px_32px]">
                      <div className="gcr__col flex-[1.3_1_320px] flex-col gap-[14px] [min-width:0px]">
                        <p>Our hair transplantation method focuses on single follicular unit extraction and careful placement. We use a refined extraction punch to remove grafts from your donor area with the aim of minimal impact to the surrounding tissue.</p>
                        <p>Every graft is individually placed using single and multi-implanters, allowing us to control the angle, depth, and direction of each follicle. Our doctors are trained internally on this refined approach to FUE, which is designed to minimise visible scarring.</p>
                      </div>
                      <figure className="gcr__fig [min-width:0px]" style={{ aspectRatio: "4 / 3.4" }}>
                        <img src="/site-assets/1f1e8cb8cb112c00.webp" srcSet="/site-assets/c32803e0e9c95c44.avif 450w, /site-assets/1f1e8cb8cb112c00.webp 700w, /site-assets/577d4ee98e331c8b.webp 900w" sizes="(max-width: 860px) 100vw, 340px" alt="Donor area extraction during a Artistic Hair Transplant Centre hair transplant" width="700" height="600" loading="lazy" decoding="async" />
                      </figure>
                    </div>
                  </div>
                </div>
                <div className="gcr__panel" role="tabpanel" id="gcr-p-aftercare" aria-labelledby="gcr-t-aftercare">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="false" aria-controls="gcr-b-aftercare">
                    <span className="gcr__tn flex-none">04</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Ongoing aftercare</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-aftercare">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">Active and Ongoing Local Aftercare</h3>
                    <div className="gcr__split flex-wrap [gap:22px_32px]">
                      <div className="gcr__col flex-[1.3_1_320px] flex-col gap-[14px] [min-width:0px]">
                        <p>Our team provides ongoing aftercare for 18 months after your procedure. Our support includes a step-by-step recovery guide to help you manage the crucial early recovery window, continuous monitoring and medical assessments performed by an AHPRA-registered doctor to determine how your recovery is progressing.</p>
                        <p>During the initial period, there may be some swelling, redness and tenderness at the transplantation site. Then, within 3-4 weeks, you may also notice some shedding due to shock loss. With our ongoing support, you can reach out to us at any point with any questions or concerns you may have, or book a follow-up appointment at any time.</p>
                        <a className="gcr__cta gap-[14px] min-h-[52px] normal-case [letter-spacing:0px] [@media(max-width:860px)]:justify-between [@media(max-width:860px)]:text-left" href="/pages/personal-assessment">
                          <span>Book a free 15-minute discovery call</span>
                          <span className="gcr__arr flex-none justify-center" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14" />
                              <path d="m13 6 6 6-6 6" />
                            </svg>
                          </span>
                        </a>
                      </div>
                      <figure className="gcr__fig [min-width:0px]" style={{ aspectRatio: "4 / 3.4" }}>
                        <img src="/site-assets/a178d4af7d43aeb0.avif" srcSet="/site-assets/5cabe0050260a59b.avif 450w, /site-assets/a178d4af7d43aeb0.avif 700w, /site-assets/4c3b6a8a63f9d1ef.webp 900w" sizes="(max-width: 860px) 100vw, 340px" alt="Recovery support at Artistic Hair Transplant Centre" width="700" height="600" loading="lazy" decoding="async" />
                      </figure>
                    </div>
                  </div>
                </div>
                <div className="gcr__panel" role="tabpanel" id="gcr-p-response" aria-labelledby="gcr-t-response">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="false" aria-controls="gcr-b-response">
                    <span className="gcr__tn flex-none">05</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Response times</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-response">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">Our Response Times</h3>
                    <p>Our team is committed to fast responses to all enquiries.</p>
                    <p>Three simple ways to connect with us and discuss your hair growth include:</p>
                    <ul className="gcr__ways">
                      <li>
                        <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </svg>
                        </span>
                        <div className="gcr__way flex-col gap-[6px] [min-width:0px]">
                          <h4>Book instantly online</h4>
                          <p>Use our online calendar to choose a time for your discovery call that works for you.</p>
                        </div>
                      </li>
                      <li>
                        <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16v12H5.2L4 17.2z" />
                            <path d="M8 9h8M8 12h5" />
                          </svg>
                        </span>
                        <div className="gcr__way flex-col gap-[6px] [min-width:0px]">
                          <h4>Send us an enquiry</h4>
                          <p>Complete our online form and our team will get back to you promptly.</p>
                          <ul className="gcr__hours gap-[10px]">
                            <li className="gap-[10px]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                              </svg>
                              <p>During business hours, a hair growth advisor will contact you by text within 5 minutes to schedule your call for that day.</p>
                            </li>
                            <li className="gap-[10px]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                              </svg>
                              <p>Outside business hours, we’ll send you a text within 5 minutes with access to our next available call times for the following working day.</p>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li>
                        <span className="gcr__ic flex-none justify-center" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                          </svg>
                        </span>
                        <div className="gcr__way flex-col gap-[6px] [min-width:0px]">
                          <h4>Call our team directly</h4>
                          <p>Give us a call, and we’ll answer any questions we can or arrange a dedicated time to discuss your needs in more detail.</p>
                        </div>
                        <a className="gcr__phone self-center gap-[8px] min-h-[44px] whitespace-nowrap [letter-spacing:0.02em] [@media(max-width:600px)]:justify-self-start" href="tel:+254722691272">1300787563</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="gcr__panel" role="tabpanel" id="gcr-p-day" aria-labelledby="gcr-t-day">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="false" aria-controls="gcr-b-day">
                    <span className="gcr__tn flex-none">06</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Day of your procedure</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-day">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">What Happens on the Day of Your Procedure</h3>
                    <p>Every Artistic Clinic clinic follows a consistent approach to personalised care. Our dedicated team works alongside your doctor to manage the details at every stage, allowing your doctor to focus on your hair transplant procedure.</p>
                    <ol className="gcr__timeline flex-col">
                      <li className="gap-[16px]">
                        <span className="gcr__dot justify-center" aria-hidden="true">1</span>
                        <div className="flex-col gap-[8px]">
                          <h4><span className="gcr__sr whitespace-nowrap [clip:rect(0px,0px,0px,0px)]">1. </span>Preparation and Consultation</h4>
                          <ul className="gcr__ticks flex-col gap-[8px]">
                            <li className="gap-[10px]">
                              <span className="gcr__tick flex-none justify-center" aria-hidden="true">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>Your clinical team will check your vital signs and assess your hair and scalp health before providing a gown for you to change into.</span>
                            </li>
                            <li className="gap-[10px]">
                              <span className="gcr__tick flex-none justify-center" aria-hidden="true">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>Your head will be thoroughly washed, and your scalp sanitised, to prepare for the procedure.</span>
                            </li>
                            <li className="gap-[10px]">
                              <span className="gcr__tick flex-none justify-center" aria-hidden="true">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>Your hair transplant doctor will review your personalised treatment plan with you and explain what to expect.</span>
                            </li>
                            <li className="gap-[10px]">
                              <span className="gcr__tick flex-none justify-center" aria-hidden="true">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>Your doctor will map out a hairline designed to complement your facial features and natural hair growth pattern.</span>
                            </li>
                            <li className="gap-[10px]">
                              <span className="gcr__tick flex-none justify-center" aria-hidden="true">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>Depending on your treatment plan, your hair may be trimmed or shaved in the donor and recipient areas before the procedure begins.</span>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="gap-[16px]">
                        <span className="gcr__dot justify-center" aria-hidden="true">2</span>
                        <div className="flex-col gap-[8px]">
                          <h4><span className="gcr__sr whitespace-nowrap [clip:rect(0px,0px,0px,0px)]">2. </span>Extraction</h4>
                          <p>The procedure is minimally invasive, with pain management options available to help keep you comfortable. Local anaesthetic may be administered to the donor area.</p>
                          <p>Your doctor will carefully extract individual hair follicles one at a time using a specialised microscopic punch tool.</p>
                        </div>
                      </li>
                      <li className="gap-[16px]">
                        <span className="gcr__dot justify-center" aria-hidden="true">3</span>
                        <div className="flex-col gap-[8px]">
                          <h4><span className="gcr__sr whitespace-nowrap [clip:rect(0px,0px,0px,0px)]">3. </span>Implantation</h4>
                          <p>Local anaesthetic may be administered as required to support your comfort during the procedure. Our Precise Follicle Placement (PFP) technique is designed to minimise the impact on surrounding tissue and support the preservation of the donor area.</p>
                          <p>Your doctor will use a specialised implantation tool to place the extracted follicles into the treatment area, taking care to align them with the natural angle and direction of your existing hair. This stage may take several hours, depending on the number of grafts required.</p>
                        </div>
                      </li>
                      <li className="gap-[16px]">
                        <span className="gcr__dot justify-center" aria-hidden="true">4</span>
                        <div className="flex-col gap-[8px]">
                          <h4><span className="gcr__sr whitespace-nowrap [clip:rect(0px,0px,0px,0px)]">4. </span>Post-Procedure and Recovery</h4>
                          <p>Once implantation is complete, your doctor will review your newly placed hairline. A light, protective dressing may be applied if needed.</p>
                          <p>Before you leave, your team will provide detailed aftercare instructions and a personalised recovery plan to help guide you through the healing process.</p>
                        </div>
                      </li>
                    </ol>
                    <p className="gcr__disc">PFP is Artistic Clinic’s internal technique within the broader Follicular Unit Extraction (FUE) category and may not result in different clinical outcomes. Individual results vary.</p>
                  </div>
                </div>
                <div className="gcr__panel" role="tabpanel" id="gcr-p-recovery" aria-labelledby="gcr-t-recovery">
                  <button className="gcr__acc [@media(max-width:860px)]:gap-[12px] [@media(max-width:860px)]:min-h-[62px] [@media(max-width:860px)]:[letter-spacing:0px]" type="button" aria-expanded="false" aria-controls="gcr-b-recovery">
                    <span className="gcr__tn flex-none">07</span>
                    <span className="[@media(max-width:860px)]:flex-auto">Recovery and shock loss</span>
                    <span className="gcr__sign [@media(max-width:860px)]:flex-none" aria-hidden="true" />
                  </button>
                  <div className="gcr__body flex-col gap-[14px]" id="gcr-b-recovery">
                    <h3 className="gcr__h3 [letter-spacing:-0.015em]">Recovery, Shedding and Shock Loss</h3>
                    <p>We take care of our clients long after the day of the procedure. Our doctors provide post-procedure support with consistent follow-ups to monitor results and potential symptoms for up to 18 months after your procedure.</p>
                    <p>Our hair transplant method is designed to minimise visible scarring and improve coverage and hair density with gradual improvement over time. However, as natural hair growth may be disrupted during extraction and implantation, experiences during the recovery period may vary.</p>
                    <p>The recovery period may last between 1-6 months, depending on individual factors and temporary shedding, known as hair transplant shock loss, may occur.</p>
                    <figure className="gcr__quote">
                      <blockquote>"This temporary shedding phase is called shock loss. It usually happens in the first two to eight weeks after a hair transplant. The follicles remain healthy, and new hair growth may begin around three to four months."</blockquote>
                      <figcaption><a href="/pages/personal-assessment">Medical Director Dr Adam Cho</a> (AHPRA No. MED0001200342, Registered medical practitioner, general registration)</figcaption>
                    </figure>
                    <p>The research in our <a href="/blogs/news">shock loss</a> article suggests it’s a completely normal physiological and stress-induced response that causes the follicles to prematurely enter the resting phase of the growth cycle. The visible hair falls out whilst the root remains intact, and the hair typically returns to a healthy growth cycle.</p>
                    <p>At Artistic Clinic, we aim to keep you prepared with the right guidance and support to help you understand what to expect during shock loss.</p>
                    <p>If you do experience any unusual symptoms, you can contact your clinical team immediately.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionBeforeAndAfterPhotos() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_mDbaD3">
      <div className="section section-full">
        <section className="gjy [max-width:100vw]" id="before-and-after" aria-labelledby="gjy-h2">
          <div className="gjy__wrap flex-col gap-[24px] max-w-[1240px]">
            <div className="gjy__head flex-wrap justify-between [gap:12px_48px]">
              <div className="gjy__titles flex-[1_1_380px] flex-col gap-[8px] [min-width:0px]">
                <h2 className="gjy__h2 [letter-spacing:-0.02em]" id="gjy-h2">Before and After Photos</h2>
                <h3 className="gjy__h3">What to expect from your hair transplant:</h3>
              </div>
              <p className="gjy__intro flex-[1_1_420px] max-w-[40em] [min-width:0px]">Below is a general overview of how recovery and regrowth may progress after a hair transplant with Artistic Hair Transplant Centre. This timeline is based on clinical observations, outcomes and timelines vary between individuals.</p>
            </div>
            <div className="gjy__layout flex-wrap gap-[16px]">
              <div className="gjy__card flex-[1_1_640px] flex-col gap-[22px] [min-width:0px]">
                <ul className="gjy__track [@media(max-width:760px)]:[scrollbar-width:none]" style={{ "--gjy-progress": "0" } as CSSProperties} role="tablist" aria-label="Stages of a hair transplant journey">
                  <li role="presentation">
                    <button className="gjy__stop flex-col gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gjy-t-planning" aria-controls="gjy-p-planning" aria-selected="true" tabIndex={0}>
                      <span className="gjy__thumb">
                        <img src="/site-assets/8fce76645c97cf2f.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                      </span>
                      <span className="gjy__stoptxt flex-col [gap:1px]">
                        <span className="gjy__stopn uppercase [letter-spacing:0.1em]">Stage 1</span>
                        <span className="gjy__stopt [@media(max-width:760px)]:whitespace-nowrap">0 months</span>
                      </span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gjy__stop flex-col gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gjy-t-recovery" aria-controls="gjy-p-recovery" aria-selected="false" tabIndex={-1}>
                      <span className="gjy__thumb">
                        <img src="/site-assets/bb9f07f264edf17a.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                      </span>
                      <span className="gjy__stoptxt flex-col [gap:1px]">
                        <span className="gjy__stopn uppercase [letter-spacing:0.1em]">Stage 2</span>
                        <span className="gjy__stopt [@media(max-width:760px)]:whitespace-nowrap">0-3 months</span>
                      </span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gjy__stop flex-col gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gjy-t-growth" aria-controls="gjy-p-growth" aria-selected="false" tabIndex={-1}>
                      <span className="gjy__thumb">
                        <img src="/site-assets/cd3c2cf221978237.avif" alt="" width="44" height="44" loading="lazy" decoding="async" />
                      </span>
                      <span className="gjy__stoptxt flex-col [gap:1px]">
                        <span className="gjy__stopn uppercase [letter-spacing:0.1em]">Stage 3</span>
                        <span className="gjy__stopt [@media(max-width:760px)]:whitespace-nowrap">3–6 months</span>
                      </span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gjy__stop flex-col gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gjy-t-final" aria-controls="gjy-p-final" aria-selected="false" tabIndex={-1}>
                      <span className="gjy__thumb">
                        <img src="/site-assets/697b349052d5130f.avif" alt="" width="44" height="44" loading="lazy" decoding="async" />
                      </span>
                      <span className="gjy__stoptxt flex-col [gap:1px]">
                        <span className="gjy__stopn uppercase [letter-spacing:0.1em]">Stage 4</span>
                        <span className="gjy__stopt [@media(max-width:760px)]:whitespace-nowrap">6–18 months</span>
                      </span>
                    </button>
                  </li>
                </ul>
                <div>
                  <div className="gjy__panel is-active" style={{ opacity: "1" }} role="tabpanel" id="gjy-p-planning" aria-labelledby="gjy-t-planning">
                    <figure className="gjy__photo"><img src="/site-assets/0ad70d47781f23a5.webp" srcSet="/site-assets/5ef58da4d3d0a6ce.avif 440w, /site-assets/0ad70d47781f23a5.webp 680w" sizes="(max-width: 760px) 100vw, 340px" alt="Artistic Hair Transplant Centre patient, before the procedure, 0 months" width="680" height="700" loading="lazy" decoding="async" /><span className="gjy__when min-h-[28px]">0 months</span></figure>
                    <div className="gjy__copy flex-col gap-[6px] [min-width:0px]">
                      <span className="gjy__stage uppercase [letter-spacing:0.1em]">Stage 1 of 4</span>
                      <h4 className="gjy__h4 [letter-spacing:-0.015em]">Personalised Planning</h4>
                      <p className="gjy__time">0 months</p>
                      <ul className="gjy__list flex-col">
                        <li>Start with a discovery call to discuss your goals and learn more about available services.</li>
                        <li>Attend an in-clinic consultation to review your hair concerns and treatment options.</li>
                        <li>On the day of your procedure, meet with your doctor to finalise your personalised plan, confirm medical suitability, and walk through what to expect.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="gjy__panel" role="tabpanel" id="gjy-p-recovery" aria-labelledby="gjy-t-recovery">
                    <figure className="gjy__photo"><img src="/site-assets/6b3842ab8608809f.webp" srcSet="/site-assets/b2c85d9359d775cf.avif 440w, /site-assets/6b3842ab8608809f.webp 680w" sizes="(max-width: 760px) 100vw, 340px" alt="Artistic Hair Transplant Centre patient, shortly after the procedure, 0-3 months" width="680" height="700" loading="lazy" decoding="async" /><span className="gjy__when min-h-[28px]">0-3 months</span></figure>
                    <div className="gjy__copy flex-col gap-[6px] [min-width:0px]">
                      <span className="gjy__stage uppercase [letter-spacing:0.1em]">Stage 2 of 4</span>
                      <h4 className="gjy__h4 [letter-spacing:-0.015em]">
                        <a href="/blogs/news">Recovery Phase</a>
                      </h4>
                      <p className="gjy__time">0-3 months</p>
                      <ul className="gjy__list flex-col">
                        <li>Temporary redness, swelling or itchiness may occur and typically settles with time.</li>
                        <li>Shedding is expected as part of the natural hair cycle.</li>
                        <li>Follicles begin to stabilise beneath the surface, early growth activity may be visible.</li>
                        <li>You’ll receive detailed aftercare instructions and follow-up check-ins.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="gjy__panel" role="tabpanel" id="gjy-p-growth" aria-labelledby="gjy-t-growth">
                    <figure className="gjy__photo"><img src="/site-assets/f9fe09e120210125.avif" srcSet="/site-assets/f9fe09e120210125.avif 440w, /site-assets/f9fe09e120210125.avif 680w" sizes="(max-width: 760px) 100vw, 340px" alt="Artistic Hair Transplant Centre patient, early regrowth, 3–6 months" width="680" height="700" loading="lazy" decoding="async" /><span className="gjy__when min-h-[28px]">3–6 months</span></figure>
                    <div className="gjy__copy flex-col gap-[6px] [min-width:0px]">
                      <span className="gjy__stage uppercase [letter-spacing:0.1em]">Stage 3 of 4</span>
                      <h4 className="gjy__h4 [letter-spacing:-0.015em]">
                        <a href="/blogs/news">Growth Phase</a>
                      </h4>
                      <p className="gjy__time">3–6 months</p>
                      <ul className="gjy__list flex-col">
                        <li>Individuals may begin noticing early signs of hair growth.</li>
                        <li>Hair may appear finer or lighter at first and gradually mature in texture.</li>
                        <li>Density and coverage vary depending on individual factors.</li>
                        <li>Maintaining scalp health through recommended care can support the process.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="gjy__panel" role="tabpanel" id="gjy-p-final" aria-labelledby="gjy-t-final">
                    <figure className="gjy__photo"><img src="/site-assets/326f6d4f7ded2187.avif" srcSet="/site-assets/326f6d4f7ded2187.avif 440w, /site-assets/326f6d4f7ded2187.avif 680w" sizes="(max-width: 760px) 100vw, 340px" alt="Artistic Hair Transplant Centre patient, later regrowth, 6–18 months" width="680" height="700" loading="lazy" decoding="async" /><span className="gjy__when min-h-[28px]">6–18 months</span></figure>
                    <div className="gjy__copy flex-col gap-[6px] [min-width:0px]">
                      <span className="gjy__stage uppercase [letter-spacing:0.1em]">Stage 4 of 4</span>
                      <h4 className="gjy__h4 [letter-spacing:-0.015em]">Final Results Phase</h4>
                      <p className="gjy__time">6–18 months</p>
                      <ul className="gjy__list flex-col">
                        <li>Hair typically continues to thicken and gain texture over time.</li>
                        <li>Visible changes may occur for some people around the 6-month mark.</li>
                        <li>Final outcomes depend on factors like genetics, age, lifestyle and adherence to aftercare.</li>
                        <li>Ongoing follow-up and consistent haircare may help support long-term results.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="gjy__nav gap-[8px]"><button className="gjy__btn justify-center" type="button" data-dir="-1" aria-label="Previous stage" disabled><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button className="gjy__btn justify-center" type="button" data-dir="1" aria-label="Next stage"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div>
              </div>
              <aside className="gjy__reel gap-[12px]" aria-label="The first 30 days, photographed daily">
                <div className="gjy__frame [@media(max-width:760px)]:max-w-[340px]">
                  <button className="gjy__play" type="button" data-video="https://cdn.shopify.com/videos/c/o/v/fcc9df5e0de049138581ac570ccf8247.mov" aria-label="Play video: the first 30 days after a hair transplant, photographed daily">{"\n            "}<img src="/site-assets/6c8b4673ba882c53.avif" srcSet="/site-assets/5a75fe6b3000aa8e.avif 400w, /site-assets/6c8b4673ba882c53.avif 600w" sizes="(max-width: 760px) 340px, 300px" alt="" width="600" height="1067" loading="lazy" decoding="async" />{"\n            "}<span className="gjy__badge gap-[6px] min-h-[28px] [backdrop-filter:blur(8px)]" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z" /></svg>Reel</span>{"\n            "}<span className="gjy__pbtn justify-center" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="#161433"><path d="M8 5.5v13l11-6.5z" /></svg></span>{"\n            "}<span className="gjy__cap flex-col gap-[2px]" aria-hidden="true"><strong>The first 30 days</strong><span>Photographed every day</span></span>{"\n          "}</button>
                </div>
                <p className="gjy__note [@media(max-width:1060px)]:self-center">A different Artistic Hair Transplant Centre patient from the stage photos.</p>
              </aside>
            </div>
            <p className="gjy__consent gap-[10px] max-w-[74em]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>The above unretouched photos are of Artistic Hair Transplant Centre patients who have given written consent. Note that hair restoration is a gradual process, with results varying over time. Results shown are relevant to this individual only and do not necessarily reflect results other patients may experience.</span>
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionWhyChooseGroClinics() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_hn4AbG">
      <div className="section section-full">
        <section className="gwy [max-width:100vw]" id="why-gro" aria-labelledby="gwy-h2">
          <div className="gwy__wrap flex-col gap-[24px] max-w-[1240px]">
            <div className="gwy__head flex-wrap justify-between [gap:14px_32px]">
              <h2 className="gwy__h2 [letter-spacing:-0.02em]" id="gwy-h2">Why Choose Artistic Hair Transplant Centre Australia</h2>
              <a className="gwy__cta min-h-[50px] normal-case whitespace-nowrap [letter-spacing:0px] [@media(max-width:640px)]:justify-center" href="/pages/personal-assessment">Book a free 15-minute discovery call<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
            </div>
            <ul className="gwy__grid">
              <li className="gwy__tile gwy__tile--map justify-end [min-width:0px]">
                <svg className="gwy__map" viewBox="0 0 400 340" aria-hidden="true">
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
                    <circle className="gwy__pulse [stroke:rgb(255,255,255)] [stroke-width:2]" cx="36.3" cy="218.1" r="6" />
                    <circle cx="36.3" cy="218.1" r="5.5" fill="#fff" />
                    <text x="48.3" y="222.1" textAnchor="start">Perth</text>
                  </g>
                  <g style={{ "--d": "0.35s" } as CSSProperties}>
                    <circle className="gwy__pulse [stroke:rgb(255,255,255)] [stroke-width:2]" cx="386.2" cy="171.9" r="6" />
                    <circle cx="386.2" cy="171.9" r="5.5" fill="#fff" />
                    <text x="374.2" y="171.9" textAnchor="end">Brisbane</text>
                  </g>
                  <g style={{ "--d": "0.7s" } as CSSProperties}>
                    <circle className="gwy__pulse [stroke:rgb(255,255,255)] [stroke-width:2]" cx="389.9" cy="188.5" r="6" />
                    <circle cx="389.9" cy="188.5" r="5.5" fill="#fff" />
                    <text x="377.9" y="196.5" textAnchor="end">Gold Coast</text>
                  </g>
                  <g style={{ "--d": "1.0499999999999998s" } as CSSProperties}>
                    <circle className="gwy__pulse [stroke:rgb(255,255,255)] [stroke-width:2]" cx="368.9" cy="236.7" r="6" />
                    <circle cx="368.9" cy="236.7" r="5.5" fill="#fff" />
                    <text x="356.9" y="240.7" textAnchor="end">Sydney</text>
                  </g>
                  <g style={{ "--d": "1.4s" } as CSSProperties}>
                    <circle className="gwy__pulse [stroke:rgb(255,255,255)] [stroke-width:2]" cx="310.2" cy="275.0" r="6" />
                    <circle cx="310.2" cy="275.0" r="5.5" fill="#fff" />
                    <text x="298.2" y="281.0" textAnchor="end">Melbourne</text>
                  </g>
                </svg>
                <div className="gwy__map-copy flex-col gap-[8px] max-w-[30em]">
                  <h3 className="gwy__h3 [letter-spacing:-0.01em]">Personalised Care Across Australia</h3>
                  <p>Artistic Hair Transplant Centre has conveniently located clinics in Sydney, Melbourne, Perth, Brisbane and the Gold Coast. By choosing local care, you can easily access further treatment and aftercare in just a short train or car ride.</p>
                </div>
              </li>
              <li className="gwy__tile gwy__tile--num [min-width:0px]">
                <div className="gwy__numcopy flex-1 flex-col gap-[10px] max-w-[34em] [min-width:0px]">
                  <h3 className="gwy__h3 [letter-spacing:-0.01em]">15,000+ Clients Treated</h3>
                  <p>Experienced hair restoration clinic, with over a decade of results across the country. That depth of experience informs every procedure we perform.</p>
                </div>
              </li>
              <li className="gwy__tile gwy__tile--fue [min-width:0px]">
                <figure className="gwy__photo gwy__photo--side">
                  <img src="/site-assets/99dc3f92d7f9bd1e.avif" srcSet="/site-assets/3d5523d76a8a9e21.webp 320w, /site-assets/99dc3f92d7f9bd1e.avif 500w" sizes="(max-width: 640px) 90vw, 220px" alt="Follicles being placed with an implanter during a Artistic Hair Transplant Centre procedure" width="500" height="500" loading="lazy" decoding="async" />
                  <span className="gwy__tag min-h-[26px]">10+ years refining FUE</span>
                </figure>
                <div className="gwy__fuecopy self-center flex-col gap-[8px] [min-width:0px]">
                  <h3 className="gwy__h3 [letter-spacing:-0.01em]">Refined FUE Technique</h3>
                  <p>We’ve refined our approach to single-follicle extraction over a period of 10+ years. Our process is designed to increase density and minimise visible scarring at the donor site.</p>
                </div>
              </li>
              <li className="gwy__tile gwy__tile--doc [min-width:0px]">
                <div className="gwy__vis gwy__faces" aria-hidden="true"><img src="/site-assets/27605484057f2a10.avif" alt="" width="46" height="46" loading="lazy" decoding="async" /><img src="/site-assets/98e205cd7c47290e.webp" alt="" width="46" height="46" loading="lazy" decoding="async" /><img src="/site-assets/c584e4534d071d93.webp" alt="" width="46" height="46" loading="lazy" decoding="async" /><img src="/site-assets/3c2e9305868e459f.webp" alt="" width="46" height="46" loading="lazy" decoding="async" /><span className="gwy__chip gap-[6px] min-h-[28px]"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>AHPRA</span></div>
                <h3 className="gwy__h3 [letter-spacing:-0.01em]">Doctor Hairline Design</h3>
                <p>Your hairline will be personally planned by one of our AHPRA-registered doctors, who also performs your procedure from start to finish. You’ll meet your doctor on the morning of the procedure.</p>
              </li>
              <li className="gwy__tile gwy__tile--hl [min-width:0px]">
                <figure className="gwy__photo gwy__photo--top">
                  <img src="/site-assets/f821690b6eb82744.avif" srcSet="/site-assets/1cd1dcb0bc8aef82.avif 400w, /site-assets/f821690b6eb82744.avif 600w" sizes="(max-width: 640px) 90vw, 340px" alt="A Artistic Hair Transplant Centre doctor planning a hairline" width="600" height="320" loading="lazy" decoding="async" />
                  <span className="gwy__tag min-h-[26px]">Mapped to your face</span>
                </figure>
                <h3 className="gwy__h3 [letter-spacing:-0.01em]">Natural Hairline Design</h3>
                <p>Your procedure will be mapped to your facial structure, age and growth pattern. The goal is a hairline that works for your natural growth pattern.</p>
              </li>
              <li className="gwy__tile gwy__tile--pay [min-width:0px]">
                <div className="gwy__vis gwy__chips flex-wrap gap-[6px]" aria-hidden="true">
                  <span className="min-h-[28px]">HandyPay</span>
                  <span className="min-h-[28px]">Humm</span>
                  <span className="min-h-[28px]">TLC</span>
                  <span className="min-h-[28px]">Super</span>
                </div>
                <h3 className="gwy__h3 [letter-spacing:-0.01em]">Flexible Payment Plans</h3>
                <p>Structured payment options are available. Discussed during your consultation.</p>
                <a className="gwy__more self-start gap-[6px]" href="#payment-plans">See payment options<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionPaymentPlansAtGro() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_dyVd6c">
      <div className="section section-full">
        <section className="ghpay [max-width:100vw]" id="payment-plans" aria-labelledby="ghpay-h2">
          <div className="ghpay__wrap max-w-[1240px]">
            <div className="ghpay__card flex-wrap">
              <div className="ghpay__copy flex-[1_1_360px] flex-col gap-[14px] [min-width:0px]">
                <span className="ghpay__icon justify-center" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                    <path d="M6 15h4" />
                  </svg>
                </span>
                <h2 className="ghpay__h2 text-balance [letter-spacing:-0.02em]" id="ghpay-h2">Payment Plans at Artistic Hair Transplant Centre:</h2>
                <h3 className="ghpay__h3">We know cost matters, here’s how we may help you.</h3>
                <p className="ghpay__p"><a href="/pages/hair-transplant-costs">Hair transplant costs</a> vary depending on your individual needs and our recommendations. <span className="ghpay__more" id="ghpay-more">To help you with your procedure, we offer flexible payment options for eligible patients, with all treatment offers subject to medical assessment and approval. </span><button className="ghpay__toggle gap-[4px] align-baseline [letter-spacing:0px] [min-height:0px] [text-underline-offset:4px]" type="button" aria-expanded="false" aria-controls="ghpay-more"><span>Read more</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></p>
                <a className="ghpay__cta justify-center min-h-[54px] normal-case [letter-spacing:0px] [@media(max-width:600px)]:whitespace-nowrap" href="/pages/personal-assessment">Book a free 15-minute discovery call<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
              </div>
              <div className="ghpay__list flex-[1.15_1_420px] flex-col gap-[10px] [min-width:0px]">
                <details className="ghpay__item">
                  <summary className="ghpay__sum list-none select-none">
                    <span className="ghpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v20" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                    </span>
                    <h3 className="ghpay__name flex-auto">Finance with HandyPay</h3>
                    <span className="ghpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="ghpay__body flex-col gap-[10px]">
                    <p>We've partnered with award-winning finance provider Handypay, so that you may be able to access an affordable payment plan for your treatment.</p>
                    <p>To be eligible for a Handypay payment plan, you must:</p>
                    <ul className="flex-col gap-[6px]">
                      <li className="gap-[10px]">Be 18 years of age or older</li>
                      <li className="gap-[10px]">Be a citizen or permanent resident of Australia</li>
                      <li className="gap-[10px]">Have no outstanding or unpaid defaults</li>
                      <li className="gap-[10px]">Have no history of bankruptcy, nor be a party to a court judgment</li>
                      <li className="gap-[10px]">Not be in hardship with a different financial provider</li>
                      <li className="gap-[10px]">Have a regular income via active employment, whether employed or self-employed</li>
                      <li className="gap-[10px]">Meet HandyPay's credit eligibility criteria</li>
                    </ul>
                    <a className="ghpay__go self-start min-h-[40px]" href="/pages/personal-assessment">Get started with HandyPay today.</a>
                  </div>
                </details>
                <details className="ghpay__item">
                  <summary className="ghpay__sum list-none select-none">
                    <span className="ghpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </span>
                    <h3 className="ghpay__name flex-auto">Finance with Humm</h3>
                    <span className="ghpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="ghpay__body flex-col gap-[10px]">
                    <p>We've partnered with Humm to offer payment plans. These may allow you to spread out the cost of hair transplant procedures over time.</p>
                    <p>Approval is subject to Humm's terms, fees, and conditions. Speak with a hair growth advisor to learn what's available and how to apply.</p>
                  </div>
                </details>
                <details className="ghpay__item">
                  <summary className="ghpay__sum list-none select-none">
                    <span className="ghpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M5 21V10M19 21V10M9 21v-6h6v6" />
                        <path d="m2 10 10-7 10 7" />
                      </svg>
                    </span>
                    <h3 className="ghpay__name flex-auto">Finance with TLC</h3>
                    <span className="ghpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="ghpay__body flex-col gap-[10px]">
                    <p>Artistic Hair Transplant Centre works with TLC to offer flexible payment terms. Our internal team can assist you in exploring up to 9 available funding lines.</p>
                    <p>Eligibility criteria apply. Lending is subject to third-party approval. Your hair growth advisor may walk you through available options and help you apply.</p>
                  </div>
                </details>
                <details className="ghpay__item">
                  <summary className="ghpay__sum list-none select-none">
                    <span className="ghpay__badge flex-none justify-center" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <path d="M2 10h20" />
                        <path d="M6 15h4" />
                      </svg>
                    </span>
                    <h3 className="ghpay__name flex-auto">Payment methods we accept:</h3>
                    <span className="ghpay__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="ghpay__body flex-col gap-[10px]">
                    <ul className="flex-col gap-[6px]">
                      <li className="gap-[10px]">
                        <span>Third-party payment plans (Humm, <a href="/pages/personal-assessment">Handypay,</a> TLC, Superannuation*)</span>
                      </li>
                      <li className="gap-[10px]">
                        <span>Standard Upfront Payments (Credit, Debit, Direct Debit, BPAY)</span>
                      </li>
                    </ul>
                  </div>
                </details>
              </div>
              <div className="ghpay__graft flex-[1_1_100%] flex-wrap [gap:20px_48px]">
                <div className="ghpay__graft-copy flex-[1.3_1_420px] flex-col gap-[10px] [min-width:0px]">
                  <h2 className="ghpay__h2 ghpay__h2--sm text-balance [letter-spacing:-0.02em]" id="ghpay-grafts">Procedure Planning and Graft Count</h2>
                  <p className="ghpay__p">One of the most crucial factors in your procedure costs is the number of hair grafts you may need, as each individual graft can add to the total cost of your transplant. <span className="ghpay__more2" id="ghpay-more2">At Artistic Clinic, the number of grafts you may need is determined by one of our leading AHPRA-registered doctors. They will outline your new hairline to suit your facial features, anticipate future hair loss and assess your donor area and general follicle health. </span><button className="ghpay__toggle ghpay__toggle--2 gap-[4px] align-baseline [letter-spacing:0px] [min-height:0px] [text-underline-offset:4px]" type="button" aria-expanded="false" aria-controls="ghpay-more2"><span>Read more</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></p>
                </div>
                <ul className="ghpay__zones flex-[1_1_320px] gap-[10px] [min-width:0px]" aria-label="Areas a graft plan may cover">
                  <li className="gap-[8px] text-center">
                    <span className="ghpay__head">
                      <svg viewBox="0 18 200 226" width="64" height="72" aria-hidden="true">
                        <defs>
                          <clipPath id="ghpay-h-hair">
                            <ellipse cx="100" cy="136" rx="70" ry="92" />
                          </clipPath>
                        </defs>
                        <ellipse cx="29" cy="142" rx="8" ry="17" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <ellipse cx="171" cy="142" rx="8" ry="17" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <path d="M 91 48 L 100 30 L 109 48 Z" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <ellipse cx="100" cy="136" rx="70" ry="92" fill="#F7F0EA" />
                        <g clipPath="url(#ghpay-h-hair)" fill="#361677">
                          <path d="M 30 40 L 170 40 L 170 64 Q 100 72 30 64 Z" />
                          <ellipse cx="62" cy="70" rx="22" ry="28" />
                          <ellipse cx="138" cy="70" rx="22" ry="28" />
                        </g>
                        <ellipse cx="100" cy="136" rx="70" ry="92" fill="none" stroke="#D6D3DD" strokeWidth="3" />
                      </svg>
                    </span>
                    <span>Hairline or temple</span>
                  </li>
                  <li className="gap-[8px] text-center">
                    <span className="ghpay__head">
                      <svg viewBox="0 18 200 226" width="64" height="72" aria-hidden="true">
                        <defs>
                          <clipPath id="ghpay-h-crown">
                            <ellipse cx="100" cy="136" rx="70" ry="92" />
                          </clipPath>
                        </defs>
                        <ellipse cx="29" cy="142" rx="8" ry="17" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <ellipse cx="171" cy="142" rx="8" ry="17" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <path d="M 91 48 L 100 30 L 109 48 Z" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <ellipse cx="100" cy="136" rx="70" ry="92" fill="#F7F0EA" />
                        <g clipPath="url(#ghpay-h-crown)" fill="#361677">
                          <ellipse cx="100" cy="176" rx="40" ry="36" />
                        </g>
                        <ellipse cx="100" cy="136" rx="70" ry="92" fill="none" stroke="#D6D3DD" strokeWidth="3" />
                      </svg>
                    </span>
                    <span>Crown</span>
                  </li>
                  <li className="gap-[8px] text-center">
                    <span className="ghpay__head">
                      <svg viewBox="0 18 200 226" width="64" height="72" aria-hidden="true">
                        <defs>
                          <clipPath id="ghpay-h-full">
                            <ellipse cx="100" cy="136" rx="70" ry="92" />
                          </clipPath>
                        </defs>
                        <ellipse cx="29" cy="142" rx="8" ry="17" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <ellipse cx="171" cy="142" rx="8" ry="17" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <path d="M 91 48 L 100 30 L 109 48 Z" fill="#F7F0EA" stroke="#D6D3DD" strokeWidth="3" />
                        <ellipse cx="100" cy="136" rx="70" ry="92" fill="#F7F0EA" />
                        <g clipPath="url(#ghpay-h-full)" fill="#361677">
                          <path d="M 30 40 L 170 40 L 170 112 Q 166 170 150 206 Q 100 240 50 206 Q 34 170 30 112 Z" />
                        </g>
                        <ellipse cx="100" cy="136" rx="70" ry="92" fill="none" stroke="#D6D3DD" strokeWidth="3" />
                      </svg>
                    </span>
                    <span>Front-to-back</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionHairTransplantClinicAustralia() {
  return (
    <section className="gcf" id="gcf-template--28561294557472__gro_clinic_finder_7Uz9QP" aria-labelledby="gcf-h2-template--28561294557472__gro_clinic_finder_7Uz9QP">
      <div className="gcf__wrap flex-col max-w-[1240px]">
        <div className="gcf__head [@media_screen_and_(min-width:768px)]:justify-between">
          <h2 className="gcf__h2 [letter-spacing:-0.02em]" id="gcf-h2-template--28561294557472__gro_clinic_finder_7Uz9QP">Hair Transplant Clinic Australia</h2>
          <p className="gcf__sub">Find a clinic near you across five major cities.</p>
        </div>
        <div className="gcf__finder flex-col gap-[14px] [@media_screen_and_(min-width:768px)]:gap-[14px]">
          <div className="gcf__listwrap flex-col gap-[10px] [min-width:0px]">
            <p className="gcf__label uppercase [letter-spacing:0.06em]" id="gcf-l-template--28561294557472__gro_clinic_finder_7Uz9QP">Artistic Hair Transplant Centre across Australia</p>
            <ul className="gcf__list flex-col gap-[6px]" role="tablist" aria-label="Artistic Hair Transplant Centre across Australia">
              <li role="presentation">
                <button className="gcf__tab gap-[12px] [letter-spacing:0px]" type="button" role="tab" id="gcf-t-clinic_RD6WxH" aria-controls="gcf-d-clinic_RD6WxH" aria-selected="true" tabIndex={0} data-map="https://www.google.com/maps/embed?pb=!4v1750120682896!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRFhuNV9LU0E.!2m2!1d-37.82081837194576!2d144.9416725563405!3f184.50712042179592!4f18.3409290704696!5f0.7820865974627469" data-name="Melbourne">{"\n                    "}<span className="gcf__pin justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>{"\n                    "}<span className="gcf__city flex-col [gap:1px] [min-width:0px]"><strong>Melbourne</strong><span className="text-ellipsis whitespace-nowrap">Level 1/893 Collins St, Docklands VIC 3008</span></span>{"\n                    "}<svg className="gcf__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>{"\n                  "}</button>
              </li>
              <li role="presentation">
                <button className="gcf__tab gap-[12px] [letter-spacing:0px]" type="button" role="tab" id="gcf-t-clinic_RjCM6r" aria-controls="gcf-d-clinic_RjCM6r" aria-selected="false" tabIndex={-1} data-map="https://www.google.com/maps/embed?pb=!4v1734673561583!6m8!1m7!1sCAoSLEFGMVFpcE9WVGdVVEphQjRkcEY3RWdBRlpZWWhoZFdVMUI0Y21hZm94aE83!2m2!1d-33.87390150320798!2d151.2158881071709!3f292.35543707980423!4f-3.4313697243281354!5f0.4000000000000002" data-name="Sydney">{"\n                    "}<span className="gcf__pin justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>{"\n                    "}<span className="gcf__city flex-col [gap:1px] [min-width:0px]"><strong>Sydney</strong><span className="text-ellipsis whitespace-nowrap">Suite 302/Level 3/80 William St, Woolloomooloo NSW 2011</span></span>{"\n                    "}<svg className="gcf__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>{"\n                  "}</button>
              </li>
              <li role="presentation">
                <button className="gcf__tab gap-[12px] [letter-spacing:0px]" type="button" role="tab" id="gcf-t-clinic_ceG6rf" aria-controls="gcf-d-clinic_ceG6rf" aria-selected="false" tabIndex={-1} data-map="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7080.146047589726!2d153.02348784262813!3d-27.4669858756597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b915a02a36fffff%3A0x4ea737b3b382f19f!2sGro%20Clinics!5e0!3m2!1sen!2sau!4v1720157208439!5m2!1sen!2sau" data-name="Brisbane">{"\n                    "}<span className="gcf__pin justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>{"\n                    "}<span className="gcf__city flex-col [gap:1px] [min-width:0px]"><strong>Brisbane</strong><span className="text-ellipsis whitespace-nowrap">Level 1/135 Wickham Terrace, Spring Hill QLD 4000</span></span>{"\n                    "}<svg className="gcf__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>{"\n                  "}</button>
              </li>
              <li role="presentation">
                <button className="gcf__tab gap-[12px] [letter-spacing:0px]" type="button" role="tab" id="gcf-t-clinic_w3Nb7m" aria-controls="gcf-d-clinic_w3Nb7m" aria-selected="false" tabIndex={-1} data-map={"https://maps.google.com/maps?q=50+Marine+Parade%2C+Level+2+Southport+QLD+4215&output=embed"} data-name="Gold Coast">{"\n                    "}<span className="gcf__pin justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>{"\n                    "}<span className="gcf__city flex-col [gap:1px] [min-width:0px]"><strong>Gold Coast</strong><span className="text-ellipsis whitespace-nowrap">50 Marine Parade, Level 2 Southport QLD 4215</span></span>{"\n                    "}<svg className="gcf__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>{"\n                  "}</button>
              </li>
              <li role="presentation">
                <button className="gcf__tab gap-[12px] [letter-spacing:0px]" type="button" role="tab" id="gcf-t-clinic_ijmirN" aria-controls="gcf-d-clinic_ijmirN" aria-selected="false" tabIndex={-1} data-map="https://www.google.com/maps/embed?pb=!4v1768965665445!6m8!1m7!1sCAoSHENJQUJJaEFMTVByZXF1UnBBMldQTzhyNWZ0X2M.!2m2!1d-31.98201740004441!2d115.7891938233609!3f89.08869209042605!4f-2.360340581208419!5f0.7820865974627469" data-name="Perth">{"\n                    "}<span className="gcf__pin justify-center" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>{"\n                    "}<span className="gcf__city flex-col [gap:1px] [min-width:0px]"><strong>Perth</strong><span className="text-ellipsis whitespace-nowrap">Suite 2/216 Stirling Hwy, Claremont WA 6010</span></span>{"\n                    "}<svg className="gcf__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>{"\n                  "}</button>
              </li>
            </ul>
            <div className="gcf__detail is-active flex-col gap-[10px]" role="tabpanel" id="gcf-d-clinic_RD6WxH" aria-labelledby="gcf-t-clinic_RD6WxH">
              <dl className="[gap:6px_14px]">
                <dt className="uppercase [letter-spacing:0.08em]">Address</dt>
                <dd>Level 1/893 Collins St, Docklands VIC 3008</dd>
                <dt className="uppercase [letter-spacing:0.08em]">Phone</dt>
                <dd>
                  <a href="tel:0390815868">(03) 9081 5868</a>
                </dd>
              </dl>
              <div className="gcf__links flex-wrap gap-[8px]">
                <a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">View the Melbourne clinic<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment" rel="noopener" target="_blank">Get directions</a>
              </div>
            </div>
            <div className="gcf__detail flex-col gap-[10px]" role="tabpanel" id="gcf-d-clinic_RjCM6r" aria-labelledby="gcf-t-clinic_RjCM6r">
              <dl className="[gap:6px_14px]">
                <dt className="uppercase [letter-spacing:0.08em]">Address</dt>
                <dd>Suite 302/Level 3/80 William St, Woolloomooloo NSW 2011</dd>
                <dt className="uppercase [letter-spacing:0.08em]">Phone</dt>
                <dd>
                  <a href="tel:0291940140">(02) 9194 0140</a>
                </dd>
              </dl>
              <div className="gcf__links flex-wrap gap-[8px]">
                <a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">View the Sydney clinic<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment" rel="noopener" target="_blank">Get directions</a>
              </div>
            </div>
            <div className="gcf__detail flex-col gap-[10px]" role="tabpanel" id="gcf-d-clinic_ceG6rf" aria-labelledby="gcf-t-clinic_ceG6rf">
              <dl className="[gap:6px_14px]">
                <dt className="uppercase [letter-spacing:0.08em]">Address</dt>
                <dd>Level 1/135 Wickham Terrace, Spring Hill QLD 4000</dd>
                <dt className="uppercase [letter-spacing:0.08em]">Phone</dt>
                <dd>
                  <a href="tel:0731478174">(07) 3147 8174</a>
                </dd>
              </dl>
              <div className="gcf__links flex-wrap gap-[8px]">
                <a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">View the Brisbane clinic<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment" rel="noopener" target="_blank">Get directions</a>
              </div>
            </div>
            <div className="gcf__detail flex-col gap-[10px]" role="tabpanel" id="gcf-d-clinic_w3Nb7m" aria-labelledby="gcf-t-clinic_w3Nb7m">
              <dl className="[gap:6px_14px]">
                <dt className="uppercase [letter-spacing:0.08em]">Address</dt>
                <dd>50 Marine Parade, Level 2 Southport QLD 4215</dd>
                <dt className="uppercase [letter-spacing:0.08em]">Phone</dt>
                <dd>
                  <a href="tel:0756253399">(07) 5625 3399</a>
                </dd>
              </dl>
              <div className="gcf__links flex-wrap gap-[8px]">
                <a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">View the Gold Coast clinic<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment" rel="noopener" target="_blank">Get directions</a>
              </div>
            </div>
            <div className="gcf__detail flex-col gap-[10px]" role="tabpanel" id="gcf-d-clinic_ijmirN" aria-labelledby="gcf-t-clinic_ijmirN">
              <dl className="[gap:6px_14px]">
                <dt className="uppercase [letter-spacing:0.08em]">Address</dt>
                <dd>Suite 2/216 Stirling Hwy, Claremont WA 6010</dd>
                <dt className="uppercase [letter-spacing:0.08em]">Phone</dt>
                <dd>
                  <a href="tel:0892896825">(08) 9289 6825</a>
                </dd>
              </dl>
              <div className="gcf__links flex-wrap gap-[8px]">
                <a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">View the Perth clinic<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                <a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment" rel="noopener" target="_blank">Get directions</a>
              </div>
            </div>
          </div>
          <div className="gcf__map">
            <span className="gcf__maptag gap-[8px] min-h-[34px]" aria-live="polite">Melbourne</span>
            <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className="[max-width:100%]" title="Map of Melbourne" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen src="https://www.google.com/maps/embed?pb=!4v1750120682896!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRFhuNV9LU0E.!2m2!1d-37.82081837194576!2d144.9416725563405!3f184.50712042179592!4f18.3409290704696!5f0.7820865974627469" />
          </div>
        </div>
        <div className="gcf__infobox flex-col gap-[10px]">
          <div className="gcf__tiles" role="tablist" aria-label="Visiting a clinic">
            <button className="gcf__tile gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gcf-it-info_4JqVAj" aria-controls="gcf-ip-info_4JqVAj" aria-selected="true" tabIndex={0}>{"\n                "}<span className="gcf__tileic flex-none justify-center" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" /></svg></span>{"\n                "}<span>If you’re travelling</span>{"\n              "}</button>
            <button className="gcf__tile gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gcf-it-info_jdcRaj" aria-controls="gcf-ip-info_jdcRaj" aria-selected="false" tabIndex={-1}>{"\n                "}<span className="gcf__tileic flex-none justify-center" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg></span>{"\n                "}<span>What you’ll leave with</span>{"\n              "}</button>
            <button className="gcf__tile gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gcf-it-info_L7xxKn" aria-controls="gcf-ip-info_L7xxKn" aria-selected="false" tabIndex={-1}>{"\n                "}<span className="gcf__tileic flex-none justify-center" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 15 2 2 4-4" /></svg></span>{"\n                "}<span>Your aftercare</span>{"\n              "}</button>
            <button className="gcf__tile gap-[10px] [letter-spacing:0px]" type="button" role="tab" id="gcf-it-info_NGVDPX" aria-controls="gcf-ip-info_NGVDPX" aria-selected="false" tabIndex={-1}>{"\n                "}<span className="gcf__tileic flex-none justify-center" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><circle cx="17" cy="9" r="2.5" /><path d="M17.5 14.5c2.2.3 3.6 2 4 5" /></svg></span>{"\n                "}<span>Who greets you</span>{"\n              "}</button>
          </div>
          <div className="gcf__ipanel is-active flex-col gap-[8px]" style={{ opacity: "1" }} role="tabpanel" id="gcf-ip-info_4JqVAj" aria-labelledby="gcf-it-info_4JqVAj">
            <h3>If you’re travelling</h3>
            <div className="gcf__card-body max-w-[62em]">
              <p className="max-w-[62em]">With clinics in five cities, you are just a short flight or drive away from your procedure. If you’re coming in from regional New South Wales, Queensland, <a href="/pages/personal-assessment">Adelaide</a>, <a href="/pages/personal-assessment">Canberra</a> or <a href="/pages/personal-assessment">Tasmania</a>, our hair growth advisor will do your first consultation over video so you don’t have to travel before deciding on anything.</p>
            </div>
          </div>
          <div className="gcf__ipanel flex-col gap-[8px]" role="tabpanel" id="gcf-ip-info_jdcRaj" aria-labelledby="gcf-it-info_jdcRaj">
            <h3>What you’ll leave with</h3>
            <div className="gcf__card-body max-w-[62em]">
              <p className="max-w-[62em]">A straight answer. By the end of the consultation with your hair growth advisor, you’ll know whether you’re eligible to be a candidate, our recommended personalised treatment plan, what the cost for your procedure could be and what your timeline might look like. If a transplant isn’t the right call for you, we’ll let you know.</p>
            </div>
          </div>
          <div className="gcf__ipanel flex-col gap-[8px]" role="tabpanel" id="gcf-ip-info_L7xxKn" aria-labelledby="gcf-it-info_L7xxKn">
            <h3>Your aftercare</h3>
            <div className="gcf__card-body max-w-[62em]">
              <p className="max-w-[62em]">A hair transplant isn’t a one-off event. It may take up to two years of follow-up after your procedure day. If you move interstate, or you had your procedure in Sydney and now live on the Gold Coast, you can carry your follow-up appointments across to any of our clinics.</p>
            </div>
          </div>
          <div className="gcf__ipanel flex-col gap-[8px]" role="tabpanel" id="gcf-ip-info_NGVDPX" aria-labelledby="gcf-it-info_NGVDPX">
            <h3>Who greets you</h3>
            <div className="gcf__card-body max-w-[62em]">
              <p className="max-w-[62em]">In all of our clinics, our doctors are supported by hair growth advisors so they can dedicate themselves to reviewing your treatment plan and performing the procedure. A hair growth advisor will greet you at our clinic reception and guide you through what to expect in your consultation or meeting with the doctor.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFrequentlyAskedQuestions() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561294557472__custom_html_7zpELY">
      <div className="section section-full">
        <section className="gfq [max-width:100vw]" id="faq" aria-labelledby="gfq-h2">
          <div className="gfq__wrap max-w-[1240px]">
            <div className="gfq__grid">
              <div className="gfq__side flex-col gap-[18px]">
                <h2 className="gfq__h2 [letter-spacing:-0.02em] [@media(max-width:900px)]:[order:1]" id="gfq-h2">Frequently Asked Questions</h2>
                <p className="gfq__sub [@media(max-width:900px)]:[order:2]">Our doctors answer the questions we frequently get asked:</p>
                <ul className="gfq__cats [@media(max-width:900px)]:[order:3] [@media(max-width:900px)]:[scrollbar-width:none]" role="tablist" aria-label="Question topics">
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="start" id="gfq-c-start" aria-controls="gfq-list" aria-selected="true" tabIndex={0}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M10 8.5 15 12l-5 3.5z" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Getting started</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">6</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="procedure" id="gfq-c-procedure" aria-controls="gfq-list" aria-selected="false" tabIndex={-1}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">The procedure</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">6</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="recovery" id="gfq-c-recovery" aria-controls="gfq-list" aria-selected="false" tabIndex={-1}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 17l6-6 4 4 8-8" />
                          <path d="M14 7h7v7" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Recovery and results</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">4</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="treatments" id="gfq-c-treatments" aria-controls="gfq-list" aria-selected="false" tabIndex={-1}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7z" />
                          <path d="m8.5 8.5 7 7" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Other treatments</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">3</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="costs" id="gfq-c-costs" aria-controls="gfq-list" aria-selected="false" tabIndex={-1}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="5" width="20" height="14" rx="2" />
                          <path d="M2 10h20" />
                          <path d="M6 15h4" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">Costs and payment</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">5</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="about" id="gfq-c-about" aria-controls="gfq-list" aria-selected="false" tabIndex={-1}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 11v5" />
                          <path d="M12 8h.01" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">About Artistic Clinic</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">2</span>
                    </button>
                  </li>
                  <li role="presentation">
                    <button className="gfq__cat gap-[12px] [letter-spacing:0px] [@media(max-width:900px)]:whitespace-nowrap" type="button" role="tab" data-cat="all" id="gfq-c-all" aria-controls="gfq-list" aria-selected="false" tabIndex={-1}>
                      <span className="gfq__catic flex-none justify-center" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                        </svg>
                      </span>
                      <span className="flex-auto [min-width:0px]">All questions</span>
                      <span className="gfq__count flex-none justify-center min-w-[26px]">26</span>
                    </button>
                  </li>
                </ul>
                <div className="gfq__help flex-col gap-[12px] [@media(max-width:900px)]:[order:5]">
                  <p><strong>Still have a question?</strong>A hair growth advisor can talk it through with you.</p>
                  <a className="gfq__cta gap-[8px] justify-center min-h-[48px] normal-case whitespace-nowrap [letter-spacing:0px]" href="/pages/personal-assessment">Book a free 15-minute discovery call<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></a>
                </div>
              </div>
              <div className="gfq__list flex-col gap-[10px] [min-width:0px] [@media(max-width:900px)]:[order:4]" id="gfq-list" role="tabpanel" aria-labelledby="gfq-c-start">
                <details className="gfq__item" data-cat="start" open {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Do I need a consultation first, and does it cost anything?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Yes. All hair transplant procedures require a consultation to assess your medical history, hair health and suitability. We start with a free 15-minute discovery call with a hair growth advisor before scheduling a consultation and scalp health assessment.</p>
                  </div>
                </details>
                <details className="gfq__item" data-cat="start" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>What happens on the free discovery call?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Get in touch with us to book a free 15-minute, no-obligation discovery call with a hair growth advisor. They'll listen to what's happening with your hair, talk you through your options and explain the next step.</p>
                    <p>Your advisor gives you general information, not a medical assessment. If it makes sense, you'll then see a doctor in clinic, who assesses your hair loss and whether you are a good candidate for a hair transplant. We offer complete transparency to our clients. If a hair transplant doesn't suit you, we'll tell you, with no pushy sales and no products that won't work for you.</p>
                  </div>
                </details>
                <details className="gfq__item" data-cat="start" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Is hair loss treatment the same for everyone?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>No. Everyone's hair loss is different, so we offer more than one path forward. Our doctors tailor your hair loss treatment to your unique scalp condition and needs, so that not just the procedure, but the recovery process is suitable to you and your lifestyle.</p>
                    <p>Depending on your stage of hair loss and your assessment, your doctor may recommend Prescription Haircare, preparation and regenerative treatment, an FUE hair transplant, or a combination. Sometimes the right advice is to wait. Every plan is built around you, by AHPRA-registered doctors in Australia.</p>
                  </div>
                </details>
                <details className="gfq__item" data-cat="start" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Am I a good candidate for a hair transplant?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>You may be suitable if you have:</p>
                    <ul className="flex-col gap-[6px]">
                      <li>Male or female pattern hair loss (androgenetic alopecia) and adequate donor hair at the back or sides of your scalp.</li>
                      <li>Stable underlying medical conditions.</li>
                    </ul>
                    <p>We assess your general health, medical history and scalp before determining your suitability for your procedure.</p>
                  </div>
                </details>
                <details className="gfq__item" data-cat="start" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Can I choose my doctor?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Your treatment will be performed and overseen by an AHPRA-registered doctor at Artistic Hair Transplant Centre. Discuss your preferences with your hair growth advisor during the consultation process.</p>
                  </div>
                </details>
                <details className="gfq__item" data-cat="start" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Is the Artistic Clinic practitioner actually a registered doctor?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Yes. All Artistic Hair Transplant Centre doctors across Australia are registered with the Australian Health Practitioner Regulation Agency (AHPRA). Registration requirements vary by profession and scope of practice.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="procedure" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Who performs my hair transplant?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Your treating doctor. They review your case, design your hairline with you and perform your procedure from start to finish using our refined approach to FUE hair transplants, called the Precise Follicle Placement (PFP) method. Your procedure is never handed to a technician, and each doctor performs one procedure a day.</p>
                    <p>Artistic Hair Transplant Centre Medical Director, Dr Adam Cho (MED0001200342, Registered medical practitioner, general registration), leads our national team of 10 experienced hair transplant doctors, who work only on hair restoration. Every procedure in Australia is performed by an AHPRA-registered doctor, and your doctor is there afterwards, with free follow-up for up to 18 months.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="procedure" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>What determines how many grafts I need?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>The number of grafts depends on the size of the thinning or bald areas, your hair thickness, donor hair quality, scalp health and restoration goals. Your doctor will also consider your age, medical history and the stability of your hair loss before recommending a treatment plan.</p>
                    <p>As a general guide:</p>
                    <ul className="flex-col gap-[6px]">
                      <li>Hairline or temple restoration may require around 800–2,000 grafts.</li>
                      <li>Crown restoration may require around 1,000–2,500 grafts.</li>
                      <li>Extensive front-to-back coverage may require 3,500 grafts or more.</li>
                    </ul>
                    <p>These figures are indicative only. Your doctor will provide a personalised recommendation and no-obligation quote following an assessment.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="procedure" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Do I get input into my new hairline design?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Yes. Your input is an important part of the hairline design process. Your doctor will guide you towards a natural-looking result that considers your facial features, existing hairline, hair characteristics and long-term restoration goals.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="procedure" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Will my hair transplant look natural?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Our PFP approach is designed to create natural-looking results by placing follicles in a way that follows the natural angle and direction of hair growth. The procedure aims to improve hair density and coverage while minimising visible scarring. Individual results vary depending on factors such as donor hair quality, scalp health and the extent of hair loss.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="procedure" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Is a hair transplant painful?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Our PFP method is designed to be minimally invasive, and local anaesthetic and pain management are used in every procedure. Some discomfort during recovery, including temporary scalp sensitivity, may occur. Individual experiences and pain thresholds vary.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="procedure" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>What should I be wary of when choosing a hair transplant clinic?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Consider the following potential warning signs before committing to a procedure:</p>
                    <ul className="flex-col gap-[6px]">
                      <li><strong>Limited doctor involvement:</strong> Ask who will plan and perform your procedure and what role registered doctors will have throughout your treatment.</li>
                      <li><strong>High-volume promises:</strong> Be cautious of clinics promising unlimited grafts or offering the same treatment plan to everyone. Your plan should reflect your hair characteristics, donor capacity and scalp health.</li>
                      <li><strong>High-pressure sales tactics:</strong> Be wary of rushed bookings, urgent discounts or pressure to commit before you have had time to consider your options.</li>
                      <li><strong>Lack of transparency:</strong> Your clinic should clearly explain the technique, potential risks, expected recovery, aftercare and total costs.</li>
                    </ul>
                    <p>At Artistic Hair Transplant Centre, treatment plans are personalised, and suitability is assessed before your procedure is recommended.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="recovery" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>How long does it take to recover from a hair transplant?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Initial healing generally occurs over the first few weeks, although complete recovery and a return to unrestricted activities vary between individuals.</p>
                    <p>You may experience redness, scabbing and swelling during the first one to two weeks. Scabbing typically clears over the following weeks, and temporary shedding of transplanted hair may occur. This is commonly known as shock loss and it is a normal part of the hair growth cycle.</p>
                    <p>You may need to take time off work and follow activity restrictions during recovery. Your doctor will provide personalised aftercare instructions and guidance on when you may resume normal activities.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="recovery" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>How long does a hair transplant take to work?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Hair growth varies from person to person. Many patients experience temporary shedding during the first few weeks, followed by gradual regrowth from around three to six months. More visible results often develop by 12 months, while crown areas may take up to 18 months to show their full results.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="recovery" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Are hair transplants permanent, and how long do they last?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Hair transplants are intended to provide long-lasting results. Transplanted follicles are generally taken from areas that are more resistant to dihydrotestosterone (DHT), a hormone associated with pattern hair loss.</p>
                    <p>However, results vary, and a transplant does not stop the natural ageing process or prevent hair loss in untreated areas. Longevity may depend on:</p>
                    <ul className="flex-col gap-[6px]">
                      <li>The stability of your hair loss at the time of the procedure.</li>
                      <li>Your genetics and age.</li>
                      <li>Donor hair quality and scalp health.</li>
                      <li>Post-procedure care and ongoing medical management.</li>
                    </ul>
                    <p>Transplanted hair may gradually become finer or turn grey with age. Even 20 years after a transplant, transplanted hair may continue to grow, while surrounding natural hair may continue to thin or recede.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="recovery" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Is a hair transplant 100% successful?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>No. A hair transplant cannot guarantee a particular result. Factors such as donor hair quality, procedure technique, individual healing, existing medical conditions and aftercare may influence graft survival and the final appearance.</p>
                    <p>Your doctor will discuss realistic expectations, potential risks and your suitability before treatment.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="treatments" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Can I combine other hair growth treatments with a hair transplant?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Yes, depending on your clinical suitability and underlying conditions. We develop personalised treatment plans and may recommend complementary treatments to support your hair health and restoration goals.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="treatments" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Can I take prescription hair medication alongside a hair transplant?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Prescription hair treatments may be recommended alongside a hair transplant to help manage ongoing hair loss and support your overall treatment plan. Some medications may need to be paused for a period after the procedure to allow your scalp to heal.</p>
                    <p>Your doctor will advise you on which treatments to continue, pause or resume and when to do so. Prescription treatments are available following a consultation and assessment of suitability.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="treatments" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>What other treatments does Artistic Hair Transplant Centre offer besides hair transplants?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Depending on your clinical assessment and eligibility, our doctors may recommend:</p>
                    <ul className="flex-col gap-[6px]">
                      <li>Prescription hair treatments, following clinical approval.</li>
                      <li>Growth Factor Therapy, such as platelet-rich fibrin (PRF).</li>
                      <li>Low-Level Light Therapy (LLLT).</li>
                      <li>Deep scalp cleansing treatments.</li>
                      <li>Home-use haircare and support products.</li>
                    </ul>
                    <p>Your doctor may discuss the options most appropriate for your hair health and treatment goals.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="costs" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>How much does a 3,000-graft hair transplant cost in Australia?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>The cost varies by clinic, technique and treatment plan. As a general guide, 3,000 grafts may cost around $15,000–$22,000 in Australia, although prices vary considerably.</p>
                    <p>At Artistic Hair Transplant Centre, procedures typically cost $12,000–$17,000, depending on your individual treatment plan. Your consultation will determine the appropriate number of grafts and the final cost.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="costs" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Can I pay for my hair transplant in instalments?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Yes. We offer flexible payment options through third-party finance providers. Conditions apply, and your hair growth advisor may discuss available options and eligibility.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="costs" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Can I use my superannuation to fund a hair transplant?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Early release of superannuation may be possible under limited Australian Taxation Office (ATO) compassionate grounds criteria. Eligibility depends on your individual circumstances and the ATO's decision. Approval is not guaranteed, and this option should be considered carefully after exploring alternatives.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="costs" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Are there any hidden fees in a hair transplant procedure?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>At Artistic Hair Transplant Centre, we provide a no-obligation quote outlining the costs and inclusions of your treatment plan. Depending on your individual plan, inclusions may cover hairline design with your treating doctor, local anaesthesia where required, the PFP procedure and aftercare.</p>
                    <p>Fees and inclusions may vary between clinics. Ask for a complete written breakdown of consultation charges, procedure fees, anaesthesia, medications, aftercare and any other potential costs before committing to treatment.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="costs" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Is a hair transplant covered by Medicare?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>Hair transplants are generally considered cosmetic procedures and are not covered by Medicare. In limited circumstances, the procedure is required for reconstructive purposes following trauma, burns or certain medical conditions that may qualify for a rebate.</p>
                    <p>Eligibility depends on the specific procedure and applicable Medicare criteria. Check the Medicare website or speak with your doctor or dermatologist for guidance.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="about" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>Where are Artistic Hair Transplant Centre located?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>At Artistic Hair Transplant Centre, we have over 10 years of experience in hair treatments across Australia and New Zealand, with clinics in Sydney, Melbourne, Brisbane, the Gold Coast, Perth and Auckland. We've built a dedicated clinical and support team devoted to building a personalised treatment, procedure and recovery plan.</p>
                    <p>That means local hair restoration, with every procedure in Australia performed by an AHPRA-registered doctor. The same price and standard apply at all six clinics. If you live outside these cities, you can start with a free discovery call or the <a href="#hair-snapshot">free hair snapshot</a> from wherever you are.</p>
                  </div>
                </details>
                <details className="gfq__item is-hidden" data-cat="about" {...({ name: "gfq" } as any)}>
                  <summary className="gfq__q gap-[16px] justify-between list-none min-h-[64px] select-none">
                    <h3>What does the Artistic Clinic video cover?</h3>
                    <span className="gfq__sign flex-none" aria-hidden="true" />
                  </summary>
                  <div className="gfq__a flex-col gap-[10px] max-w-[66em]">
                    <p>In under five minutes, the video at the top of this page explains how Artistic Clinic approaches hair restoration:</p>
                    <ul className="flex-col gap-[6px]">
                      <li>Why the first question at Artistic Clinic is what's actually right for you, not which treatment you want.</li>
                      <li>Why hair restoration is the only thing our doctors do.</li>
                      <li>How your doctor performs your whole procedure, never handed to a technician, and is there for you afterwards.</li>
                      <li>Why the right step is sometimes prescription treatment, a non-surgical option, or waiting.</li>
                      <li>What your Artistic Clinic journey looks like, from your first conversation to seeing a doctor in clinic.</li>
                    </ul>
                    <p>The video has captions, so you can watch it with the sound off.</p>
                  </div>
                </details>
                <p className="gfq__note whitespace-nowrap [clip:rect(0px,0px,0px,0px)]" aria-live="polite">6 questions in Getting started</p>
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
    <section className="shopify-section" id="shopify-section-template--28561294557472__gro_content_form_2026_JBmUxL">
      <div className={"\x62g-custom text-custom"} style={{ "--background": "255 255 255", "--text-color": "255 255 255" } as CSSProperties}>
        <div className="simple-form-section flex-col justify-center [min-height:0px]" id="contact">
          <div className="simple-form-grid gro-booking-layout max-w-[1160px] [@media_screen_and_(min-width:1024px)]:justify-between">
            <div className="simple-text-content gbk__copy flex-col gap-[18px]">
              <h2 className="gbk__h2 text-balance [letter-spacing:-0.025em]">Choose a time <span className="gbk__h2-soft">that suits you</span></h2>
              <div className="gbk__body">
                <p>Whatever stage you're at, the first step is a conversation. Add your details, then choose a free call or a consultation and pick a time that suits you.</p>
              </div>
              <ol className="gbk__steps flex-col">
                <li className="gap-[18px]">
                  <span className="gbk__n justify-center" aria-hidden="true">01</span>
                  <div>
                    <h3>Your details</h3>
                    <p>Name, mobile and email, so we can confirm your booking.</p>
                  </div>
                </li>
                <li className="gap-[18px]">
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
                <a className="gro-phone-pill gro-phone-pill--light gap-[10px] justify-center min-h-[52px] whitespace-nowrap [letter-spacing:0.04em]" href="tel:+254722691272">{"\n              "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                  CALL US INSTEAD
                </a>
              </div>
            </div>
            <div className="simple-form-container justify-center max-w-[560px] [min-width:0px]">
              <div className="hubspot-form-container gbk__card gbk__card--navy" id="hubspot-form-container">
                <div className="gbk__cardhead gap-[12px] justify-between">
                  <p className="gbk__cardtitle">See available times</p>
                  <span className="gbk__chip flex-none min-h-[30px] uppercase [letter-spacing:0.12em]">2 quick steps</span>
                </div>
                <div style={{ width: "100%", minHeight: "640px" }} data-gro-booking="inline" data-gro-ready="1">
                  <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className="[max-width:100%]" style={{ display: "block", width: "100%", border: "0px", background: "transparent", colorScheme: "normal", height: "640px" } as CSSProperties} src={"https://go.groclinics.com.au/booking-embed?mode=inline&origin=https%3A%2F%2Fgroclinics.com.au&v=4"} title="Book a consultation with Artistic Hair Transplant Centre" {...({ allow: "payment", allowtransparency: "true" } as any)} />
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
            <a className="gro-phone-pill gro-phone-pill--light gap-[10px] justify-center min-h-[52px] whitespace-nowrap [letter-spacing:0.04em]" href="tel:+254722691272">{"\n            "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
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
          <div className="footer__wrapper [gap:var(--footer-part-gap)]">
            <div className={"footer__block-list \x65mpty:\x68idden [justify-content:var(--footer-block-list-justify-content,start)]"}>
              <div className="footer__block footer__block--menu max-w-[250px] [gap:var(--footer-block-gap)] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">Our Clinics</p>
                <ul className="v-stack [gap:var(--spacing-3)]" role="list">
                  <li><a className="inline-block link-faded break-all" href="/pages/personal-assessment">Nairobi, Kenya</a></li>
                </ul>
              </div>
              <div className="footer__block footer__block--menu max-w-[250px] [gap:var(--footer-block-gap)] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">About Us</p>
                <ul className="v-stack [gap:var(--spacing-3)]" role="list">
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/our-medical-team">Our Medical Team</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Our Support Team</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Our Mission</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Info Guide</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">FAQ</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/blogs/news">Blog</a>
                  </li>
                </ul>
              </div>
              <div className="footer__block footer__block--menu max-w-[250px] [gap:var(--footer-block-gap)] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">Services</p>
                <ul className="v-stack [gap:var(--spacing-3)]" role="list">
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
              <div className="footer__block footer__block--menu max-w-[250px] [gap:var(--footer-block-gap)] [@media_screen_and_(min-width:700px)]:[flex-shrink:0]">
                <p className="bold">Contact &amp; Support</p>
                <ul className="v-stack [gap:var(--spacing-3)]" role="list">
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Get In Touch</a>
                  </li>
                  <li>
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/personal-assessment">Pricing Form</a>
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
                    <a className={"inline-block link-faded \x62reak-all"} data-rri-open="" data-rri-open-source="footer-support-link" href="/pages/personal-assessment">Risks &amp; Recovery</a>
                  </li>
                </ul>
              </div>
              <div className="footer__block footer__block--gro-logo content-start justify-items-start text-left [gap:var(--spacing-8)]" style={{ "--footer-gro-logo-border-color": "#ffffff", "--footer-gro-logo-padding-desktop": "0px", "--footer-gro-logo-padding-mobile": "48px" } as CSSProperties}>
                <div className="footer__gro-logo-placement" data-alignment="left" data-mobile-alignment="center" data-top-border-desktop="false" data-top-border-mobile="true">
                  <a className="flex-none [max-width:100%]" aria-label="Artistic Hair Transplant Centre" href="/" id="ArtisticBrandLogo-sections--28561283580192__footer-gro-logo">
                    <span className="artistic-wordmark" aria-hidden="true">ARTISTIC<small>HAIR TRANSPLANT CENTRE</small></span>
                  </a>
                </div>
                <div className="footer-risk">
                  <p className="footer-risk__eyebrow uppercase [letter-spacing:0.1em]">IMPORTANT INFORMATION</p>
                  <p className="footer-risk__heading">Risks &amp; Recovery Information</p>
                  <p className="footer-risk__body">Read important information about procedure risks, recovery, limitations, alternatives, and suitability.</p>
                  <a className="footer-risk__button" data-rri-open="" data-rri-open-source="footer-cta" href="/pages/personal-assessment">View PDF</a>
                </div>
              </div>
            </div>
            <div className={"footer__aside \x65mpty:\x68idden [gap:var(--footer-aside-gap)]"}>
              <div className="footer__aside-top justify-between [gap:var(--spacing-8)]">
                <ul className="social-media flex-wrap [gap:var(--spacing-3)_var(--spacing-6)]" role="list">
                  <li>
                    <a className="tap-area" aria-label="Artistic Clinic news" href="/blogs/news" rel="noopener" target="_blank">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M10.183 21.85v-8.868H7.2V9.526h2.983V6.982a4.17 4.17 0 0 1 4.44-4.572 22.33 22.33 0 0 1 2.667.144v3.084h-1.83a1.44 1.44 0 0 0-1.713 1.68v2.208h3.423l-.447 3.456h-2.97v8.868h-3.57Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="Patient images" href="/pages/hair-transplant-before-after" rel="noopener" target="_blank">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2.4c-2.607 0-2.934.011-3.958.058-1.022.046-1.72.209-2.33.446a4.705 4.705 0 0 0-1.7 1.107 4.706 4.706 0 0 0-1.108 1.7c-.237.611-.4 1.31-.446 2.331C2.41 9.066 2.4 9.392 2.4 12c0 2.607.011 2.934.058 3.958.046 1.022.209 1.72.446 2.33a4.706 4.706 0 0 0 1.107 1.7c.534.535 1.07.863 1.7 1.108.611.237 1.309.4 2.33.446 1.025.047 1.352.058 3.959.058s2.934-.011 3.958-.058c1.022-.046 1.72-.209 2.33-.446a4.706 4.706 0 0 0 1.7-1.107 4.706 4.706 0 0 0 1.108-1.7c.237-.611.4-1.31.446-2.33.047-1.025.058-1.352.058-3.959s-.011-2.934-.058-3.958c-.047-1.022-.209-1.72-.446-2.33a4.706 4.706 0 0 0-1.107-1.7 4.705 4.705 0 0 0-1.7-1.108c-.611-.237-1.31-.4-2.331-.446C14.934 2.41 14.608 2.4 12 2.4Zm0 1.73c2.563 0 2.867.01 3.88.056.935.042 1.443.199 1.782.33.448.174.768.382 1.104.718.336.336.544.656.718 1.104.131.338.287.847.33 1.783.046 1.012.056 1.316.056 3.879 0 2.563-.01 2.867-.056 3.88-.043.935-.199 1.444-.33 1.782a2.974 2.974 0 0 1-.719 1.104 2.974 2.974 0 0 1-1.103.718c-.339.131-.847.288-1.783.33-1.012.046-1.316.056-3.88.056-2.563 0-2.866-.01-3.878-.056-.936-.042-1.445-.199-1.783-.33a2.974 2.974 0 0 1-1.104-.718 2.974 2.974 0 0 1-.718-1.104c-.131-.338-.288-.847-.33-1.783-.047-1.012-.056-1.316-.056-3.879 0-2.563.01-2.867.056-3.88.042-.935.199-1.443.33-1.782.174-.448.382-.768.718-1.104a2.974 2.974 0 0 1 1.104-.718c.338-.131.847-.288 1.783-.33C9.133 4.14 9.437 4.13 12 4.13Zm0 11.07a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm0-8.13a4.93 4.93 0 1 0 0 9.86 4.93 4.93 0 0 0 0-9.86Zm6.276-.194a1.152 1.152 0 1 1-2.304 0 1.152 1.152 0 0 1 2.304 0Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="Patient videos" href="/pages/hair-transplant-before-after#patient-videos" rel="noopener" target="_blank">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M20.44 5.243c.929.244 1.66.963 1.909 1.876.451 1.654.451 5.106.451 5.106s0 3.452-.451 5.106a2.681 2.681 0 0 1-1.91 1.876c-1.684.443-8.439.443-8.439.443s-6.754 0-8.439-.443a2.682 2.682 0 0 1-1.91-1.876c-.45-1.654-.45-5.106-.45-5.106s0-3.452.45-5.106a2.681 2.681 0 0 1 1.91-1.876c1.685-.443 8.44-.443 8.44-.443s6.754 0 8.438.443Zm-5.004 6.982L9.792 15.36V9.091l5.646 3.134Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="About Artistic Clinic" href="/#about-us" rel="noopener" target="_blank">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path d="M20.027 10.168a5.125 5.125 0 0 1-4.76-2.294v7.893a5.833 5.833 0 1 1-5.834-5.834c.122 0 .241.011.361.019v2.874c-.12-.014-.237-.036-.36-.036a2.977 2.977 0 0 0 0 5.954c1.644 0 3.096-1.295 3.096-2.94L12.56 2.4h2.75a5.122 5.122 0 0 0 4.72 4.573v3.195" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="tap-area" aria-label="Meet the Artistic Clinic team" href="/pages/our-medical-team" rel="noopener" target="_blank">
                      <svg className="icon" role="presentation" width="27" height="27" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M7.349 5.478a1.875 1.875 0 1 0-3.749 0 1.875 1.875 0 1 0 3.749 0ZM7.092 19.2H3.857V8.78h3.235V19.2ZM12.22 8.78H9.121V19.2h3.228v-5.154c0-1.36.257-2.676 1.94-2.676 1.658 0 1.68 1.554 1.68 2.763V19.2H19.2v-5.715c0-2.806-.605-4.963-3.877-4.963-1.573 0-2.629.863-3.06 1.683h-.044V8.78Z" fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="footer__aside-bottom justify-between [gap:var(--spacing-8)]">
                <ul className={"\x68-stack wrap flex-wrap [gap:var(--spacing-2)]"}>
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
                  <a href="/pages/personal-assessment" rel="noopener" target="_blank" title="Verify LegitScript Approval for www.groclinics.com.au">
                    <img src="/site-assets/4a6947b66f7f9b75.png" alt="LegitScript approved - verify approval for www.groclinics.com.au" width="73" height="79" loading="lazy" />
                  </a>
                </div>
                <p className="text-sm text-subdued [@media_screen_and_(min-width:700px)]:[order:-1]">© 2026, Artistic Hair Transplant Centre AU.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ImportedAsideYourScan() {
  return (
    <aside className="gs-scan" aria-label="Your scan" data-status="1 answer saved">
      <div className="gs-scan-top">
        <b>Your scan</b>
        <span className="gs-live">
          <i />
          <span data-live="">Building</span>
        </span>
      </div>
      <div className="gs-scan-head">
        <svg className="gs-head" data-head="scan" viewBox="0 0 240 296" role="group" aria-label="Scalp map viewed from above. Tap an area to add or remove it.">
          <defs>
            <clipPath id="gs-clip-5">
              <path d="M120 34 C 170 34 198 76 200 128 C 202 196 170 258 120 258 C 70 258 38 196 40 128 C 42 76 70 34 120 34 Z" />
            </clipPath>
          </defs>
          <text className="gs-front-label" x="120" y="11">FRONT · YOUR FOREHEAD</text>
          <path className="gs-base" d="M41 116 C 26 112 22 134 27 150 C 30 160 38 164 43 158" />
          <path className="gs-base" d="M199 116 C 214 112 218 134 213 150 C 210 160 202 164 197 158" />
          <path className="gs-base" d="M111 38 Q120 17 129 38 Z" />
          <path className="gs-base" d="M120 34 C 170 34 198 76 200 128 C 202 196 170 258 120 258 C 70 258 38 196 40 128 C 42 76 70 34 120 34 Z" />
          <g clipPath="url(#gs-clip-5)">
            <path className="gs-mesh" d="M 20 58 Q 120 70 220 58" />
            <path className="gs-mesh" d="M 20 79 Q 120 91 220 79" />
            <path className="gs-mesh" d="M 20 100 Q 120 112 220 100" />
            <path className="gs-mesh" d="M 20 121 Q 120 133 220 121" />
            <path className="gs-mesh" d="M 20 142 Q 120 154 220 142" />
            <path className="gs-mesh" d="M 20 163 Q 120 175 220 163" />
            <path className="gs-mesh" d="M 20 184 Q 120 196 220 184" />
            <path className="gs-mesh" d="M 20 205 Q 120 217 220 205" />
            <path className="gs-mesh" d="M 20 226 Q 120 238 220 226" />
            <path className="gs-z" data-zone="hairline" tabIndex={0} role="button" aria-pressed="false" aria-label="Receding hairline" d="M 96 28 L 144 28 L 146 52 C 134 60 106 60 94 52 Z" />
            <path className="gs-z" data-zone="temples" tabIndex={0} role="button" aria-pressed="false" aria-label="Receding temples" d="M 36 74 C 48 54 68 40 88 34 L 90 54 C 84 66 74 84 62 104 C 52 96 44 86 36 74 Z" />
            <path className="gs-z" data-zone="temples" aria-hidden="true" d="M 204 74 C 192 54 172 40 152 34 L 150 54 C 156 66 166 84 178 104 C 188 96 196 86 204 74 Z" />
            <path className="gs-z" data-zone="front" tabIndex={0} role="button" aria-pressed="false" aria-label="Thinning at the front" d="M 98 62 C 112 68 128 68 142 62 C 152 74 162 90 176 108 C 146 116 94 116 64 108 C 78 90 88 74 98 62 Z" />
            <path className="gs-z" data-zone="mid" tabIndex={0} role="button" aria-pressed="false" aria-label="Thinning on top" d="M 64 118 C 96 126 144 126 176 118 C 188 132 190 150 178 166 C 152 174 88 174 62 166 C 50 150 52 132 64 118 Z" />
            <ellipse className="gs-z" data-zone="crown" tabIndex={0} role="button" aria-pressed="false" aria-label="Thinning crown" cx="120" cy="212" rx="42" ry="32" />
          </g>
          <path className="gs-whorl" d="M 121.5 212.0 L 121.6 212.2 L 121.7 212.3 L 121.8 212.5 L 121.8 212.7 L 121.8 212.9 L 121.7 213.2 L 121.6 213.4 L 121.5 213.6 L 121.3 213.8 L 121.1 214.0 L 120.8 214.2 L 120.6 214.4 L 120.2 214.5 L 119.9 214.6 L 119.5 214.7 L 119.1 214.7 L 118.7 214.7 L 118.2 214.6 L 117.8 214.5 L 117.4 214.4 L 117.0 214.2 L 116.6 213.9 L 116.2 213.7 L 115.9 213.3 L 115.6 213.0 L 115.4 212.6 L 115.2 212.1 L 115.1 211.7 L 115.1 211.2 L 115.1 210.7 L 115.2 210.2 L 115.4 209.7 L 115.7 209.2 L 116.0 208.8 L 116.4 208.3 L 116.9 207.9 L 117.4 207.6 L 118.0 207.3 L 118.6 207.0 L 119.3 206.8 L 120.1 206.7 L 120.8 206.6 L 121.6 206.7 L 122.4 206.8 L 123.2 206.9 L 123.9 207.2 L 124.6 207.5 L 125.3 207.9 L 126.0 208.4 L 126.5 208.9 L 127.0 209.5 L 127.5 210.2 L 127.8 210.9 L 128.0 211.6 L 128.1 212.3 L 128.2 213.1 L 128.1 213.9 L 127.8 214.7 L 127.5 215.5 L 127.1 216.2 L 126.5 216.9 L 125.9 217.6 L 125.1 218.2 L 124.3 218.7 L 123.4 219.2 L 122.4 219.5 L 121.3 219.8 L 120.2 220.0 L 119.1 220.0 L 117.9 220.0 L 116.8 219.8 L 115.7 219.6 L 114.6 219.2 L 113.5 218.7 L 112.5 218.1 L 111.6 217.4 L 110.8 216.7 L 110.1 215.8 L 109.5 214.9 L 109.1 213.9 L 108.8 212.9 L 108.6 211.8 L 108.6 210.7 L 108.7 209.6 L 109.0 208.5 L 109.5 207.5 L 110.1 206.5 L 110.8 205.5 L 111.7 204.6 L 112.7 203.8 L 113.9 203.1 L 115.1 202.5 L 116.4 202.0 L 117.9 201.6 L 119.3 201.4 L 120.8 201.3 L 122.3 201.3 L 123.9 201.5 L 125.4 201.9 L 126.8 202.3 L 128.2 203.0 L 129.5 203.7 L 130.7 204.6 L 131.7 205.6 L 132.7 206.7 L 133.4 207.9 L 134.0 209.2 L 134.4 210.5 L 134.7 211.9 L 134.7 213.3 L 134.6 214.7 L 134.2 216.1 L 133.7 217.4 L 132.9 218.7 L 132.0 220.0 L 130.9 221.1 L 129.6 222.1 L 128.2 223.1 L 126.6 223.8 L 124.9 224.5" />
          <text className="gs-front-label" x="120" y="284">BACK OF YOUR HEAD</text>
        </svg>
        <div className="gs-sweep is-run" style={{ opacity: "0", top: "86%" }} data-sweep="" />
      </div>
      <p className="gs-hint">Viewed from above, face at the top. Tap an area to add it.</p>
      <div className="gs-readout" data-readout="">
        <div className="gs-ro">
          <span>Areas</span>
          <strong>Not sure yet</strong>
        </div>
      </div>
    </aside>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
    };
  }, []);
}

