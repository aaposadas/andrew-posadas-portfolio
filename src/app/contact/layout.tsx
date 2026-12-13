import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Contact | Andrew Posadas" };

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
