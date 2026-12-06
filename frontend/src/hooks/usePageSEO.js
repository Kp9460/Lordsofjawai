import { useEffect } from "react";
import { absoluteSiteUrl, IS_VERCEL_PREVIEW, SITE_NAME } from "../config/site";
import { breadcrumbNames, pageSEO } from "../config/seoData";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function buildStructuredData(pathname, page) {
  if (pathname.startsWith("/admin")) return null;

  const graph = [];

  if (pathname === "/") {
    graph.push({
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteSiteUrl("/"),
      description: page.description,
      image: absoluteSiteUrl("/images/hero-leopard.webp"),
      areaServed: {
        "@type": "Place",
        name: "Jawai, Rajasthan, India",
      },
    });
  }

  if (pathname === "/safaris") {
    graph.push({
      "@type": "TouristTrip",
      name: "Jawai Wildlife Safari",
      description: page.description,
      touristType: "Wildlife safari travellers",
      provider: {
        "@type": "Organization",
        name: SITE_NAME,
        url: absoluteSiteUrl("/"),
      },
      itinerary: {
        "@type": "Place",
        name: "Jawai, Rajasthan, India",
      },
    });
  }

  const currentName = breadcrumbNames[pathname];
  if (currentName) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteSiteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: currentName,
          item: absoluteSiteUrl(pathname),
        },
      ],
    });
  }

  return graph.length > 0 ? { "@context": "https://schema.org", "@graph": graph } : null;
}

export default function usePageSEO(pathname) {
  useEffect(() => {
    const isAdmin = pathname.startsWith("/admin");
    const page = pageSEO[pathname] || {
      title: `Page not found | ${SITE_NAME}`,
      description: "The requested page could not be found.",
    };

    document.title = page.title;
    setMeta("name", "description", page.description);
    const shouldHideFromSearch = isAdmin || IS_VERCEL_PREVIEW;
    setMeta("name", "robots", shouldHideFromSearch ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", absoluteSiteUrl(pathname));
    setMeta("property", "og:image", absoluteSiteUrl("/images/hero-leopard.webp"));
    setMeta("property", "og:image:alt", "Leopard among the granite hills of Jawai, Rajasthan");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!isAdmin) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = absoluteSiteUrl(pathname);
    } else {
      canonical?.remove();
    }

    document.getElementById("page-structured-data")?.remove();
    const structuredData = buildStructuredData(pathname, page);

    if (structuredData) {
      const script = document.createElement("script");
      script.id = "page-structured-data";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(structuredData).replace(/</g, "\\u003c");
      document.head.appendChild(script);
    }
  }, [pathname]);
}
