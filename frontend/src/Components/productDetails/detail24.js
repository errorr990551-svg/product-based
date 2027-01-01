import React from "react";
import ProductCopyPage from "../common/ProductCopyPage";
import { parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/metalTubeRotameter";

import img1 from "../../images/metal-tube-rotameter-splash.webp";
import img2 from "../../images/metal-tube-rotameter-front.webp";
import img3 from "../../images/metal-tube-rotameter-angle.webp";
import img4 from "../../images/metal-tube-rotameter-side.webp";

import related1 from "../../images/d25a.webp";
import related2 from "../../images/d13a.webp";
import related3 from "../../images/d12a.webp";

const copy = parseCopy(text);
const images = [img1, img2, img3, img4];

const downloads = [
  { path: "/documents/116_Metal tube Flowmeter.pdf", title: "Metal tube rotameter datasheet", size: "1.5 MB" },
  { path: "/documents/Metal Tube Flow Meter User Manual.pdf", title: "Metal tube rotameter user manual", size: "3.6 MB" },
];

const related = [
  { img: related1, title: "Acrylic / Glass Tube Rotameter", link: "/product-detail/detail25" },
  { img: related2, title: "OFZ Micro Stream Flow Sensor", link: "/product-detail/detail13" },
  { img: related3, title: "Oval Gear Oil Flow Meter", link: "/product-detail/detail12" },
];

export default function ProductDetail() {
  return (
    <ProductCopyPage
      id="detail24"
      category="Rotameters (Universal)"
      copy={copy}
      images={images}
      downloads={downloads}
      related={related}
    />
  );
}
