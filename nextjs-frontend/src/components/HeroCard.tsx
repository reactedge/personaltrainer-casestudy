import type { ReactNode } from "react";

export default function HeroCard({ children }: { children: ReactNode }) {
  return (
    <section className="hero">
      <div className="wrap">{children}</div>
    </section>
  );
}
