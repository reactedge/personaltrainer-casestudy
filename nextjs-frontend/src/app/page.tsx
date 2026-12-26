import type { Metadata } from "next";
import Link from "next/link";
import Header from "./Home/Header";
import Banner from "./reactedge/widgets/Banner";
import Services from "./Home/Services";
import Usp from "./reactedge/widgets/Usp";
import ContactUs from "./reactedge/widgets/ContactUs";
import CategoryFaq from "./reactedge/widgets/CategoryFaq";
import { siteUrl } from "./site";
import "@/styles/faq.css";
import "@/styles/widgets.css";

const title = "Tideway PT | Personal Trainer in Poole";
const description = "Build strength and confidence with one-to-one coaching, small group sessions in Poole or online training. Book a free consultation.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: siteUrl },
  openGraph: { title, description, url: siteUrl, siteName: "Tideway PT", type: "website", locale: "en_GB" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <Services />
        <Usp />
        <section id="faq" className="wrap block"><CategoryFaq /></section>
        <ContactUs email={process.env.CONTACT_EMAIL?.trim() || undefined} />
      </main>
      <footer className="wrap">
        <span>© Tideway PT</span>
        <Link href="/privacy">Privacy and cookies</Link>
      </footer>
    </>
  );
}
