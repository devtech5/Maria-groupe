"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/components/LangProvider";
import { localize } from "@/lib/i18n";

/** Lien interne qui garde la langue en cours (/groupe devient /en/groupe sur le site anglais). */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const lang = useLang();
  const target = typeof href === "string" ? localize(href, lang) : href;
  return <NextLink href={target} {...props} />;
}
