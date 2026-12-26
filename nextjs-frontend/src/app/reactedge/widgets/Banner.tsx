"use client";

import { WidgetComponent as BannerView } from "@reactedge/banner/ssr";
import content from "../contracts/banner/home.json";
import Promotion from "./Promotion";

const contract = {
  data: {
    slides: [{ image: content.image, jsx: <Promotion /> }],
    settings: content.settings,
  },
};

export default function Banner() {
  return (
    <div className="hero">
      <BannerView contract={contract} />
    </div>
  );
}
