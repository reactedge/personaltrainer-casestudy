"use client";

import { useState } from "react";
import Image from "next/image";
import Arrow from "@/components/Arrow";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header id="home">
      <div className="wrap bar">
        <a className="brand" href="#home">
          <Image src="/waves.svg" width={46} height={38} alt="" />
          Tideway<span>PT</span>
        </a>
        <nav id="navigation" aria-label="Main" className={open ? "expanded" : ""} onClick={() => setOpen(false)}>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About me</a>
          <a href="#faq">FAQs</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button" href="#contact" onClick={() => setOpen(false)}>Free consultation <Arrow /></a>
        <button aria-controls="navigation" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
