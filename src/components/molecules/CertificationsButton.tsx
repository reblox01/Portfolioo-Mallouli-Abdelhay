"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, Certificate01Icon } from "@hugeicons/core-free-icons";
import type { Certification } from "@/data/career";

const CertificationsDialog = dynamic(
  () => import("@/components/molecules/CertificationsDialog").then((mod) => mod.CertificationsDialog),
  { ssr: false },
);

export function CertificationsButton({ certifications, variant = "full" }: { certifications: Certification[]; variant?: "full" | "compact" }) {
  const t = useTranslations("certifications");
  const [open, setOpen] = useState(false);


  if (variant === "compact") {
    return (
      <>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-card px-6 font-semibold text-ink transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:border-primary"
        >
          <HugeiconsIcon icon={Certificate01Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
          {t("viewAll", { count: certifications.length })}
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.8} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        {open && (
          <CertificationsDialog open={open} certifications={certifications} onClose={() => setOpen(false)} />
        )}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-pointer border-t border-line-strong py-6 text-left"
      >
        <span className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-lg">
            <HugeiconsIcon icon={Certificate01Icon} size={19} strokeWidth={1.7} aria-hidden="true" />
            {t("title")}
          </span>
          <span className="flex items-center gap-2 text-meta font-semibold">
            {t("viewAll", { count: certifications.length })}
            <span className="grid size-8 place-items-center rounded-full border border-line-strong transition-colors group-hover:bg-primary">
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </span>
        </span>
        <span className="mt-4 flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <span
              key={cert.title}
              className="rounded-full border border-line bg-[#f7f5f0] px-3 py-1.5 text-meta transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5"
            >
              {cert.title}
              <span className="text-muted"> · {cert.issuer}</span>
            </span>
          ))}
        </span>
      </button>
      {open && (
        <CertificationsDialog open={open} certifications={certifications} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
