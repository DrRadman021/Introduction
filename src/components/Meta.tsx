import { useEffect } from "react";

const SITE_NAME = "رادمان";
const DEFAULT_DESCRIPTION =
  "پورتفولیوی رادمان؛ ساخت محصول‌های وب با React و پایتون، با نگاهی به امنیت و سرعت.";

function setMeta(selector: string, attribute: "name" | "property", key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

interface MetaProps {
  title: string;
  description?: string;
}

/** Per-route <title> and description, set on mount. */
export function Meta({ title, description = DEFAULT_DESCRIPTION }: MetaProps) {
  useEffect(() => {
    const fullTitle = title === SITE_NAME ? `${SITE_NAME} — طراح و توسعه‌دهنده` : `${title} — ${SITE_NAME}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
  }, [title, description]);

  return null;
}
