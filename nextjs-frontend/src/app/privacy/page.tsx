import type { Metadata } from "next";
import Link from "next/link";
import CardContent from "@/components/CardContent";
import { siteUrl } from "../site";

const title = "Privacy and cookies";
const description = "How this site remembers your choice and how to change your analytics preferences.";
const url = `${siteUrl}/privacy`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

export default function Privacy() {
  return (
    <main className="privacy">
      <CardContent>
        <h1 className="text-3xl font-bold">Privacy and cookies</h1>
        {process.env.NEXT_PUBLIC_GTM_ID?.trim() ? <section id="cookies" className="my-6 space-y-3">
          <h2 className="text-xl font-bold">Your analytics choice</h2>
          <p>You can use this site without accepting analytics. We save your choice and its date in this browser’s local storage for 180 days.</p>
          <p>When analytics is configured, we load Google Tag Manager only after you accept to help us understand how people use the site.</p>
          <p>Open Cookie settings and choose Reject analytics to withdraw. The page may reload. You can clear existing cookies in your browser.</p>
        </section> : <p id="cookies">This site uses no analytics cookies. If you email me, I’ll use your details to respond to your enquiry.</p>}
        <Link className="underline" href="/">Back to home</Link>
      </CardContent>
    </main>
  );
}
