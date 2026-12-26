"use client";
import type { MouseEvent } from "react";
import { Widget } from "@reactedge/contactus";
import { WidgetComponent as ContactPreview } from "@reactedge/contactus/ssr";
import WidgetHost from "../WidgetHost";
import Arrow from "@/components/Arrow";
import content from "../contracts/contactus/home.json";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || content.data.endpoint;
const siteKey = endpoint ? process.env.NEXT_PUBLIC_CLOUDFLARE_KEY?.trim() || "" : "";
const contract = { data: { ...content.data, endpoint }, integration: content.integration };
const runtime = { integrations: { cloudflare: { siteKey } } };

export default function ContactUs({ email = content.email }: { email?: string }) {
  const href = `mailto:${email}?subject=${encodeURIComponent(content.subject)}&body=${encodeURIComponent(content.body)}`;

  function prepareEmail(event: MouseEvent<HTMLAnchorElement>) {
    const link = event.currentTarget;
    const form = link.closest("section")?.querySelector("form");
    if (siteKey || !form || form.querySelector("fieldset[disabled]")) return;
    if (!form.reportValidity()) {
      event.preventDefault();
      return;
    }
    const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-contact-field]");
    const answers = Array.from(fields, field => field.labels?.[0]?.textContent + ": " + field.value);
    const reason = form.querySelector("select");
    if (reason?.value) answers.unshift(reason.selectedOptions[0].text);
    link.href = href.split("&body=")[0] + "&body=" + encodeURIComponent(answers.join("\n\n"));
  }

  return (
    <section id="contact" className={siteKey ? "block" : "block email-only"} aria-label={content.label}>
      <p className="label">{content.label}</p>
      <WidgetHost widget={Widget} options={{ contract, runtime }} readySelector="[data-contact-form]">
        <ContactPreview contract={contract} />
      </WidgetHost>
      {siteKey && <div id="contactus-turnstile" />}
      <a className="button" href={href} onClick={prepareEmail}>{content.action} <Arrow /></a>
      <p><a href={href}>{email}</a></p>
    </section>
  );
}
