// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.hopespringsint.com",
    googleSiteVerification: "D-Qy1atQZ2_OLgaYm_roaNVoWiYd8i514UksolATIx0"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.hopespringsint.com/","title_tag":"Clean Water & Education Support | Hope Springs International","meta_description":"Support orphan care, education, clean water and medical care in Chad, Nigeria and Niger. Donate, volunteer, or sponsor with Hope Springs International."},{"page_url":"https://www.hopespringsint.com/our-goals","title_tag":"Water, Medical Care & Education | Hope Springs International","meta_description":"Our mission: lasting change through clean water, medical care, education, food security and microfinance. Join Hope Springs International to volunteer or donate."},{"page_url":"https://www.hopespringsint.com/our-board","title_tag":"Nigeria & Chad Missions Board | Hope Springs International","meta_description":"Meet the Hope Springs International board leading Nigeria, Niger and Chad missions, health centers, orphan care and education. Learn how to volunteer and support."},{"page_url":"https://www.hopespringsint.com/newsletter","title_tag":"Newsletter & Volunteers | Hope Springs International","meta_description":"Sign up for Hope Springs International updates on orphan care, clean water, education support, missions and volunteer opportunities. Stay involved and donate."},{"page_url":"https://www.hopespringsint.com/copy-of-contact","title_tag":"Contact & Donate Opportunities | Hope Springs International","meta_description":"Get in touch with Hope Springs International. Donate, sponsor an orphan, or learn volunteer opportunities for Nigeria, Niger and Chad missions."},{"page_url":"https://www.hopespringsint.com/about-3-1","title_tag":"Chad Orphan Care, Health Center | Hope Springs International","meta_description":"Serving Dono-Manga, Chad with orphan care, a health center, education and clean water. Sponsor or donate to Hope Springs International to support children and communities."},{"page_url":"https://www.hopespringsint.com/orphan-care-and-primary-school","title_tag":"Orphan Care & Education in Chad | Hope Springs International","meta_description":"Hope Springs International provides orphan care, primary to senior education, clean water and medical care in Chad. Sponsor a child or donate to support schooling."},{"page_url":"https://www.hopespringsint.com/team-4","title_tag":"Sponsor an Orphan | Hope Springs International","meta_description":"Sponsor an orphan in Chad to provide food, education and healthcare. Join Hope Springs International in transforming lives through donations for education and care."},{"page_url":"https://www.hopespringsint.com/wells-1","title_tag":"Clean Water Wells & Drilling | Hope Springs International","meta_description":"Help fund clean water wells in Chad, Niger and Nigeria. Each well serves 1,000+ people — donate to Hope Springs International to bring safe water and health to communities."}],"keywords":["Hope Springs International","Orphan Care","Education Support","Clean Water","Health Center","Nigeria Missions","Volunteer Opportunities","Donations for Education","Skills Acquisition","Medical Care","Niger Missions","Chad Missions"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "NonprofitOrganization",
  "name": "Hope Springs International",
  "url": "https://www.hopespringsint.com/",
  "logo": "https://static.wixstatic.com/media/c3bd36_229d59baf07943e795e51daed3291a37~mv2.png/v1/fill/w_166,h_120,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/arewa-aid-inc-dba-hope-springs-international_original_06cffc662cf2e38a11251894eb3947b244f1.png",
  "image": "https://static.wixstatic.com/media/6bf714_7067305f36d84962abc57a5d6c9ff566~mv2_d_2081_1412_s_2.jpg/v1/fill/w_288,h_195,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/6bf714_7067305f36d84962abc57a5d6c9ff566~mv2_d_2081_1412_s_2.jpg",
  "description": "Hope Springs International is a 501(c)(3) non-profit providing clean water, education, healthcare, orphan care and community development in Chad and Nigeria. 100% of public donations go to the designated work.",
  "telephone": "+1-615-390-2134",
  "email": "hopespringsintl@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2100 Nashville Pike",
    "addressLocality": "Gallatin",
    "addressRegion": "TN",
    "postalCode": "37066",
    "addressCountry": "US"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-615-390-2134",
      "contactType": "donations",
      "email": "hopespringsintl@gmail.com"
    }
  ],
  "areaServed": [
    "Chad",
    "Nigeria"
  ],
  "mission": "Provide lasting change one village at a time through clean water, medical care, food security, education and microfinance, with a goal for people to know Christ as savior.",
  "service": [
    {
      "@type": "Service",
      "name": "Clean Water Wells",
      "description": "Drilling and repairing wells to provide clean, safe water to villages."
    },
    {
      "@type": "Service",
      "name": "Orphan Care & Education",
      "description": "Sponsorship, feeding and education programs for orphans; operation and expansion of primary and secondary schools."
    },
    {
      "@type": "Service",
      "name": "Health Centers",
      "description": "Support and development of health centers providing emergency and ongoing medical care, maternal services, and community health."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
