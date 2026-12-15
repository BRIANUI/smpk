import type { CSSProperties } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getImportedNavMenuKey, useImportedSiteNavigation } from "@/hooks/use-imported-site-navigation";
import capturedCSS from "../styles/pages/pages.hair-transplant-before-after.css?raw";

const artisticPatientGalleryImages = [
  {
    src: "https://static.wixstatic.com/media/949d69_5770681139f7471c8db60bb65c5a910e~mv2.jpg/v1/fill/w_900%2Ch_900%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/949d69_5770681139f7471c8db60bb65c5a910e~mv2.jpg",
    alt: "Patient image from Artistic Hair Transplant Centre’s gallery",
    caption: "Patient gallery",
  },
  {
    src: "https://static.wixstatic.com/media/949d69_352965b6a49946c0b3d87ec6f10fc807~mv2.jpg/v1/fill/w_900%2Ch_760%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Watermark_1595462013655.jpg",
    alt: "Hair restoration patient photo from Artistic Clinic’s FUE treatment page",
    caption: "FUE patient photo",
  },
  {
    src: "https://static.wixstatic.com/media/949d69_ec67b4708d2e49a0aba7a7650321ad00~mv2.jpg/v1/fill/w_900%2Ch_660%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Watermark_1600243151248.jpg",
    alt: "Hair transplant result photo from Artistic Clinic’s FUE treatment page",
    caption: "Hair transplant result",
  },
  {
    src: "https://static.wixstatic.com/media/949d69_948f998ae7f34a1fb0c9c07c014453c1~mv2.jpg/v1/crop/x_151%2Cy_66%2Cw_446%2Ch_397/fill/w_900%2Ch_800%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/hair%20procedure%20done%20artistic%20clinic.jpg",
    alt: "Hair transplant procedure at Artistic Hair Transplant Centre in Nairobi",
    caption: "Hair transplant procedure",
  },
];

export const Route = createFileRoute("/pages_/hair-transplant-before-after")({
  head: () => ({
    meta: [
      { title: "Patient Hair Restoration Gallery | Artistic Hair Transplant Centre" },
      { name: "description", content: "Explore patient images from Artistic Hair Transplant Centre in Nairobi. Individual outcomes vary; contact the clinic for a personal assessment." },
      { property: "og:title", content: "Patient Hair Restoration Gallery | Artistic Hair Transplant Centre" },
      { property: "og:description", content: "Explore patient images from Artistic Hair Transplant Centre in Nairobi. Individual outcomes vary; contact the clinic for a personal assessment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "js native-share--disabled hydrated", "dir": "ltr", "lang": "en", "style": { "--scrollbar-width": "15px" } as import("react").CSSProperties }, body: { "className": "zoom-image--enabled", "data-site-import-popup-incomplete": "document-menu-limit" } } },
  component: Index,
});

function Index() {
  const navigation = useImportedSiteNavigation();
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const [overlayOpen3, setOverlayOpen3] = useState(null as boolean | null);
  const dialogRef2 = useRef<HTMLElement | null>(null);
  const [activeSlide5, setActiveSlide5] = useState(0);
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
  const carouselContent0 = (<>
{activeSlide5 === 0 && <Fragment key={0}>
<div className="gro-hero-slides" id="groHeroSlides-template--28561299177760__gro_hero_banner_results">
  <div className="gro-hero-slide active">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/147fa9aa3a6e376c.avif" alt="Before treatment" srcSet="/site-assets/b6cacadaca25efaf.webp 352w, /site-assets/147fa9aa3a6e376c.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/e2edca60d9035842.avif" alt="After treatment" srcSet="/site-assets/99d404473c72cbb9.webp 352w, /site-assets/e2edca60d9035842.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/ac9c7671d5f4aaf5.avif" alt="Before treatment" srcSet="/site-assets/6d7e4aaa2635316d.webp 352w, /site-assets/ac9c7671d5f4aaf5.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/769a496cd1b725c3.avif" alt="After treatment" srcSet="/site-assets/4572eafd0d9b685c.webp 352w, /site-assets/769a496cd1b725c3.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/8c06b7c5a2d2d8ec.avif" alt="Before treatment" srcSet="/site-assets/53917203aa5d4f89.webp 352w, /site-assets/8c06b7c5a2d2d8ec.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/bbee94653aa52d76.avif" alt="After treatment" srcSet="/site-assets/56b62d613d35bb18.webp 352w, /site-assets/bbee94653aa52d76.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">12 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="gro-hero-treatment">
  <h3 className="gro-hero-treatment-name" style={{ opacity: "1" }} id="groHeroTreatment-template--28561299177760__gro_hero_banner_results">Frontal Restoration</h3>
  <div className="gro-hero-nav"><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + -1 + 4) % 4); }} aria-label="Previous slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="15 18 9 12 15 6" />{"\n                    "}</svg>{"\n                  "}</button><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + 1 + 4) % 4); }} aria-label="Next slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="9 18 15 12 9 6" />{"\n                    "}</svg>{"\n                  "}</button></div>
</div>
<div className="gro-hero-compliance">
  <p className="gro-hero-compliance-text">
    <strong>Individual results vary.</strong>
  </p>
  <div className="metafield-rich_text_field">
    <p>Results shown reflect this patient's experience only and do not indicate outcomes other patients may expect. Procedure performed at Artistic Hair Transplant Centre.</p>
  </div>
  <a className="gro-hero-risk-link" href="/pages/hair-transplant-costs">See full risks and recovery info  →</a>
  <p />
</div>
</Fragment>}
{activeSlide5 === 1 && <Fragment key={1}>
<div className="gro-hero-slides" id="groHeroSlides-template--28561299177760__gro_hero_banner_results">
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/147fa9aa3a6e376c.avif" alt="Before treatment" srcSet="/site-assets/b6cacadaca25efaf.webp 352w, /site-assets/147fa9aa3a6e376c.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/e2edca60d9035842.avif" alt="After treatment" srcSet="/site-assets/99d404473c72cbb9.webp 352w, /site-assets/e2edca60d9035842.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide active">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/ac9c7671d5f4aaf5.avif" alt="Before treatment" srcSet="/site-assets/6d7e4aaa2635316d.webp 352w, /site-assets/ac9c7671d5f4aaf5.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/769a496cd1b725c3.avif" alt="After treatment" srcSet="/site-assets/4572eafd0d9b685c.webp 352w, /site-assets/769a496cd1b725c3.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/8c06b7c5a2d2d8ec.avif" alt="Before treatment" srcSet="/site-assets/53917203aa5d4f89.webp 352w, /site-assets/8c06b7c5a2d2d8ec.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/bbee94653aa52d76.avif" alt="After treatment" srcSet="/site-assets/56b62d613d35bb18.webp 352w, /site-assets/bbee94653aa52d76.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">12 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="gro-hero-treatment">
  <h3 className="gro-hero-treatment-name" style={{ opacity: "1" }} id="groHeroTreatment-template--28561299177760__gro_hero_banner_results">Frontal Restoration</h3>
  <div className="gro-hero-nav"><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + -1 + 4) % 4); }} aria-label="Previous slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="15 18 9 12 15 6" />{"\n                    "}</svg>{"\n                  "}</button><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + 1 + 4) % 4); }} aria-label="Next slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="9 18 15 12 9 6" />{"\n                    "}</svg>{"\n                  "}</button></div>
</div>
<div className="gro-hero-compliance">
  <p className="gro-hero-compliance-text">
    <strong>Individual results vary.</strong>
  </p>
  <div className="metafield-rich_text_field">
    <p>Results shown reflect this patient's experience only and do not indicate outcomes other patients may expect. Procedure performed at Artistic Hair Transplant Centre.</p>
  </div>
  <a className="gro-hero-risk-link" href="/pages/hair-transplant-costs">See full risks and recovery info  →</a>
  <p />
</div>
</Fragment>}
{activeSlide5 === 2 && <Fragment key={2}>
<div className="gro-hero-slides" id="groHeroSlides-template--28561299177760__gro_hero_banner_results">
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/147fa9aa3a6e376c.avif" alt="Before treatment" srcSet="/site-assets/b6cacadaca25efaf.webp 352w, /site-assets/147fa9aa3a6e376c.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/e2edca60d9035842.avif" alt="After treatment" srcSet="/site-assets/99d404473c72cbb9.webp 352w, /site-assets/e2edca60d9035842.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/ac9c7671d5f4aaf5.avif" alt="Before treatment" srcSet="/site-assets/6d7e4aaa2635316d.webp 352w, /site-assets/ac9c7671d5f4aaf5.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/769a496cd1b725c3.avif" alt="After treatment" srcSet="/site-assets/4572eafd0d9b685c.webp 352w, /site-assets/769a496cd1b725c3.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide active">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/8c06b7c5a2d2d8ec.avif" alt="Before treatment" srcSet="/site-assets/53917203aa5d4f89.webp 352w, /site-assets/8c06b7c5a2d2d8ec.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/bbee94653aa52d76.avif" alt="After treatment" srcSet="/site-assets/56b62d613d35bb18.webp 352w, /site-assets/bbee94653aa52d76.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">12 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="gro-hero-treatment">
  <h3 className="gro-hero-treatment-name" style={{ opacity: "1" }} id="groHeroTreatment-template--28561299177760__gro_hero_banner_results">Frontal Restoration</h3>
  <div className="gro-hero-nav"><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + -1 + 4) % 4); }} aria-label="Previous slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="15 18 9 12 15 6" />{"\n                    "}</svg>{"\n                  "}</button><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + 1 + 4) % 4); }} aria-label="Next slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="9 18 15 12 9 6" />{"\n                    "}</svg>{"\n                  "}</button></div>
</div>
<div className="gro-hero-compliance">
  <p className="gro-hero-compliance-text">
    <strong>Individual results vary.</strong>
  </p>
  <div className="metafield-rich_text_field">
    <p>Results shown reflect this patient's experience only and do not indicate outcomes other patients may expect. Procedure performed at Artistic Hair Transplant Centre.</p>
  </div>
  <a className="gro-hero-risk-link" href="/pages/hair-transplant-costs">See full risks and recovery info  →</a>
  <p />
</div>
</Fragment>}
{activeSlide5 === 3 && <Fragment key={3}>
<div className="gro-hero-slides" id="groHeroSlides-template--28561299177760__gro_hero_banner_results">
  <div className="gro-hero-slide active">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/147fa9aa3a6e376c.avif" alt="Before treatment" srcSet="/site-assets/b6cacadaca25efaf.webp 352w, /site-assets/147fa9aa3a6e376c.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/e2edca60d9035842.avif" alt="After treatment" srcSet="/site-assets/99d404473c72cbb9.webp 352w, /site-assets/e2edca60d9035842.avif 600w" width="600" height="750" loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/ac9c7671d5f4aaf5.avif" alt="Before treatment" srcSet="/site-assets/6d7e4aaa2635316d.webp 352w, /site-assets/ac9c7671d5f4aaf5.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/769a496cd1b725c3.avif" alt="After treatment" srcSet="/site-assets/4572eafd0d9b685c.webp 352w, /site-assets/769a496cd1b725c3.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">6 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
  <div className="gro-hero-slide">
    <div className="gro-hero-pair">
      <div className="gro-hero-image-card">
        <img src="/site-assets/8c06b7c5a2d2d8ec.avif" alt="Before treatment" srcSet="/site-assets/53917203aa5d4f89.webp 352w, /site-assets/8c06b7c5a2d2d8ec.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">Before</p>
          <p className="gro-hero-image-time">Day of procedure</p>
        </div>
      </div>
      <div className="gro-hero-image-card">
        <img src="/site-assets/bbee94653aa52d76.avif" alt="After treatment" srcSet="/site-assets/56b62d613d35bb18.webp 352w, /site-assets/bbee94653aa52d76.avif 600w" width="600" height="750" loading="eager" sizes="(max-width: 768px) 100vw, 280px" />
        <div className="gro-hero-image-meta">
          <p className="gro-hero-image-label">After</p>
          <p className="gro-hero-image-time">12 months post procedure</p>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="gro-hero-treatment">
  <h3 className="gro-hero-treatment-name" style={{ opacity: "1" }} id="groHeroTreatment-template--28561299177760__gro_hero_banner_results">Frontal Restoration</h3>
  <div className="gro-hero-nav"><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + -1 + 4) % 4); }} aria-label="Previous slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="15 18 9 12 15 6" />{"\n                    "}</svg>{"\n                  "}</button><button className="gro-hero-nav-btn" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide5(index => (index + 1 + 4) % 4); }} aria-label="Next slide" aria-controls="groHeroSlides-template--28561299177760__gro_hero_banner_results">{"\n                    "}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                      "}<polyline points="9 18 15 12 9 6" />{"\n                    "}</svg>{"\n                  "}</button></div>
</div>
<div className="gro-hero-compliance">
  <p className="gro-hero-compliance-text">
    <strong>Individual results vary.</strong>
  </p>
  <div className="metafield-rich_text_field">
    <p>Results shown reflect this patient's experience only and do not indicate outcomes other patients may expect. Procedure performed at Artistic Hair Transplant Centre.</p>
  </div>
  <a className="gro-hero-risk-link" href="/pages/hair-transplant-costs">See full risks and recovery info  →</a>
  <p />
</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"[data-import-dialog-5=\"open\"]{visibility:visible!important;opacity:1!important;pointer-events:auto!important}[data-import-dialog-5=\"closed\"]{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"}</style>
      <div className="go3670563033" id="hs-web-interactives-top-push-anchor" />
      <a className={"skip-to-content \x73r-only"} href="#main">Skip to content</a>
      <header className="shopify-section shopify-section--header" id="shopify-section-sections--28561286725920__header">
        <header className="header" ref={node => { menuRoot0.current = node; }} onMouseLeave={() => { navigation.setActiveNavMenu(null); navigation.setMoreDropdownOpen(false); }}>
          <div className="header__wrapper">
            <div className="header__left">
              <button className="mobile-menu-button" type="button" aria-label={navigation.mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={navigation.mobileMenuOpen} aria-controls="mobile-navigation" onClick={event => navigation.toggleMobileMenu(event.currentTarget)}>☰</button>
              <a className="header__logo" aria-label="Artistic Hair Transplant Centre" href="/" id="ArtisticBrandLogo-sections--28561286725920__header">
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
                <a className="nav-link" aria-current="page" href="/pages/hair-transplant-before-after">Before &amp; After</a>
                <a className="nav-link" href="/blogs/news">News &amp; Media</a>
                <a className="nav-link" href="/pages/our-medical-team">Our Team</a>
                <a className="nav-link" href="/#about-us">
                    About Us
                    {"\n            "}</a>
              </nav>
            </div>
            <div className="header__actions flex-nowrap gap-[5px]"><a className="button" href="tel:+254722691272">Call Us</a><a className="button book-consult-btn" href="/pages/personal-assessment">Get My Personal Assessment</a></div>
            <div className="mobile-actions"><a className="button" href="tel:+254722691272">Call</a><a className="button" href="/pages/personal-assessment">Assessment</a></div>
            <div className={`mega-menu-dropdown ${navigation.activeNavMenu === "hair-transplant" ? "open" : ""}`} id="mega-menu-hair-transplant" aria-hidden={navigation.activeNavMenu !== "hair-transplant"} inert={navigation.activeNavMenu !== "hair-transplant"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container">
                  <div className="mega-menu-section with-descriptions">
                    <div className="section-title">Hair Transplant Solutions</div>
                    <a href="/">
                      <span className="solution-title">Hair Transplant →</span>
                      <span className="solution-description">A minimally invasive procedure where hairs are extracted individually and restored to thinning areas.</span>
                    </a>
                    <a href="/pages/hair-transplant-costs">
                      <span className="solution-title">Find your pricing →</span>
                      <span className="solution-description">Interested in a hair transplant but unsure about costs? Get a personalised quote based on your specific needs and goals.</span>
                    </a>
                  </div>
                  <div className="mega-menu-section">
                    <div className="section-title">Hair Transplant 101</div>
                    <a href="/pages/hair-transplant-before-after">Before &amp; Afters</a>
                    <a href="/#about-us">Our Method</a>
                    <a href="/pages/our-medical-team">Our Medical Team</a>
                    <a href="/#about-us">Free Info Guide</a>
                    <a href="/pages/personal-assessment">FAQ</a>
                  </div>
                  <div className="mega-menu-section">
                    <div className="section-title">Transplant Clinics</div>
                    <a href="/pages/personal-assessment">Melbourne</a>
                    <a href="/pages/personal-assessment">Sydney</a>
                    <a href="/pages/personal-assessment">Brisbane</a>
                    <a href="/pages/personal-assessment">Perth</a>
                    <a href="/pages/personal-assessment">Gold Coast</a>
                    <button className="more-dropdown-trigger" type="button">
                          More
                        </button>
                    <div className="more-dropdown-content">
                      <p>We also have offerings in: <a href="/pages/personal-assessment" title="Clinic - Adelaide"><strong>Adelaide</strong></a>, <a href="/pages/personal-assessment" title="Hair Transplant Hobart"><span style={{ textDecoration: "underline" }}><strong>Hobart</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Cairns | Natural, Permanent Results"><strong>Cairns,</strong></a> <a href="/pages/personal-assessment" title="Hair Transplant Newcastle"><span style={{ textDecoration: "underline" }}><strong>Newcastle</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Townsville"><strong>Townsville</strong></a>, <a href="/pages/personal-assessment" title="Hair Transplant Sunshine Coast"><span style={{ textDecoration: "underline" }}><strong>Sunshine Coast</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Canberra"><span style={{ textDecoration: "underline" }}><strong>Canberra</strong></span></a>, <a href="/pages/personal-assessment" title="Hair Transplant Wollongong"><span style={{ textDecoration: "underline" }}><strong>Wollongong</strong></span></a>, &amp; <a href="/pages/personal-assessment" title="Hair Transplant Geelong"><span style={{ textDecoration: "underline" }}><strong>Geelong</strong></span></a>.</p>
                    </div>
                  </div>
                </div>
                <div className="blog-mega-menu-section">
                  <div className="section-title">Related Blogs</div>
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
            <div className={`mega-menu-dropdown ${navigation.activeNavMenu === "non-surgical" ? "open" : ""}`} id="mega-menu-non-surgical" aria-hidden={navigation.activeNavMenu !== "non-surgical"} inert={navigation.activeNavMenu !== "non-surgical"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container">
                  <div className="mega-menu-section">
                    <div className="section-title">Non-Surgical Solutions</div>
                    <a href="/pages/personal-assessment">Prescription Haircare</a>
                    <a href="/#prp">Platelet Rich Fibrin</a>
                    <a href="/#prp">Growth Factor Therapy</a>
                    <a href="/pages/personal-assessment">Low Level Light Therapy</a>
                    <a href="/#smp">Scalp Microneedling</a>
                    <a href="/#prp">Exomide Scalp Treatment</a>
                    <a href="/#fue">View All <span className="view-all-arrow">→</span></a>
                  </div>
                  <div className="mega-menu-section">
                    <div className="section-title">Hair Loss 101</div>
                    <a href="/pages/personal-assessment">Stages of Hair Loss</a>
                    <a href="/pages/personal-assessment">Women's Guide to Hair Loss</a>
                  </div>
                  <div className="mega-menu-section">
                    <div className="section-title">Treatment Clinics</div>
                    <a href="/pages/personal-assessment">Artistic Clinic Gold Coast</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Brisbane</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Melbourne</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Sydney</a>
                    <a href="/pages/personal-assessment">Artistic Clinic Perth</a>
                  </div>
                </div>
                <div className="blog-mega-menu-section">
                  <div className="section-title">Related Blogs</div>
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
            <div className={`mega-menu-dropdown ${navigation.activeNavMenu === "scalp-care" ? "open" : ""}`} id="mega-menu-scalp-care" aria-hidden={navigation.activeNavMenu !== "scalp-care"} inert={navigation.activeNavMenu !== "scalp-care"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container">
                  <div className="mega-menu-section">
                    <div className="section-title">Scalp Care Products</div>
                    <a href="/pages/hair-transplant-costs">Hair Growth Supplements</a>
                    <a href="/pages/hair-transplant-costs">Hair Repair Mask</a>
                    <a href="/pages/hair-transplant-costs">Scalp Massager Brush</a>
                    <a href="/pages/hair-transplant-costs">Soothing Shampoo</a>
                    <a href="/pages/hair-transplant-costs">Volume Conditioner</a>
                    <a href="/pages/hair-transplant-costs">Hydrating Conditioner</a>
                    <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
                  </div>
                  <div className="mega-menu-section">
                    <div className="section-title">Scalp Care Bundles</div>
                    <a href="/pages/hair-transplant-costs">Hydrate Duo</a>
                    <a href="/pages/hair-transplant-costs">Volume Duo</a>
                    <a href="/pages/hair-transplant-costs">Hydrate Hair Health Pack</a>
                    <a href="/pages/hair-transplant-costs">Volume Hair Health Pack</a>
                    <a href="/pages/hair-transplant-costs">Hydrate Ultimate Pack</a>
                    <a href="/pages/hair-transplant-costs">Volume Ultimate Pack</a>
                    <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
                  </div>
                </div>
                <div className="blog-mega-menu-section">
                  <div className="section-title">Related Blogs</div>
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
            <div className={`mega-menu-dropdown ${navigation.activeNavMenu === "about-us" ? "open" : ""}`} id="mega-menu-about-us" aria-hidden={navigation.activeNavMenu !== "about-us"} inert={navigation.activeNavMenu !== "about-us"}>
              <div className="mega-menu-content">
                <div className="sub-menu-container">
                  <div className="mega-menu-section">
                    <div className="section-title">About Us</div>
                    <a href="/#about-us">The Artistic Clinic Mission</a>
                    <a href="/pages/our-medical-team">Our Medical Team</a>
                    <a href="/pages/our-medical-team">Our Hair Growth Advisors</a>
                    <a href="/pages/personal-assessment">Careers at Artistic Clinic</a>
                  </div>
                  <div className="mega-menu-section">
                    <div className="section-title">Support</div>
                    <a href="/pages/personal-assessment">Get In Touch</a>
                    <a href="/pages/personal-assessment">Customer Support</a>
                    <a href="/pages/personal-assessment">Marketing Enquiries</a>
                  </div>
                </div>
                <div className="blog-mega-menu-section">
                  <div className="section-title">Related Blogs</div>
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
          <div className="mobile-nav-content">
            <button className="mobile-close-btn" type="button" aria-label="Close menu" onClick={navigation.closeMobileMenu}>×</button>
            <div className="mobile-scroll">
              <div className={`mobile-nav-container ${navigation.mobileSubmenuTitle ? "show-submenu" : ""}`} id="mobile-container">
                <div className="mobile-main-view" onClick={event => { const target = event.target; if (!(target instanceof Element)) return; const link = target.closest("a.menu-link.has-submenu"); if (!(link instanceof HTMLAnchorElement)) return; event.preventDefault(); navigation.openMobileSubmenu(link); }}>
                  <div className="main-menu-content">
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/hair-transplant-costs">
                          Hair Transplant
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/#smp">
                          Non-Surgical
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/#prp">
                          Scalp Care
                        </a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/hair-transplant-before-after">Before &amp; After</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/blogs/news">News &amp; Media</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/pages/our-medical-team">Our Team</a>
                    </div>
                    <div className="menu-item">
                      <a className="menu-link" href="/#about-us">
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
                <div className="mobile-submenu-view" role="region" aria-label={navigation.mobileSubmenuTitle} aria-hidden={!navigation.mobileSubmenuTitle}>
                  <div className="submenu-header"><button className="submenu-back" type="button" aria-label="Back to main menu" onClick={() => { navigation.setMobileSubmenuTitle(""); navigation.setMobileSubmenuMarkup(""); }} /><span className="submenu-title">{navigation.mobileSubmenuTitle}</span></div>
                  <div className="submenu-content" id="mobile-submenu-content" dangerouslySetInnerHTML={{ __html: navigation.mobileSubmenuMarkup }} />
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
          <div>
            <div className="submenu-section">
              <div className="section-title">Non-Surgical Solutions</div>
              <a href="/pages/personal-assessment">Prescription Haircare</a>
              <a href="/#prp">Platelet Rich Fibrin</a>
              <a href="/#prp">Growth Factor Therapy</a>
              <a href="/pages/personal-assessment">Low Level Light Therapy</a>
              <a href="/#smp">Scalp Microneedling</a>
              <a href="/#prp">Exomide Scalp Treatment</a>
              <a href="/#fue">View All <span className="view-all-arrow">→</span></a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Hair Loss 101</div>
              <a href="/pages/personal-assessment">Stages of Hair Loss</a>
              <a href="/pages/personal-assessment">Women's Guide to Hair Loss</a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Treatment Clinics</div>
              <a href="/pages/personal-assessment">Artistic Clinic Gold Coast</a>
              <a href="/pages/personal-assessment">Artistic Clinic Brisbane</a>
              <a href="/pages/personal-assessment">Artistic Clinic Melbourne</a>
              <a href="/pages/personal-assessment">Artistic Clinic Sydney</a>
              <a href="/pages/personal-assessment">Artistic Clinic Perth</a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Related Blogs</div>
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
          <div>
            <div className="submenu-section">
              <div className="section-title">Scalp Care Products</div>
              <a href="/pages/hair-transplant-costs">Hair Growth Supplements</a>
              <a href="/pages/hair-transplant-costs">Hair Repair Mask</a>
              <a href="/pages/hair-transplant-costs">Scalp Massager Brush</a>
              <a href="/pages/hair-transplant-costs">Soothing Shampoo</a>
              <a href="/pages/hair-transplant-costs">Volume Conditioner</a>
              <a href="/pages/hair-transplant-costs">Hydrating Conditioner</a>
              <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Scalp Care Bundles</div>
              <a href="/pages/hair-transplant-costs">Hydrate Duo</a>
              <a href="/pages/hair-transplant-costs">Volume Duo</a>
              <a href="/pages/hair-transplant-costs">Hydrate Hair Health Pack</a>
              <a href="/pages/hair-transplant-costs">Volume Hair Health Pack</a>
              <a href="/pages/hair-transplant-costs">Hydrate Ultimate Pack</a>
              <a href="/pages/hair-transplant-costs">Volume Ultimate Pack</a>
              <a href="/pages/hair-transplant-costs">View All <span className="view-all-arrow">→</span></a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Related Blogs</div>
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
          <div>
            <div className="submenu-section">
              <div className="section-title">About Us</div>
              <a href="/#about-us">The Artistic Clinic Mission</a>
              <a href="/pages/our-medical-team">Our Medical Team</a>
              <a href="/pages/our-medical-team">Our Hair Growth Advisors</a>
              <a href="/pages/personal-assessment">Careers at Artistic Clinic</a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Support</div>
              <a href="/pages/personal-assessment">Get In Touch</a>
              <a href="/pages/personal-assessment">Customer Support</a>
              <a href="/pages/personal-assessment">Marketing Enquiries</a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Related Blogs</div>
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
          <div>
            <div className="submenu-section">
              <div className="section-title">Hair Transplant Solutions</div>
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
              <div className="section-title">Hair Transplant 101</div>
              <a href="/pages/hair-transplant-before-after">Before &amp; Afters</a>
              <a href="/#about-us">Our Method</a>
              <a href="/pages/our-medical-team">Our Medical Team</a>
              <a href="/#about-us">Free Info Guide</a>
              <a href="/pages/personal-assessment">FAQ</a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Transplant Clinics</div>
              <a href="/pages/personal-assessment">Melbourne</a>
              <a href="/pages/personal-assessment">Sydney</a>
              <a href="/pages/personal-assessment">Brisbane</a>
              <a href="/pages/personal-assessment">Perth</a>
              <a href="/pages/personal-assessment">Gold Coast</a>
              <a href="/pages/personal-assessment">Auckland</a>
            </div>
            <div className="submenu-section">
              <div className="section-title">Related Blogs</div>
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
          <div className="privacy-bar__inner">
            <button className="privacy-bar__close" type="button">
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
              <div className={"\x68-stack gap-2"}><button className="button button--sm" type="button">Accept</button><button className="button button--sm button--subdued" type="button">Decline</button></div>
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
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOverlayOpen3(false); }} is="close-button" aria-label="Close">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" />
                </svg>
              </button>
              <div className={"empty-state \x61lign-self-center"}>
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
        <div data-ce="search-drawer" className="search-drawer drawer drawer--lg lov-shadow-1" hidden={openMenu0 === "observed-0" ? undefined : (true)} inert={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { right: "0px", top: "0px", opacity: "1", visibility: "visible" } : ({ right: "0px", top: "0px", opacity: "0", visibility: "hidden", display: "none" })} id="search-drawer" role="dialog" aria-modal="true" data-site-import-open={openMenu0 === "observed-0" ? "true" : "false"} data-site-import-observed-popup="">
          <button style={{ opacity: "1" }} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} part="outside-close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-1">
            <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-1" {...({ focusable: "false" } as any)}>
              <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-1" />
            </svg>
          </button>
          <div part="overlay" data-ce-shadow-root="lov-shadow-1" />
          <div style={{ clipPath: "inset(0 0 0 100% round var(--rounded-sm))" } as CSSProperties} part="content" data-ce-shadow-root="lov-shadow-1">
            <header style={{ opacity: "1" }} part="header" hidden data-ce-shadow-root="lov-shadow-1">
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} part="close-button" is="close-button" aria-label="Close" data-ce-shadow-root="lov-shadow-1">
                <svg className="icon icon-close" role="presentation" strokeWidth="2" width="24" height="24" viewBox="0 0 24 24" data-ce-shadow-root="lov-shadow-1" {...({ focusable: "false" } as any)}>
                  <path d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343" stroke="currentColor" data-ce-shadow-root="lov-shadow-1" />
                </svg>
              </button>
            </header>
            <div style={{ opacity: "0" }} part="body" data-ce-shadow-root="lov-shadow-1">
              <form className={"v-stack gap-5 \x73m:\x67ap-8"} method="get" role="search">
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
        <section className="shopify-section artistic-gallery-hero">
          <div className="section section-full">
            <div className="gro-hero-container">
              <div className="gro-hero-layout">
                <div className="gro-hero-content">
                  <p className="gro-hero-eyebrow">Artistic Hair Transplant Centre · Nairobi</p>
                  <h1 className="gro-hero-heading">Patient before-and-after gallery</h1>
                  <div className="gro-hero-description">
                    <p>Browse patient and treatment photos from Artistic Clinic. Each result is individual; book an assessment to discuss your goals and suitable options.</p>
                  </div>
                  <div className="gro-hero-cta-row">
                    <a className="gro-hero-cta" href="/pages/personal-assessment">Get My Personal Assessment</a>
                    <a className="gro-hero-cta" href="#patient-videos">Watch patient videos</a>
                  </div>
                </div>
                <div className="artistic-patient-gallery-grid" aria-label="Patient and treatment photos from Artistic Hair Transplant Centre">
                  {artisticPatientGalleryImages.map((image) => (
                    <figure className="artistic-patient-gallery-card" key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionArtisticPatientVideos />
        <section className="shopify-section">
          <div className="section section-full">
            <section className="gms" id="contact" aria-labelledby="artistic-gallery-contact-heading">
              <div className="gms__wrap max-w-[1240px]">
                <div className="gms__copy flex-col gap-[16px]">
                  <span className="gms__lead uppercase [letter-spacing:0.12em]">Artistic Hair Transplant Centre · Nairobi</span>
                  <h2 className="gms__h2 text-balance [letter-spacing:-0.02em]" id="artistic-gallery-contact-heading">Want to understand your options?</h2>
                  <p className="gms__p">Contact our team to discuss FUE hair transplant, scalp micropigmentation and hair restoration care.</p>
                  <a className="gro-hero-cta self-start" href="tel:+254722691272">Call +254 722 691 272</a>
                </div>
              </div>
            </section>
          </div>
        </section>
        <ImportedFooter />
      </main>
      <div style={{ height: "0px", width: "0px", position: "fixed", visibility: "hidden", overflow: "hidden", zIndex: "-100", margin: "0px", padding: "0px", border: "0px" } as CSSProperties} tabIndex={-1} aria-hidden="true" id="web-pixels-manager-sandbox-container" />
      <div className="shopify-section" id="shopify-section-gro-booking-modal" />
      <div className="shopify-section" id="shopify-section-gro-booking-cta">
        <div className="gro-booking-cta" id="gro-booking-cta-gro-booking-cta" data-ready="true">
          <a className="gro-booking-cta__button gro-booking-cta__button--filled whitespace-nowrap" aria-label="BOOK NOW" href="/pages/personal-assessment">BOOK NOW
      </a>
          <a className="gro-booking-cta__button gro-booking-cta__button--icon-circle whitespace-nowrap" aria-label="Call" hidden href="tel:+254722691272">
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.14.99.38 1.95.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.32 1.82.56 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
      <div className="shopify-section" id="shopify-section-gro-rri-modal">
        <dialog className="rriModal" id="gro-rri-modal" aria-labelledby="gro-rri-modal-heading">
          <div className="rriModal__card">
            <button className="rriModal__close" type="button" aria-label={"Close Risk & Recovery information"}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="rriModal__scroll">
              <span className="rri__eyebrow">IMPORTANT INFORMATION</span>
              <h2 className="rri__heading h2">Hair Transplant Procedure Risk &amp; Recovery Information</h2>
              <div className="rri__notice">
                <div className="prose">
                  <div className="metafield-rich_text_field">
                    <p>This document provides general information about hair transplant procedures, including associated risks and recovery. It is intended for public access and does not replace a clinical consultation with a registered medical practitioner. All procedures at Artistic Hair Transplant Centre are performed by registered medical practitioners. Individual outcomes, risks, and recovery timelines vary. Speak with your Artistic Clinic doctor for information specific to your situation.</p>
                  </div>
                </div>
              </div>
              <div className="rri__sections">
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">1. What Is a Hair Transplant Procedure?</h3>
                  <div className="prose">
                    <div className="metafield-rich_text_field">
                      <p>A hair transplant is a medical procedure in which hair follicles are extracted from a donor area (typically the back or sides of the scalp) and implanted into areas experiencing hair thinning or loss. At Artistic Hair Transplant Centre, this is performed using the Follicular Unit Extraction (FUE) technique.</p>
                      <p>The procedure involves the use of local anaesthetic, small circular incisions to extract individual follicular units, and their implantation into the recipient area. It is performed under sterile conditions by a registered medical practitioner.</p>
                      <p>Hair transplants are a higher risk non-surgical cosmetic procedure. They require careful consideration, a thorough clinical consultation, and informed decision-making. This document is designed to support that process.</p>
                    </div>
                  </div>
                </div>
                <div className="rri__section">
                  <h3 className="rri__section-heading h5">2. Alternative Options</h3>
                  <div className="prose">
                    <div className="metafield-rich_text_field">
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
                    <div className="metafield-rich_text_field">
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
                    <div className="metafield-rich_text_field">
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
                    <div className="metafield-rich_text_field">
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
                    <div className="metafield-rich_text_field">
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
                    <div className="metafield-rich_text_field">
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
                    <div className="metafield-rich_text_field">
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
              <div className="rri__footer">
                <p className="rri__meta">Version 1.0 · Last updated 7 May 2026</p>
                <a className="rri__pdf-button whitespace-nowrap" href="/pages/hair-transplant-costs">Download Full PDF</a>
              </div>
              <div className="rri__disclaimer prose">
                <div className="metafield-rich_text_field">
                  <p>This document is provided for public information purposes only and does not constitute medical advice. It does not replace a clinical consultation with a registered medical practitioner. Individual outcomes vary. Artistic Hair Transplant Centre procedures are performed by registered medical practitioners. This document has been prepared in accordance with AHPRA Guidelines for Advertising Higher Risk Non-Surgical Cosmetic Procedures (September 2025).</p>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </div>
      <div id="shopify-block-AY3pVa3ZJR0E3aHF6e__10436698916776057164" />
      <div id="shopify-block-ARExFU25Wa0dyOGZGU__6251270934270006384" />
      <div className="gro-lightbox" id="groLightbox" aria-hidden="true">
        <div className="gro-lightbox-backdrop" />
        <button className="gro-lightbox-close" aria-label="Close">×</button>
        <div className="gro-lightbox-inner">
          <div className="gro-lightbox-desktop">
            <div className="gro-lightbox-slot">
              <img alt="Before" />
              <span className="gro-lightbox-label">BEFORE</span>
            </div>
            <div className="gro-lightbox-slot">
              <img alt="After" />
              <span className="gro-lightbox-label">AFTER</span>
            </div>
          </div>
          <div className="gro-lightbox-mobile">
            <button className="gro-lightbox-prev" aria-label="Previous">‹</button>
            <div className="gro-lightbox-mobile-wrap">
              <img alt="" />
              <span className="gro-lb-label-mobile" />
            </div>
            <button className="gro-lightbox-next" aria-label="Next">›</button>
          </div>
          <div className="gro-lightbox-dots">
            <span className="gro-lightbox-dot" />
            <span className="gro-lightbox-dot" />
          </div>
        </div>
      </div>
      <div data-ce="shop-cart-sync" />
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

function ImportedSectionArtisticPatientVideos() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const videos = [
    { id: "01BY3bLQenU", title: "Hair Transplant Surgery Day in Nairobi, Kenya | COOPSCORNER", detail: "Hair transplant procedure at Artistic Hair Transplant Centre" },
    { id: "l8-zbqBpvMs", title: "The BEST Black-Afro Hair Transplant in the WORLD! | COOPSCORNER", detail: "Patient experience in Nairobi" },
    { id: "YXOluZLxN_U", title: "Hairline Transplant in NAIROBI, KENYA! 🇰🇪 | FUE | COOPSCORNER", detail: "FUE hair transplant video" },
  ];

  return (
    <section className="shopify-section" id="patient-videos" aria-labelledby="artistic-patient-videos-heading">
      <div className={"bg-custom text-custom"} style={{ "--background": "255 255 255", "--text-color": "51 51 51" } as CSSProperties}>
        <div className="gro-testimonials-video gro-shell-root" style={{ "--gtv-bg": "#ffffff", "--gtv-text": "#333333", "--gtv-heading": "#000000", "--gtv-subheading": "#361677", "--gtv-name": "#000000", "--gtv-details": "#575370", "--gtv-btn-bg": "#361677", "--gtv-btn-text": "#ffffff", "--gtv-cols": "3", "--gtv-aspect": "16/9", "--gtv-radius": "8px", "--gtv-mobile-btn-align": "left" } as CSSProperties}>
          <div className="gro-testimonials-video__inner gro-shell">
            <div className="gro-testimonials-video__head">
              <div>
                <p className="gro-testimonials-video__tagline">Patient Videos</p>
                <h2 className="gro-testimonials-video__heading" id="artistic-patient-videos-heading">Hair transplant stories from Artistic Hair Transplant Centre</h2>
              </div>
              <div className="gro-testimonials-video__button-wrap--desktop">
                <a className="gro-testimonials-video__button whitespace-nowrap" href="/pages/hair-transplant-before-after#patient-videos">More Patient Videos</a>
              </div>
            </div>
            <div className="gro-testimonials-video__grid">
              {videos.map((video) => (
                <article className="gro-testimonials-video__card" key={video.id}>
                  <div className="gro-testimonials-video__media-wrap">
                    <div className="gro-video gro-testimonials-video__media [container-type:inline-size]" style={{ "--gro-video-aspect": "16/9" } as CSSProperties}>
                      {activeVideo === video.id ? (
                        <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
                      ) : (
                        <button className="gro-video__activator" type="button" onClick={() => setActiveVideo(video.id)} aria-label={`Play ${video.title}`}>
                          <img className="gro-video__poster" src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt={`YouTube thumbnail: ${video.title}`} width="480" height="360" loading="lazy" decoding="async" />
                          <span className="gro-video__play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="6,3 21,12 6,21" /></svg></span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="gro-testimonials-video__info">
                    <h3 className="gro-testimonials-video__name">{video.title}</h3>
                    <div className="gro-testimonials-video__details-row"><p className="gro-testimonials-video__details">{video.detail}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionChosenByOver15() {
  useEffect(() => {
    const section = document.getElementById("shopify-section-template--28561299177760__gro_results_cKfdyx");
    if (!section) return;
    const panel = section.querySelector<HTMLElement>("#groFilterPanel");
    const overlay = section.querySelector<HTMLElement>("#groFilterOverlay");
    const trigger = section.querySelector<HTMLButtonElement>("#groFilterToggleBtn");
    const setFilterPanelOpen = (open: boolean) => {
      panel?.classList.toggle("active", open);
      overlay?.classList.toggle("active", open);
      panel?.setAttribute("aria-hidden", String(!open));
      overlay?.setAttribute("aria-hidden", String(!open));
      if (panel) panel.inert = !open;
      trigger?.setAttribute("aria-expanded", String(open));
      if (open) panel?.querySelector<HTMLButtonElement>("#groClosePanelBtn")?.focus();
      else trigger?.focus();
    };
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const detailsToggle = event.target.closest(".gro-details-toggle");
      if (detailsToggle instanceof HTMLButtonElement) {
        const open = !detailsToggle.classList.contains("active");
        detailsToggle.classList.toggle("active", open);
        detailsToggle.nextElementSibling?.classList.toggle("active", open);
        detailsToggle.setAttribute("aria-expanded", String(open));
        return;
      }
      if (event.target.closest("#groFilterToggleBtn")) {
        setFilterPanelOpen(true);
        return;
      }
      if (event.target.closest("#groClosePanelBtn, #groFilterOverlay")) {
        setFilterPanelOpen(false);
        return;
      }
      if (event.target.closest("#groClearAllBtn, #groClearFiltersBtn")) {
        section.querySelectorAll<HTMLInputElement>('.gro-filter-option input[type="checkbox"]').forEach(input => {
          input.checked = false;
        });
        return;
      }
      if (event.target.closest("#groApplyFiltersBtn")) setFilterPanelOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && panel?.classList.contains("active")) setFilterPanelOpen(false);
    };
    if (panel) panel.inert = true;
    section.querySelectorAll<HTMLButtonElement>(".gro-details-toggle").forEach(button => {
      button.setAttribute("aria-expanded", "false");
    });
    section.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      section.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__gro_results_cKfdyx">
      <div className={"\x62g-custom"} style={{ "--background": "255 255 255" } as CSSProperties}>
        <div className="gro-results-container" id="groResults">
          <div className="gro-results-header">
            <h5>HAIR RESTORATION RESULTS</h5>
            <h2 className="gro-results-heading">Chosen by over 15,000 Australians and New Zealanders for hair restoration.</h2>
          </div>
          <div className="gro-compliance">
            <div className="gro-compliance-text">
              <div className="metafield-rich_text_field">
                <p>Based on Artistic Hair Transplant Centre’ internal data across Australia &amp; NZ from 2014-2025. Support may include procedures, treatments or services. Results vary. Procedures carry risk. Results vary between individuals</p>
              </div>
            </div>
            <div className="gro-compliance-risk">
              <a className="gro-risk-link" href="/pages/hair-transplant-costs">
                  See full risks
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                "}<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />{"\n                "}<polyline points="15 3 21 3 21 9" />{"\n                "}<line x1="10" y1="14" x2="21" y2="3" />{"\n              "}</svg>{"\n            "}</a>
            </div>
          </div>
          <div className="gro-filter-bar" id="groFilterBar">
            <div className="gro-filter-bar-left">
              <button className="gro-filter-toggle-btn" id="groFilterToggleBtn" aria-controls="groFilterPanel" aria-expanded="false">{"\n            "}<span>⚙</span>{"\n            "}<span>FILTER RESULTS</span>{"\n          "}</button>
              <div className="gro-filter-pills-and-clear">
                <div className="gro-active-filters" id="groActiveFilters" />
                <button className="gro-clear-filters-btn whitespace-nowrap" style={{ display: "none" }} id="groClearFiltersBtn">Clear Filters</button>
              </div>
            </div>
            <div className="gro-results-count whitespace-nowrap" id="groResultsCount">Showing 1-9 of 110 results</div>
          </div>
          <div className="gro-filter-overlay" id="groFilterOverlay" aria-hidden="true" />
          <div className="gro-filter-panel" id="groFilterPanel" role="dialog" aria-modal="true" aria-labelledby="groFilterPanelTitle" aria-hidden="true" inert>
            <div className="gro-filter-panel-header">
              <h3 id="groFilterPanelTitle">Filter Results</h3>
              <button className="gro-close-panel-btn" id="groClosePanelBtn" type="button" aria-label="Close result filters">×</button>
            </div>
            <div className="gro-filter-panel-content">
              <div className="gro-filter-group">
                <div className="gro-filter-group-title">Age Range</div>
                <div className="gro-filter-option"><input type="checkbox" id="age-20s" defaultValue="20s" /><label htmlFor="age-20s">20's</label></div>
                <div className="gro-filter-option"><input type="checkbox" id="age-30s" defaultValue="30s" /><label htmlFor="age-30s">30's</label></div>
                <div className="gro-filter-option"><input type="checkbox" id="age-40s" defaultValue="40s" /><label htmlFor="age-40s">40's</label></div>
                <div className="gro-filter-option"><input type="checkbox" id="age-50plus" defaultValue="50+" /><label htmlFor="age-50plus">50+</label></div>
              </div>
              <div className="gro-filter-group">
                <div className="gro-filter-group-title">Condition</div>
                <div className="gro-filter-option"><input type="checkbox" id="condition-receding" defaultValue="receding" /><label htmlFor="condition-receding">Receding</label></div>
                <div className="gro-filter-option"><input type="checkbox" id="condition-thinning" defaultValue="thinning" /><label htmlFor="condition-thinning">Thinning</label></div>
                <div className="gro-filter-option"><input type="checkbox" id="condition-balding" defaultValue="balding" /><label htmlFor="condition-balding">Balding</label></div>
              </div>
              <div className="gro-filter-group">
                <div className="gro-filter-group-title">Doctor</div>
                <div id="groDoctorFilters">
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-adam-cho" defaultValue="Dr Adam Cho" />
                    <label htmlFor="doctor-dr-adam-cho">Dr Adam Cho</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-anwar-al-abedi" defaultValue="Dr Anwar Al-Abedi" />
                    <label htmlFor="doctor-dr-anwar-al-abedi">Dr Anwar Al-Abedi</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-david-ballantyne" defaultValue="Dr David Ballantyne" />
                    <label htmlFor="doctor-dr-david-ballantyne">Dr David Ballantyne</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-diana-phan" defaultValue="Dr Diana Phan" />
                    <label htmlFor="doctor-dr-diana-phan">Dr Diana Phan</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-gamze-aksakal" defaultValue="Dr Gamze Aksakal" />
                    <label htmlFor="doctor-dr-gamze-aksakal">Dr Gamze Aksakal</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-hisham-khalid" defaultValue="Dr Hisham Khalid" />
                    <label htmlFor="doctor-dr-hisham-khalid">Dr Hisham Khalid</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-jack-yeoman" defaultValue="Dr Jack Yeoman" />
                    <label htmlFor="doctor-dr-jack-yeoman">Dr Jack Yeoman</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-kristy-truong" defaultValue="Dr Kristy Truong" />
                    <label htmlFor="doctor-dr-kristy-truong">Dr Kristy Truong</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-leo-chong" defaultValue="Dr Leo Chong" />
                    <label htmlFor="doctor-dr-leo-chong">Dr Leo Chong</label>
                  </div>
                  <div className="gro-filter-option">
                    <input type="checkbox" id="doctor-dr-muchi-mandishona" defaultValue="Dr Muchi Mandishona" />
                    <label htmlFor="doctor-dr-muchi-mandishona">Dr Muchi Mandishona</label>
                  </div>
                </div>
              </div>
            </div>
            <div className="gro-filter-panel-footer"><button className="gro-clear-all-btn" id="groClearAllBtn">Clear All</button><button className="gro-apply-filters-btn" id="groApplyFiltersBtn">Apply Filters</button></div>
          </div>
          <div id="groResultsContainer">
            <div className="gro-results-grid">
              <div className="gro-mobile-rows">
                <div className="gro-mobile-row">
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/a895bb4fe3c963b9.avif" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 12 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/239c5b9b327c7ce2.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Muchi Mandishona</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0002186052</p>
                        <p className="gro-detail-note">5313 Hairs | 2268 Grafts </p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 36</span>
                    <span>Receding</span>
                    <span>Thinning</span>
                    <span>Hair Transplant</span>
                    <span>12 months</span>
                  </div>
                </div>
              </div>
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/25bca22cc942edab.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 6 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/3654083ece29b7be.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Kristy Truong</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0002351485</p>
                        <p className="gro-detail-note">6969 Hairs | 3695 Grafts</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 49</span>
                    <span>Receding</span>
                    <span>Hair Transplant</span>
                    <span>6 months</span>
                  </div>
                </div>
              </div>
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/d5219ed4407c47b7.avif" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 9 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/ebee446c02d19b11.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Anwar Al-Abedi</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0002571399</p>
                        <p className="gro-detail-note">8392 Hairs | 3628 Grafts</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 46</span>
                    <span>Thinning</span>
                    <span>Balding</span>
                    <span>Hair Transplant</span>
                    <span>9 months</span>
                  </div>
                </div>
              </div>
                </div>
                <div className="gro-mobile-row">
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/c29f145d9b1280ea.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 12 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/049ede42db3229d7.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Adam Cho</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0001200342</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Receding</span>
                    <span>Balding</span>
                    <span>Hair Transplant</span>
                    <span>12 months</span>
                  </div>
                </div>
              </div>
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/3a67e1a3993bf021.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 12 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/281a9482226c48ea.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr David Ballantyne</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0001212633</p>
                        <p className="gro-detail-note">11500 Hairs | 4500 Grafts</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 26</span>
                    <span>Receding</span>
                    <span>Balding</span>
                    <span>Hair Transplant</span>
                    <span>12 months</span>
                  </div>
                </div>
              </div>
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/ad7af5c08e52d31f.avif" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 14 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/90f1b035a71ef897.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Diana Phan</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0001202627</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 29</span>
                    <span>Receding</span>
                    <span>Hair Transplant</span>
                    <span>14 months</span>
                  </div>
                </div>
              </div>
                </div>
                <div className="gro-mobile-row">
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/27a2d627f11ee09a.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 6 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/d4c43ac71d328bed.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Gamze Aksakal</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0002059035</p>
                        <p className="gro-detail-note">6265 Hairs | 2233 Grafts</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 46</span>
                    <span>Receding</span>
                    <span>Thinning</span>
                    <span>Hair Transplant</span>
                    <span>6 months</span>
                  </div>
                </div>
              </div>
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/7a2ee2de57029ba2.webp" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 12 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/dc682a7a68a4bd73.avif" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Adam Cho</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0001200342</p>
                        <p className="gro-detail-note">11383 Hairs | 4487 Grafts </p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 28</span>
                    <span>Receding</span>
                    <span>Balding</span>
                    <span>Hair Transplant</span>
                    <span>12 months</span>
                  </div>
                </div>
              </div>
              <div className="gro-result-card">
                <div className="gro-result-images">
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">BEFORE</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/f8d150fd686cab69.avif" alt="" loading="lazy" />
                    </button>
                  </div>
                  <div className="gro-img-slot">
                    <span className="gro-img-label whitespace-nowrap">AFTER · 12 months</span>
                    <button className="gro-lightbox-trigger" aria-label="View image larger">
                      <img src="/site-assets/47dcbd88079d24b1.avif" alt="" loading="lazy" />
                    </button>
                  </div>
                </div>
                <div className="gro-result-info">
                  <div className="gro-details-dropdown">
                    <button className="gro-details-toggle">
                      <span>Details</span>
                      <svg className="gro-details-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div className="gro-details-content">
                      <div className="gro-details-inner">
                        <span className="gro-preforming-doctor">Performed by Dr Adam Cho</span>
                        <p className="gro-reg-number">Medical Practitioner - AHPRA No. MED0001200342</p>
                        <p className="gro-detail-note">10360 hairs | 4152 grafts</p>
                        <div className="metafield-rich_text_field">
                          <p>Results are specific to this patient and may not reflect outcomes others may experience. Individual results vary. Hair transplant procedures carry risk. Book a consultation to discuss your suitability and what to expect. </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gro-tags">
                    <span>Age 30</span>
                    <span>Receding</span>
                    <span>Balding</span>
                    <span>Hair Transplant</span>
                    <span>12 months</span>
                  </div>
                </div>
              </div>
                </div>
              </div>
            </div>
          </div>
          <div className="gro-pagination" id="groPagination">
            <button className="gro-pagination-btn" disabled>←</button>
            <button className="gro-pagination-number active">1</button>
            <button className="gro-pagination-number">2</button>
            <button className="gro-pagination-number">3</button>
            <button className="gro-pagination-number">4</button>
            <button className="gro-pagination-number">5</button>
            <button className="gro-pagination-btn">→</button>
          </div>
          <div className="gro-results-btn-container" style={{ display: "none" }} id="groCtaContainer">
            <a className="button" href="/pages/hair-transplant-before-after">See More Results</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWeUnderstandCostMatters() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__gro_payment_plans_XDN9eK">
      <div className={"\x62g-custom text-custom"} style={{ "--text-color": "255 255 255" } as CSSProperties}>
        <div className="gro-payment-plans-shell">
          <div className="gro-payment-plans-card">
            <div className="gro-payment-plans-content">
              <div className="gro-payment-plans-content-inner">
                <p className="gro-payment-plans-eyebrow">Payment Plans</p>
                <h2 className="gro-payment-plans-heading">We understand cost matters, here's how we can help.</h2>
                <div className="gro-payment-plans-text">
                  <p><a href="/pages/hair-transplant-costs">Hair transplant costs</a> vary depending on individual needs and clinical recommendations. Artistic Hair Transplant Centre offers flexible payment options for eligible patients, with all treatments subject to medical assessment and approval. <span className="gro-payment-plans-tooltip"><span className="gro-payment-plans-tooltip-icon align-middle" tabIndex={0} aria-describedby="gro-payment-plans-tip-template--28561299177760__gro_payment_plans_XDN9eK">i</span><span className="gro-payment-plans-tooltip-text" id="gro-payment-plans-tip-template--28561299177760__gro_payment_plans_XDN9eK" role="tooltip">Finance options are provided through third-party lenders. Eligibility criteria and approval apply. Payment plans are not a recommendation or endorsement and do not imply treatment suitability or guaranteed outcomes. All treatments are subject to medical assessment.</span></span></p>
                </div>
                <div className="gro-payment-plans-mobile-disclaimer">Finance options are provided through third-party lenders. Eligibility criteria and approval apply. Payment plans are not a recommendation or endorsement and do not imply treatment suitability or guaranteed outcomes. All treatments are subject to medical assessment.</div>
                <div className="gro-payment-plans-button-wrapper">
                  <a className="button" href="/pages/personal-assessment">BOOK A CONSULT</a>
                </div>
              </div>
            </div>
            <div className="gro-payment-plans-accordion">
              <div className="gro-payment-plans-accordion-wrapper">
                <details className="gro-payment-plans-item [interpolate-size:allow-keywords]" {...({ name: "gro-payment-plans-template--28561299177760__gro_payment_plans_XDN9eK" } as any)}>
                  <summary className="gro-payment-plans-question"><span>Finance with HandyPay</span><svg className="gro-payment-plans-chevron" width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n                      "}<path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />{"\n                    "}</svg></summary>
                  <div className="gro-payment-plans-answer">
                    <div className="metafield-rich_text_field">
                      <p>We've partnered with award-winning finance provider Handypay, so that you can access a simple, affordable payment plan and get your treatment started today.</p>
                      <p>To be eligible for a Handypay payment plan you must:</p>
                      <ul>
                        <li>Be 18 years of age or older</li>
                        <li>Be a citizen or permanent resident of Australia</li>
                        <li>Have no outstanding or unpaid defaults</li>
                        <li>Have no history of bankruptcy, nor be party to court judgment</li>
                        <li>Not be in hardship with a different financial provider</li>
                        <li>Have a regular income via active employment, whether employed or self-employed</li>
                        <li>Meet Handypay's credit eligibility criteria</li>
                      </ul>
                      <p>Get started with HandyPay: <a href="/pages/personal-assessment">https://groclinics.com.au/pages/gro-x-handypay</a></p>
                    </div>
                  </div>
                </details>
                <details className="gro-payment-plans-item [interpolate-size:allow-keywords]" {...({ name: "gro-payment-plans-template--28561299177760__gro_payment_plans_XDN9eK" } as any)}>
                  <summary className="gro-payment-plans-question"><span>Finance with Humm</span><svg className="gro-payment-plans-chevron" width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n                      "}<path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />{"\n                    "}</svg></summary>
                  <div className="gro-payment-plans-answer">
                    <div className="metafield-rich_text_field">
                      <p>We've partnered with Humm to offer payment plans. These may allow you to spread out the cost of hair transplant procedures over time.<br /><br />
    Approval is subject to Humm's terms, fees, and conditions. Speak with a consultant to learn what's available and how to apply.</p>
                    </div>
                  </div>
                </details>
                <details className="gro-payment-plans-item [interpolate-size:allow-keywords]" {...({ name: "gro-payment-plans-template--28561299177760__gro_payment_plans_XDN9eK" } as any)}>
                  <summary className="gro-payment-plans-question"><span>Finance with TLC</span><svg className="gro-payment-plans-chevron" width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n                      "}<path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />{"\n                    "}</svg></summary>
                  <div className="gro-payment-plans-answer">
                    <div className="metafield-rich_text_field">
                      <p>Artistic Hair Transplant Centre works with TLC to offer flexible payment terms. Our internal team can assist you in exploring up to 9 available funding lines.</p>
                      <p>Eligibility criteria apply. Lending is subject to third-party approval. Your consultant can walk you through available options and help you apply.</p>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhatYouCanExpect() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__phases_of_transplant_M4qgYF">
      <div className={"\x62g-custom text-custom"} style={{ "--background": "244 242 239", "--text-color": "51 51 51" } as CSSProperties}>
        <div className="hair-phases-container" id="process">
          <div className="hair-phases-header">
            <p className="hair-phases-eyebrow">The Journey</p>
            <h2 className="hair-phases-heading" style={{ color: "rgb(0, 0, 0)" }}>What You Can Expect from a Hair Transplant with Artistic Clinic</h2>
            <div className="hair-phases-description" style={{ color: "rgb(51, 51, 51)" }}>
              <p>Below is a general overview of how recovery and regrowth may progress after a hair transplant with Artistic Hair Transplant Centre. This timeline is based on clinical observations. Outcomes and timelines vary between individuals. <span className="hair-phases-tooltip-trigger align-middle" style={{ borderColor: "rgb(54, 22, 119)", color: "rgb(54, 22, 119)" }}>𝑖</span></p>
            </div>
            <div className="hair-phases-tooltip-paragraph" style={{ display: "none" }} id="hair-phases-tooltip-paragraph">
              <p>This timeline is a general guide based on clinical observations. Every person’s recovery and results vary depending on individual factors. Images are for illustrative purposes only and do not guarantee outcomes. All medical procedures carry risk. Always consult a qualified healthcare provider before making any treatment decisions.</p>
            </div>
          </div>
          <div className="hair-phases-grid [@media_screen_and_(max-width:768px)]:[scrollbar-width:none]">
            <div className="hair-phase-card">
              <div className="hair-phase-image-wrapper"><span className="hair-phase-number">1</span><img className="hair-phase-image" src="/site-assets/5b2b6bb216cd9721.avif" alt="Personalised Planning" loading="lazy" /></div>
              <div className="hair-phase-content">
                <h3 className="hair-phase-title">Personalised Planning</h3>
                <p className="hair-phase-timeframe">0 months</p>
                <ul className="hair-phase-list">
                  <li>Start with a discovery call to discuss your goals and learn more about available services.</li>
                  <li>Attend an in-clinic consultation to review your hair concerns and treatment options.</li>
                  <li>On the day of your procedure, meet with your doctor to finalise your personalised plan, confirm medical suitability, and walk through what to expect.</li>
                </ul>
              </div>
            </div>
            <div className="hair-phase-card">
              <div className="hair-phase-image-wrapper"><span className="hair-phase-number">2</span><img className="hair-phase-image" src="/site-assets/6de5c84cc76f00c6.avif" alt="Recovery Phase" loading="lazy" /></div>
              <div className="hair-phase-content">
                <h3 className="hair-phase-title">Recovery Phase</h3>
                <p className="hair-phase-timeframe">0–3 months</p>
                <ul className="hair-phase-list">
                  <li>Temporary redness, swelling or itchiness may occur and typically settles with time.</li>
                  <li>Shedding is expected as part of the natural hair cycle.</li>
                  <li>Follicles begin to stabilise beneath the surface.</li>
                  <li>In some cases, early growth activity may be visible.</li>
                  <li>You’ll receive detailed aftercare instructions and follow-up check-ins.</li>
                </ul>
              </div>
            </div>
            <div className="hair-phase-card">
              <div className="hair-phase-image-wrapper"><span className="hair-phase-number">3</span><img className="hair-phase-image" src="/site-assets/abb5330f3c6e35f1.avif" alt="Growth Phase" loading="lazy" /></div>
              <div className="hair-phase-content">
                <h3 className="hair-phase-title">Growth Phase</h3>
                <p className="hair-phase-timeframe">3–6 months</p>
                <ul className="hair-phase-list">
                  <li>Individuals may begin noticing early signs of hair growth.</li>
                  <li>Hair may appear finer or lighter at first and gradually mature in texture.</li>
                  <li>Density and coverage vary depending on individual factors.</li>
                  <li>Maintaining scalp health through recommended care can support the process.</li>
                </ul>
              </div>
            </div>
            <div className="hair-phase-card">
              <div className="hair-phase-image-wrapper"><span className="hair-phase-number">4</span><img className="hair-phase-image" src="/site-assets/d1320dbd3d98924e.avif" alt="Final Results Phase" loading="lazy" /></div>
              <div className="hair-phase-content">
                <h3 className="hair-phase-title">Final Results Phase</h3>
                <p className="hair-phase-timeframe">6–18 months</p>
                <ul className="hair-phase-list">
                  <li>Hair typically continues to thicken and gain texture over time.</li>
                  <li>Visible changes may occur for some people around the 6-month mark.</li>
                  <li>Final outcomes depend on factors like genetics, age, lifestyle and adherence to aftercare.</li>
                  <li>Ongoing follow-up and consistent haircare may help support long-term results.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAnOverviewOfThe() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__client_video_testimonials_kbUrcJ">
      <div className={"\x62g-custom text-custom"} style={{ "--background": "255 255 255", "--text-color": "51 51 51" } as CSSProperties}>
        <div className="gro-testimonials-video gro-shell-root" style={{ "--gtv-bg": "#ffffff", "--gtv-text": "#333333", "--gtv-heading": "#000000", "--gtv-subheading": "#361677", "--gtv-name": "#000000", "--gtv-details": "#575370", "--gtv-btn-bg": "#361677", "--gtv-btn-text": "#ffffff", "--gtv-cols": "4", "--gtv-aspect": "9/16", "--gtv-radius": "8px", "--gtv-mobile-btn-align": "left" } as CSSProperties}>
          <div className="gro-testimonials-video__inner gro-shell">
            <div className="gro-testimonials-video__head">
              <div>
                <p className="gro-testimonials-video__tagline">Meet the Team, Understand the Process</p>
                <h2 className="gro-testimonials-video__heading">An overview of the people, tools, and techniques used in clinic.</h2>
              </div>
              <div className="gro-testimonials-video__button-wrap--desktop">
                <a className="gro-testimonials-video__button whitespace-nowrap" href="/pages/personal-assessment">BOOK A CONSULT</a>
              </div>
            </div>
            <div className="gro-testimonials-video__grid">
              <div className="gro-testimonials-video__card">
                <div className="gro-testimonials-video__media-wrap">
                  <div data-ce="gro-video" className="gro-video gro-testimonials-video__media [container-type:inline-size]" style={{ "--gro-video-aspect": "9/16" } as CSSProperties}>
                    <button className="gro-video__activator" type="button" aria-label="Play video: Doctor Insights"><img className="gro-video__poster" src="/site-assets/d94e6d7e4e7fc66b.avif" alt="Doctor Insights" srcSet="/site-assets/4407de5a71911bb8.avif 320w, /site-assets/7b0a0a1210e47b89.avif 480w, /site-assets/9b6b7d320cfbf4ba.avif 640w, /site-assets/d94e6d7e4e7fc66b.avif 800w, /site-assets/d94e6d7e4e7fc66b.avif 1000w, /site-assets/d94e6d7e4e7fc66b.avif 1200w, /site-assets/d94e6d7e4e7fc66b.avif 1500w, /site-assets/d94e6d7e4e7fc66b.avif 1800w" width="1800" height="3051" loading="lazy" fetchPriority="auto" sizes="(max-width: 768px) 75vw, 300px" />{"\n"}<span className="gro-video__play" aria-hidden="true">{"\n        "}<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="6,3 21,12 6,21" /></svg>{"\n      "}</span>{"\n    "}</button>
                  </div>
                </div>
                <div className="gro-testimonials-video__info">
                  <h3 className="gro-testimonials-video__name">Doctor Insights</h3>
                  <div className="gro-testimonials-video__details-row">
                    <p className="gro-testimonials-video__details">Hairline Design</p>
                    <span className="tooltip-wrapper">{"\n  "}<span className="tooltip-icon">i</span>{"\n  "}<span className="tooltip-text">These videos are for general informational purposes only. They do not constitute medical advice or guarantees of outcome. All procedures carry risk. Individual results will vary. Speak with a qualified healthcare professional to assess your suitability.</span>{"\n"}</span>
                  </div>
                </div>
              </div>
              <div className="gro-testimonials-video__card">
                <div className="gro-testimonials-video__media-wrap">
                  <div data-ce="gro-video" className="gro-video gro-testimonials-video__media [container-type:inline-size]" style={{ "--gro-video-aspect": "9/16" } as CSSProperties}>
                    <button className="gro-video__activator" type="button" aria-label="Play video: Nurse Insights"><img className="gro-video__poster" src="/site-assets/a78b7944abbecb42.avif" alt="Nurse Insights" srcSet="/site-assets/2bd7e151feb2c21c.avif 320w, /site-assets/97f9eda7a8820570.avif 480w, /site-assets/3994c92462adfaa3.avif 640w, /site-assets/a78b7944abbecb42.avif 800w, /site-assets/a78b7944abbecb42.avif 1000w, /site-assets/a78b7944abbecb42.avif 1200w, /site-assets/a78b7944abbecb42.avif 1500w, /site-assets/a78b7944abbecb42.avif 1800w" width="1800" height="3049" loading="lazy" fetchPriority="auto" sizes="(max-width: 768px) 75vw, 300px" />{"\n"}<span className="gro-video__play" aria-hidden="true">{"\n        "}<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="6,3 21,12 6,21" /></svg>{"\n      "}</span>{"\n    "}</button>
                  </div>
                </div>
                <div className="gro-testimonials-video__info">
                  <h3 className="gro-testimonials-video__name">Nurse Insights</h3>
                  <div className="gro-testimonials-video__details-row">
                    <p className="gro-testimonials-video__details">Causes of Hair Loss</p>
                    <span className="tooltip-wrapper">{"\n  "}<span className="tooltip-icon">i</span>{"\n  "}<span className="tooltip-text">These videos are for general informational purposes only. They do not constitute medical advice or guarantees of outcome. All procedures carry risk. Individual results will vary. Speak with a qualified healthcare professional to assess your suitability.</span>{"\n"}</span>
                  </div>
                </div>
              </div>
              <div className="gro-testimonials-video__card">
                <div className="gro-testimonials-video__media-wrap">
                  <div data-ce="gro-video" className="gro-video gro-testimonials-video__media [container-type:inline-size]" style={{ "--gro-video-aspect": "9/16" } as CSSProperties}>
                    <button className="gro-video__activator" type="button" aria-label="Play video: Doctor Insights"><img className="gro-video__poster" src="/site-assets/2fd49414e9f5f123.avif" alt="Doctor Insights" srcSet="/site-assets/8544f7f327256cb7.avif 320w, /site-assets/bdb5f427c751ae18.avif 480w, /site-assets/6c6ccdae963e80cc.avif 640w, /site-assets/b03cfb0e69416ec0.avif 800w, /site-assets/111b012fb2e509a6.avif 1000w, /site-assets/3c1a3914832a6f25.avif 1200w, /site-assets/8b7a10db5372cf40.avif 1500w, /site-assets/2fd49414e9f5f123.avif 1800w" width="1800" height="2250" loading="lazy" fetchPriority="auto" sizes="(max-width: 768px) 75vw, 300px" />{"\n"}<span className="gro-video__play" aria-hidden="true">{"\n        "}<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="6,3 21,12 6,21" /></svg>{"\n      "}</span>{"\n    "}</button>
                  </div>
                </div>
                <div className="gro-testimonials-video__info">
                  <h3 className="gro-testimonials-video__name">Doctor Insights</h3>
                  <div className="gro-testimonials-video__details-row">
                    <p className="gro-testimonials-video__details">Answering Your Questions</p>
                    <span className="tooltip-wrapper">{"\n  "}<span className="tooltip-icon">i</span>{"\n  "}<span className="tooltip-text">These videos are for general informational purposes only. They do not constitute medical advice or guarantees of outcome. All procedures carry risk. Individual results will vary. Speak with a qualified healthcare professional to assess your suitability.</span>{"\n"}</span>
                  </div>
                </div>
              </div>
              <div className="gro-testimonials-video__card">
                <div className="gro-testimonials-video__media-wrap">
                  <div data-ce="gro-video" className="gro-video gro-testimonials-video__media [container-type:inline-size]" style={{ "--gro-video-aspect": "9/16" } as CSSProperties}>
                    <button className="gro-video__activator" type="button" aria-label="Play video: Behind the scenes"><img className="gro-video__poster" src="/site-assets/3fe7aef32d463748.avif" alt="Behind the scenes" srcSet="/site-assets/75f771bdc39a9440.avif 320w, /site-assets/17d57b312a3d912f.avif 480w, /site-assets/29a8cda705c5aac6.avif 640w, /site-assets/3fe7aef32d463748.avif 800w, /site-assets/3fe7aef32d463748.avif 1000w, /site-assets/3fe7aef32d463748.avif 1200w, /site-assets/3fe7aef32d463748.avif 1500w, /site-assets/3fe7aef32d463748.avif 1800w" width="1800" height="3054" loading="lazy" fetchPriority="auto" sizes="(max-width: 768px) 75vw, 300px" />{"\n"}<span className="gro-video__play" aria-hidden="true">{"\n        "}<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="6,3 21,12 6,21" /></svg>{"\n      "}</span>{"\n    "}</button>
                  </div>
                </div>
                <div className="gro-testimonials-video__info">
                  <h3 className="gro-testimonials-video__name">Behind the scenes</h3>
                  <div className="gro-testimonials-video__details-row">
                    <p className="gro-testimonials-video__details">Hair Transplant Overview</p>
                    <span className="tooltip-wrapper">{"\n  "}<span className="tooltip-icon">i</span>{"\n  "}<span className="tooltip-text">These videos are for general informational purposes only. They do not constitute medical advice or guarantees of outcome. All procedures carry risk. Individual results will vary. Speak with a qualified healthcare professional to assess your suitability.</span>{"\n"}</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="gro-testimonials-video__disclaimer">These videos are for general informational purposes only. They do not constitute medical advice or guarantees of outcome. All procedures carry risk. Individual results will vary. Speak with a qualified healthcare professional to assess your suitability.</p>
            <div className="gro-testimonials-video__button-wrap--mobile">
              <a className="gro-testimonials-video__button whitespace-nowrap" href="/pages/personal-assessment">BOOK A CONSULT</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionVisitAGroLocation() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__clinic_locations_section_DeJ4k6">
      <div className={"section gro-clinic-locations-band section-full \x62g-custom text-custom"} style={{ "--background": "248 248 250", "--text-color": "255 255 255" } as CSSProperties}>
        <div className="gro-clinic-locations" data-gro-density="fat">
          <div className="gro-clinic-locations-shell">
            <div className="gro-clinic-locations__layout" data-gro-card="dark">
              <div className="gro-clinic-locations__content">
                <p className="gro-clinic-locations__eyebrow">REAL CLINICS. REAL DOCTORS. NEAR YOU.</p>
                <h2 className="gro-clinic-locations__heading">Visit a Artistic Clinic location for in-person support.</h2>
                <div className="gro-clinic-locations__text">
                  <p>Artistic Clinic operates private clinics across Australia &amp; NZ in <a href="/pages/personal-assessment" title="Our Sydney Clinic"><strong>Sydney</strong></a>, <a href="/pages/personal-assessment" title="Our Melbourne Clinic"><strong>Melbourne</strong></a>, <a href="/pages/personal-assessment" title="Our Brisbane Clinic"><strong>Brisbane</strong></a>, <a href="/pages/personal-assessment" title="Our Gold Coast Clinic"><strong>Gold Coast</strong></a>, <a href="/pages/personal-assessment" title="Our Perth Clinic"><strong>Perth</strong></a>, &amp; <a href="/pages/personal-assessment" title="Our Auckland Clinic"><strong>Auckland</strong></a>, where medical procedures are performed or overseen by registered doctors. You can attend an in-person appointment to discuss your options in a professional, clinical setting. </p>
                  <p>
                    <strong>Ready to visit your nearest clinic?</strong>
                    <br />
                  </p>
                </div>
                <a className="gro-clinic-locations__cta" href="/pages/personal-assessment">BOOK A CONSULT</a>
              </div>
              <div className="gro-clinic-locations__media gro-clinic-locations__media--map-chrome">
                <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" src={"https://www.google.com/maps/d/u/0/embed?mid=1rC4tT-T-Ej-91SOv9NZ_mERa8gL92_g&ehbc=2E312F&noprof=1&z=3&ll=-25.0,135.0"} title="Map of All Locations" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionHereSEverythingYou() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__gro_faq_fiJeDU">
      <div className="section section-full" id="faq">
        <div className="section-stack section-stack--center">
          <div className="section-stack__intro">
            <div className="v-stack gap-10">
              <div className="prose text-center">
                <p className="gro-faq-eyebrow">LOOKING FOR ANSWERS?</p>
                <h2 className="h2">Here's everything you need to know</h2>
                <div className="gro-faq-intro-content">
                  <p>Have any additional questions about Artistic Hair Transplant Centre' offerings or about your upcoming hair transplant? We have answers to some of the more commonly asked questions below:</p>
                  <p>Answers are general in nature and don’t replace medical advice. Outcomes vary.</p>
                </div>
              </div>
              <div className="faq-availability">
                <div>
                  <a className="button" href="/pages/personal-assessment">
                      BOOK A CONSULT
                    </a>
                </div>
              </div>
            </div>
          </div>
          <div className="section-stack__main">
            <div className={"accordion-box \x72ounded \x62g-secondary"}>
              <details className="accordion group" aria-expanded="false" is="accordion-disclosure">
                <summary>
                  <div className="accordion__toggle bold">
                    <span>Costs &amp; Payment</span>
                    <span className="circle-chevron group-hover:colors group-expanded:colors group-expanded:rotate">
                      <svg className="icon icon-chevron-bottom-small" role="presentation" width="8" height="6" viewBox="0 0 8 6" {...({ focusable: "false" } as any)}>
                        <path d="m1 1.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="accordion__content">
                  <div className="prose">
                    <h6>
                      <strong>How much does a hair transplant cost at Artistic Clinic?</strong>
                    </h6>
                    <p>Pricing depends on the number of grafts, your goals, and your clinical suitability. Hair transplants generally start from around $12,000. Your consultant will provide a tailored quote after assessment.</p>
                    <h6>
                      <strong>Can I pay for my hair transplant in instalments?</strong>
                    </h6>
                    <p>Yes. We offer flexible payment options through third-party finance providers. Conditions apply, and eligibility can be discussed with your consultant.</p>
                    <h6>
                      <strong>Can I use my super to fund my hair transplant?</strong>
                    </h6>
                    <p>Early release of superannuation is possible under ATO compassionate grounds. Our team can help connect you with a third-party facilitator. A one-off setup fee applies. Eligibility depends on your situation.</p>
                  </div>
                </div>
              </details>
              <details className="accordion group" aria-expanded="false" is="accordion-disclosure">
                <summary>
                  <div className="accordion__toggle bold">
                    <span>Understanding the Procedure</span>
                    <span className="circle-chevron group-hover:colors group-expanded:colors group-expanded:rotate">
                      <svg className="icon icon-chevron-bottom-small" role="presentation" width="8" height="6" viewBox="0 0 8 6" {...({ focusable: "false" } as any)}>
                        <path d="m1 1.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="accordion__content">
                  <div className="prose">
                    <h6>
                      <strong>What is a hair transplant?</strong>
                    </h6>
                    <p>A hair transplant involves moving healthy hair follicles from one area of the scalp to another. At Artistic Clinic, this is done using a technique called Follicular Unit Extraction (FUE), performed or overseen by registered doctors.</p>
                    <h6>
                      <strong>How does a hair transplant work?</strong>
                    </h6>
                    <p>Hair follicles are extracted from the donor area and carefully implanted into areas of thinning or loss. Artistic Clinic’s method uses precision tools and our internal follicle placement technique.</p>
                    <h6>
                      <strong>Is a hair transplant permanent?</strong>
                    </h6>
                    <p>Transplanted follicles are intended to be long-lasting. However, results vary and ongoing hair loss in untreated areas can occur. A clinician can guide you on expectations during your assessment.</p>
                  </div>
                </div>
              </details>
              <details className="accordion group" aria-expanded="false" is="accordion-disclosure">
                <summary>
                  <div className="accordion__toggle bold">
                    <span>Treatment Options</span>
                    <span className="circle-chevron group-hover:colors group-expanded:colors group-expanded:rotate">
                      <svg className="icon icon-chevron-bottom-small" role="presentation" width="8" height="6" viewBox="0 0 8 6" {...({ focusable: "false" } as any)}>
                        <path d="m1 1.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="accordion__content">
                  <div className="prose">
                    <h6>
                      <strong>What other treatments do you offer besides hair transplants?</strong>
                    </h6>
                    <ul>
                      <li>Prescription haircare (following clinical approval)</li>
                      <li>Growth Factor Therapy (e.g. PRF)</li>
                      <li>Low-Level Light Therapy (LLLT)</li>
                      <li>Deep scalp cleansing treatments</li>
                      <li>Home-use support products</li>
                    </ul>
                    <h6>
                      <strong>Am I eligible for a hair transplant?</strong>
                    </h6>
                    <p>Eligibility depends on the cause and stage of your hair loss, your general health, and clinical suitability. A consultant can guide you through next steps.</p>
                  </div>
                </div>
              </details>
              <details className="accordion group" aria-expanded="false" is="accordion-disclosure">
                <summary>
                  <div className="accordion__toggle bold">
                    <span>Recovery &amp; Results</span>
                    <span className="circle-chevron group-hover:colors group-expanded:colors group-expanded:rotate">
                      <svg className="icon icon-chevron-bottom-small" role="presentation" width="8" height="6" viewBox="0 0 8 6" {...({ focusable: "false" } as any)}>
                        <path d="m1 1.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="accordion__content">
                  <div className="prose">
                    <h6>
                      <strong>How long does it take to recover from a hair transplant?</strong>
                    </h6>
                    <p>Mild redness, swelling or sensitivity may occur for a few days. Most people return to routine activities within 1–5 days. Your care team will provide personalised recovery guidance.</p>
                    <h6>
                      <strong>How long does a hair transplant take to work?</strong>
                    </h6>
                    <p>Hair growth varies. Many clients notice shedding in the first few weeks, followed by gradual regrowth from 3 to 6 months, with more visible changes by 12 months. Individual results vary.</p>
                    <h6>
                      <strong>Is a hair transplant painful?</strong>
                    </h6>
                    <p>The procedure is done under local anaesthetic. Most clients report only mild discomfort. Any post-procedure sensitivity is temporary and part of the normal healing process.</p>
                  </div>
                </div>
              </details>
              <details className="accordion group" aria-expanded="false" is="accordion-disclosure">
                <summary>
                  <div className="accordion__toggle bold">
                    <span>Why Artistic Hair Transplant Centre?</span>
                    <span className="circle-chevron group-hover:colors group-expanded:colors group-expanded:rotate">
                      <svg className="icon icon-chevron-bottom-small" role="presentation" width="8" height="6" viewBox="0 0 8 6" {...({ focusable: "false" } as any)}>
                        <path d="m1 1.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="accordion__content">
                  <div className="prose">
                    <h6>
                      <strong>What makes Artistic Clinic different?</strong>
                    </h6>
                    <p>Artistic Clinic offers:</p>
                    <ul>
                      <li>In-person clinical assessments</li>
                      <li>Doctor-led or supervised procedures</li>
                      <li>Nationwide clinic access</li>
                      <li>A focus on medically guided, ethical care<br />Your treatment plan is personalised and guided by clinical protocols.</li>
                    </ul>
                    <h6>
                      <strong>Where are Artistic Hair Transplant Centre located?</strong>
                    </h6>
                    <p>We operate clinics in <a href="/pages/personal-assessment" title="Our Sydney Clinic"><strong>Sydney</strong></a>, <a href="/pages/personal-assessment" title="Our Melbourne Clinic"><strong>Melbourne</strong></a>, <a href="/pages/personal-assessment" title="Our Brisbane Clinic"><strong>Brisbane</strong></a>, <a href="/pages/personal-assessment" title="Our Gold Coast Clinic"><strong>Gold Coast</strong></a>, <a href="/pages/personal-assessment" title="Our Perth Clinic"><strong>Perth</strong></a>, &amp; <a href="/pages/personal-assessment" title="Our Auckland Clinic"><strong>Auckland</strong></a>. Teleconsultations are also available where needed.</p>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionYourHairRestorationJourney() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__client_journey_section_4KiYh8">
      <div className={"\x62g-custom text-custom"} style={{ "--background": "244 242 239", "--text-color": "51 51 51" } as CSSProperties}>
        <div className="section-stack">
          <div className="journey-container">
            <div className="journey-header">
              <h2 className="journey-heading" style={{ color: "rgb(0, 0, 0)" }}>Your Hair Restoration Journey, Made Simple</h2>
              <p className="journey-subheading" style={{ color: "rgb(51, 51, 51)" }}>Supportive guidance. Personalised options. Nationwide access.</p>
            </div>
            <div className="journey-card-grid">
              <div className="journey-slider" id="journey-slider">
                <div className="journey-card active">
                  <div className="journey-card-inner" style={{ backgroundColor: "rgb(244, 242, 239)" }}>
                    <div className="journey-icon">
                      <img src="/site-assets/01751a7577f0e627.avif" alt="1. Simple Booking" srcSet="/site-assets/01751a7577f0e627.avif 80w" width="80" height="71" loading="lazy" />
                    </div>
                    <h3 className="journey-card-title" style={{ color: "rgb(0, 0, 0)" }}>1. Simple Booking</h3>
                    <div className="journey-card-description" style={{ color: "rgb(51, 51, 51)" }}>
                      <p>Book your 15-minute discovery call online or over the phone - choose a time that suits you. Our experienced team is here to answer your questions and help you understand what to expect.</p>
                    </div>
                  </div>
                </div>
                <div className="journey-card">
                  <div className="journey-card-inner" style={{ backgroundColor: "rgb(244, 242, 239)" }}>
                    <div className="journey-icon">
                      <img src="/site-assets/d84de2c171bd57ad.avif" alt="2. In-Clinic Assessment" srcSet="/site-assets/d84de2c171bd57ad.avif 80w" width="80" height="71" loading="lazy" />
                    </div>
                    <h3 className="journey-card-title" style={{ color: "rgb(0, 0, 0)" }}>2. In-Clinic Assessment</h3>
                    <div className="journey-card-description" style={{ color: "rgb(51, 51, 51)" }}>
                      <p>If eligible, you’ll be invited for an in-clinic assessment, including a scalp evaluation and discussion of suitable treatment pathways. <br /></p>
                    </div>
                  </div>
                </div>
                <div className="journey-card">
                  <div className="journey-card-inner" style={{ backgroundColor: "rgb(244, 242, 239)" }}>
                    <div className="journey-icon">
                      <img src="/site-assets/a81e10d989b1adde.avif" alt="3. Personalised Solutions" srcSet="/site-assets/a81e10d989b1adde.avif 80w" width="80" height="71" loading="lazy" />
                    </div>
                    <h3 className="journey-card-title" style={{ color: "rgb(0, 0, 0)" }}>3. Personalised Solutions</h3>
                    <div className="journey-card-description" style={{ color: "rgb(51, 51, 51)" }}>
                      <p>We’ll guide you through the next steps and available options. Procedures and prescriptions are only provided after clinical assessment and doctor oversight.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="journey-slider-nav"><button className="journey-arrow" aria-label="Previous slide">{"\n            "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{"\n              "}<path d="M19 12H5M12 19l-7-7 7-7" />{"\n            "}</svg>{"\n          "}</button><button className="journey-arrow" aria-label="Next slide">{"\n            "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{"\n              "}<path d="M5 12h14M12 5l7 7-7 7" />{"\n            "}</svg>{"\n          "}</button></div>
            </div>
            <div className="journey-button-container">
              <a className="button" style={{ backgroundColor: "rgb(54, 22, 119)", color: "rgb(255, 255, 255)" }} href="/pages/personal-assessment">
                BOOK A CONSULT
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionReadyToExploreYour() {
  return (
    <section className="shopify-section" id="shopify-section-template--28561299177760__content_with_form_section_wrTBJj">
      <div className={"\x62g-custom text-custom"} style={{ "--background": "255 255 255", "--text-color": "255 255 255" } as CSSProperties}>
        <div className="simple-form-section" id="contact">
          <div className="simple-form-grid gro-booking-layout">
            <div className="simple-text-content">
              <h2 style={{ color: "rgb(255, 255, 255)" }}>Ready to explore your options?</h2>
              <div style={{ color: "rgb(255, 255, 255)" }}>
                <p>If you're considering hair restoration, you can book a 15-minute phone call with a trained Artistic Hair Transplant Centre consultant.</p>
                <p>We'll walk you through the process, answer general questions, and explain next steps if you're interested in an in-clinic assessment. This call is for general information only and not a medical consultation.</p>
              </div>
              <p className="phc-redirect phc-redirect--size-medium phc-redirect--w-regular" style={{ color: "rgb(255, 255, 255)" }}>
                Looking for prescription telehealth? <a href="/pages/personal-assessment"><strong>Book here</strong></a></p>
              <div className="desktop-phone">
                <p style={{ color: "rgb(255, 255, 255)" }}>Prefer a phone call?</p>
                <a className="button" style={{ backgroundColor: "rgb(54, 22, 119)", color: "rgb(255, 255, 255)" }} href="tel:+254722691272">
                CALL US INSTEAD
              </a>
              </div>
            </div>
            <div className="simple-form-container">
              <div className="hubspot-form-container" id="hubspot-form-container">
                <div style={{ width: "100%", minHeight: "640px" }}>
                  <div className="gcf__links flex-wrap gap-[8px]"><a className="gcf__btn gap-[8px] min-h-[42px]" href="/pages/personal-assessment">Get My Personal Assessment</a><a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="tel:+254722691272">Call the clinic</a><a className="gcf__btn gcf__btn--ghost gap-[8px] min-h-[42px]" href="/pages/personal-assessment">WhatsApp</a></div>
                </div>
              </div>
            </div>
          </div>
          <div className="mobile-phone">
            <p style={{ color: "rgb(255, 255, 255)" }}>Prefer a phone call?</p>
            <a className="button" style={{ backgroundColor: "rgb(54, 22, 119)", color: "rgb(255, 255, 255)" }} href="tel:+254722691272">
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
            <div className={"footer__block-list \x65mpty:\x68idden"}>
              <div className="footer__block footer__block--menu">
                <p className="bold">Our Clinics</p>
                <ul className="v-stack gap-3" role="list">
                  <li><a className="inline-block link-faded break-all" href="/pages/personal-assessment">Nairobi, Kenya</a></li>
                </ul>
              </div>
              <div className="footer__block footer__block--menu">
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
              <div className="footer__block footer__block--menu">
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
              <div className="footer__block footer__block--menu">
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
                    <a className={"inline-block link-faded \x62reak-all"} href="/pages/hair-transplant-costs">Risks &amp; Recovery</a>
                  </li>
                </ul>
              </div>
              <div className="footer__block footer__block--gro-logo content-start" style={{ "--footer-gro-logo-border-color": "#ffffff", "--footer-gro-logo-padding-desktop": "0px", "--footer-gro-logo-padding-mobile": "48px" } as CSSProperties}>
                <div className="footer__gro-logo-placement" data-mobile-alignment="center" data-top-border-mobile="true">
                  <a aria-label="Artistic Hair Transplant Centre" href="/" id="ArtisticBrandLogo-sections--28561283580192__footer-gro-logo">
                    <span style={{ fontWeight: 700, fontSize: "18px", letterSpacing: "0.04em", lineHeight: 1.1, color: "#362277" }}>ARTISTIC<br /><small style={{ fontSize: "9px", letterSpacing: "0.12em" }}>HAIR TRANSPLANT CENTRE</small></span>
                  </a>
                </div>
                <div className="footer-risk">
                  <p className="footer-risk__eyebrow">IMPORTANT INFORMATION</p>
                  <p className="footer-risk__heading">Risks &amp; Recovery Information</p>
                  <p className="footer-risk__body">Read important information about procedure risks, recovery, limitations, alternatives, and suitability.</p>
                  <a className="footer-risk__button" href="/pages/hair-transplant-costs">View PDF</a>
                </div>
              </div>
            </div>
            <div className={"footer__aside \x65mpty:\x68idden"}>
              <div className="footer__aside-top">
                <ul className="social-media" role="list">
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
              <div className="footer__aside-bottom">
                <ul className={"\x68-stack wrap gap-2"}>
                  <li className="contents">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" fill="none" aria-labelledby="pi-american_express">
                      <title id="pi-american_express">American Express</title>
                      <rect x=".5" y=".5" width="37" height="23" rx="2.5" stroke="#000" strokeOpacity=".07" fill="none" />
                      <path style={{ fill: "color(display-p3 0 0.4431 0.8078)", fillOpacity: "1" } as CSSProperties} d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.4 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.6 0 35 0Z" fill="#0071CE" />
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
                      <path style={{ fill: "color(display-p3 0.9216 0 0.1059)", fillOpacity: "1" } as CSSProperties} d="M14.6364 19.2727C18.8538 19.2727 22.2727 15.8538 22.2727 11.6364C22.2727 7.41892 18.8538 4 14.6364 4C10.4189 4 7 7.41892 7 11.6364C7 15.8538 10.4189 19.2727 14.6364 19.2727Z" fill="#EB001B" />
                      <path style={{ fill: "color(display-p3 0.9686 0.6196 0.1059)", fillOpacity: "1" } as CSSProperties} d="M23.3637 19.2727C27.5811 19.2727 31 15.8538 31 11.6364C31 7.41892 27.5811 4 23.3637 4C19.1462 4 15.7273 7.41892 15.7273 11.6364C15.7273 15.8538 19.1462 19.2727 23.3637 19.2727Z" fill="#F79E1B" />
                      <path style={{ fill: "color(display-p3 1 0.3725 0)", fillOpacity: "1" } as CSSProperties} d="M22.2727 11.6362C22.2727 9.01797 20.9637 6.72706 19 5.41797C17.0364 6.83615 15.7273 9.12706 15.7273 11.6362C15.7273 14.1452 17.0364 16.5452 19 17.8543C20.9637 16.5452 22.2727 14.2543 22.2727 11.6362Z" fill="#FF5F00" />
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
                <p className="text-sm text-subdued [@media_screen_and_(min-width:700px)]:[order:-1]">© 2015 Artistic Hair Transplant Centre.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
