"use client";

import { WidgetComponent as UspView } from "@reactedge/usp/ssr";
import content from "../contracts/usp/home.json";

const { data, settings } = content;

export default function Usp() {
  return (
    <section id="about" aria-labelledby="approach">
      <div className="wrap block split">
        <div>
          <p className="label">{content.label}</p>
          <h2 id="approach">{content.title}</h2>
          <UspView contract={{ data, settings }} />
        </div>
        <div>
          <p>{content.intro}</p>
          <p>{content.approach}</p>
        </div>
      </div>
    </section>
  );
}
