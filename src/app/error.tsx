"use client";

import Link from "next/link";
import { useEffect } from "react";

import { useLocale, useTexts } from "@/lib/i18n/provider";
import { localizedHref } from "@/lib/i18n/routes";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTexts();
  const locale = useLocale();
  const ep = t.errorPage;

  useEffect(() => {
    console.error("Failed to render page:", error);
  }, [error]);

  return (
    <div className="page-shell inner-page not-found-page">
      <p className="eyebrow">{ep.eyebrow}</p>
      <h1>{ep.title}</h1>
      <p className="page-intro">{ep.description}</p>
      <div className="hero-actions">
        <button className="button button-primary" type="button" onClick={retry}>
          {ep.retry}
        </button>
        <Link className="button button-secondary" href={localizedHref("/", locale)}>
          {ep.home}
        </Link>
      </div>
    </div>
  );
}
