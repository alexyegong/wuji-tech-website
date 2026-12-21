"use client";

import { I18nProvider } from "@/lib/i18n/context";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import zhMessages from "../../messages/zh.json";
import enMessages from "../../messages/en.json";

export function I18nWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const locale = isEnglish ? "en" : "zh";
  const messages = isEnglish ? enMessages : zhMessages;

  return (
    <I18nProvider locale={locale} messages={messages}>
      {children}
    </I18nProvider>
  );
}
