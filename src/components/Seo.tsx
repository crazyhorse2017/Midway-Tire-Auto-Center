import { useEffect } from "react";
import { business } from "../data/business";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

function setMeta(name: string, content: string, property = false) {
  const selector = property
    ? `meta[property="${name}"]`
    : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    if (property) element.setAttribute("property", name);
    else element.name = name;
    document.head.append(element);
  }
  element.content = content;
}

export default function Seo({ title, description, path, noIndex = false }: SeoProps) {
  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    if (noIndex) setMeta("robots", "noindex,follow");
    else document.head.querySelector('meta[name="robots"]')?.remove();
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", new URL(path, business.websiteUrl).href, true);
    setMeta("og:site_name", business.name, true);
    setMeta("twitter:card", "summary");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    const canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (canonical) canonical.href = new URL(path, business.websiteUrl).href;
  }, [description, noIndex, path, title]);

  return null;
}
