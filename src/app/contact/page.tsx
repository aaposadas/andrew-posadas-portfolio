"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andrew-posadas-644065142/",
  },
  { label: "GitHub", href: "https://github.com/aaposadas" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/andrew.posadas.7/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/andee_123/",
  },
];

const fieldStyle =
  "block min-h-10 w-full border-b border-[#807466] bg-transparent py-1 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--print-red)";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    companyWebsite: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          message: "",
          companyWebsite: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };
  return (
    <main className="print-frame mx-auto grid max-w-[1600px] items-center md:grid-cols-[48%_52%] md:pl-[7%]">
      <div className="mx-auto w-full max-w-[36rem] px-(--print-gutter) pt-8 md:mx-0 md:max-w-[32.5rem] md:px-0 md:py-12">
        <p className="print-label print-label--wide">Contact</p>
        <h1 className="print-title">Let’s connect.</h1>
        <p className="max-w-[49ch] text-pretty leading-relaxed lg:text-[1.0625rem]">
          Whether you&apos;re thinking about a role, a collaboration, or an
          idea that involves technology, I&apos;d be glad to hear from you.
        </p>
        <form onSubmit={handleSubmit} aria-label="Send a message" className="mt-6">
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-semibold" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={160}
                autoComplete="name"
                value={formData.name}
                onChange={(event) =>
                  setFormData({ ...formData, name: event.target.value })
                }
                className={fieldStyle}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={formData.email}
                onChange={(event) =>
                  setFormData({ ...formData, email: event.target.value })
                }
                className={fieldStyle}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-semibold" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={3}
              maxLength={5000}
              value={formData.message}
              onChange={(event) =>
                setFormData({ ...formData, message: event.target.value })
              }
              className={fieldStyle}
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
          >
            <label htmlFor="companyWebsite">Company website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
              value={formData.companyWebsite}
              onChange={(event) =>
                setFormData({ ...formData, companyWebsite: event.target.value })
              }
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="print-link print-link--offset cursor-pointer disabled:cursor-wait"
            >
              <span>{status === "sending" ? "Sending..." : "Send message"}</span>
            </button>
            <div aria-live="polite" className="text-sm">
              {status === "success" && (
                <p>Message sent successfully.</p>
              )}
              {status === "error" && (
                <p className="text-(--print-red)">
                  Failed to send your message. Please try again.
                </p>
              )}
            </div>
          </div>
        </form>
        <aside className="mt-7 text-sm" aria-label="Start a conversation">
          <a href="mailto:andrewposadas5@gmail.com" className="font-semibold underline decoration-(--print-red) underline-offset-4">
            andrewposadas5@gmail.com
          </a>
          <ul aria-label="Elsewhere" className="mt-1 flex flex-wrap gap-x-5">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <Image
        src="/portfolio/contact-yucca.webp"
        alt=""
        width={1200}
        height={1320}
        sizes="(max-width: 767px) 100vw, (min-width: 1600px) 774px, 49vw"
        className="h-auto w-full self-end mix-blend-multiply"
      />
    </main>
  );
}
