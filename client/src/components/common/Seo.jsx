import { useEffect } from "react";

/**
 * Manages document head SEO tags (title, meta, canonical, Open Graph, robots, JSON-LD)
 * with mandatory cleanup on unmount or prop change so routes never leak tags.
 */
export const Seo = ({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogUrl,
  ogType = "website",
  robots,
  jsonLd = [],
}) => {
  const serializedJsonLd = JSON.stringify(
    Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []
  );

  useEffect(() => {
    const prevTitle = document.title;
    const cleanups = [];

    if (title) {
      document.title = title;
      cleanups.push(() => {
        document.title = prevTitle;
      });
    }

    const upsertMeta = (attrName, attrValue, content) => {
      if (!content) return;
      const selector = `meta[${attrName}="${attrValue}"]`;
      let el = document.head.querySelector(selector);
      const existed = Boolean(el);
      const prevContent = existed ? el.getAttribute("content") : null;

      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);

      cleanups.push(() => {
        if (!existed) {
          if (el.parentNode) el.parentNode.removeChild(el);
        } else if (prevContent !== null) {
          el.setAttribute("content", prevContent);
        } else {
          el.removeAttribute("content");
        }
      });
    };

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertMeta("property", "og:title", ogTitle || title);
    upsertMeta("property", "og:description", ogDescription || description);
    upsertMeta("property", "og:url", ogUrl || canonical);
    if (ogTitle || ogDescription || ogUrl || canonical) {
      upsertMeta("property", "og:type", ogType);
    }

    if (canonical) {
      let linkEl = document.head.querySelector('link[rel="canonical"]');
      const existed = Boolean(linkEl);
      const prevHref = existed ? linkEl.getAttribute("href") : null;

      if (!linkEl) {
        linkEl = document.createElement("link");
        linkEl.setAttribute("rel", "canonical");
        document.head.appendChild(linkEl);
      }
      linkEl.setAttribute("href", canonical);

      cleanups.push(() => {
        if (!existed) {
          if (linkEl.parentNode) linkEl.parentNode.removeChild(linkEl);
        } else if (prevHref !== null) {
          linkEl.setAttribute("href", prevHref);
        } else {
          linkEl.removeAttribute("href");
        }
      });
    }

    const parsedSchemas = JSON.parse(serializedJsonLd);
    const createdScripts = parsedSchemas
      .filter(Boolean)
      .map((schemaObj) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-siara-seo", "true");
        script.textContent = JSON.stringify(schemaObj);
        document.head.appendChild(script);
        return script;
      });

    cleanups.push(() => {
      createdScripts.forEach((script) => {
        if (script.parentNode) script.parentNode.removeChild(script);
      });
    });

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i -= 1) {
        cleanups[i]();
      }
    };
  }, [
    title,
    description,
    canonical,
    ogTitle,
    ogDescription,
    ogUrl,
    ogType,
    robots,
    serializedJsonLd,
  ]);

  return null;
};

export default Seo;
