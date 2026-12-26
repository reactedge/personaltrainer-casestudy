import content from "../contracts/banner/home.json";
import Arrow from "@/components/Arrow";

export default function Promotion() {
  return (
    <div className="wrap">
      <p className="label">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.7" />
        </svg>
        {content.label}
      </p>
      <h1>{content.heading}<br /><span>{content.emphasis}</span></h1>
      <p className="lead">{content.description}</p>
      <div className="actions">
        <a className="button" href={content.primary.href}>{content.primary.label} <Arrow /></a>
        <a className="explore" href={content.secondary.href}>{content.secondary.label} <Arrow /></a>
      </div>
    </div>
  );
}
