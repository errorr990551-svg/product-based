import React from "react";
import ProductCopyPage from "../common/ProductCopyPage";
import { parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/glassTubeRotameter";

import img1 from "../../images/glass-tube-rotameter-splash.webp";
import img2 from "../../images/glass-tube-rotameter-front.webp";
import img3 from "../../images/acrylic-rotameter-front.webp";
import img4 from "../../images/acrylic-rotameter-side.webp";

import related1 from "../../images/d24a.webp";
import related2 from "../../images/d13a.webp";
import related3 from "../../images/d11a.webp";

const copy = parseCopy(text);
const images = [img1, img2, img3, img4];

const downloads = [
  { path: "/documents/117_GLASS TUBE  ROTAMETER.pdf", title: "Glass tube rotameter datasheet", size: "2.3 MB" },
  { path: "/documents/118_ACRYLIC BODY ROTAMETER.pdf", title: "Acrylic rotameter datasheet", size: "1.5 MB" },
];

const related = [
  { img: related1, title: "Metal Tube Rotameter", link: "/product-detail/detail24" },
  { img: related2, title: "OFZ Micro Stream Flow Sensor", link: "/product-detail/detail13" },
  { img: related3, title: "Contoil / RPD Flow Meter", link: "/product-detail/detail11" },
];

export default function ProductDetail() {
  return (
    <ProductCopyPage
      id="detail25"
      category="Rotameters (Universal)"
      copy={copy}
      images={images}
      downloads={downloads}
      related={related}
    />
  );
}
