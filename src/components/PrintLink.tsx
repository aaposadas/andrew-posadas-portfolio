import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export default function PrintLink({ href, children, variant = "offset" }: {
  href: string;
  children: ReactNode;
  variant?: "offset" | "rule";
}) {
  return (
    <Link href={href} className={`print-link print-link--${variant}`}>
      <span>{children}</span>
      {variant === "rule" && <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} />}
    </Link>
  );
}