import React from "react";
import ProductCopyPage from "../common/ProductCopyPage";
import { parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/biogasFlowMeter";

import img1 from "../../images/d22a.webp";
import img2 from "../../images/d22b.webp";
import img3 from "../../images/d22c.webp";

import related1 from "../../images/d21a.webp";
import related2 from "../../images/d20a.webp";
import related3 from "../../images/d23a.webp";
import related4 from "../../images/d16a.webp";

const copy = parseCopy(text);
const images = [img1, img2, img3];

const downloads = [
  { path: "/documents/108_UF- BioSonic series.pdf", title: "UF-BioSonic biogas flow meter datasheet", size: "2.3 MB" },
  { path: "/documents/Ultrasonic Biogas Flow Meter User Manual.pdf", title: "Biogas flow meter user manual with Modbus list", size: "2.6 MB" },
];

const related = [
  { img: related1, title: "GasPro RPD Gas Meter", link: "/product-detail/detail21" },
  { img: related2, title: "Ultra-NXT Ultrasonic Gas Flow Meter", link: "/product-detail/detail20" },
  { img: related3, title: "Conical Shaped Flow Meter", link: "/product-detail/detail23" },
  { img: related4, title: "VFM Inline Vortex Flow Meter", link: "/product-detail/detail16" },
];

export default function ProductDetail() {
  return (
    <ProductCopyPage
      id="detail22"
      category="Gas Flow Meters"
      copy={copy}
      images={images}
      downloads={downloads}
      related={related}
    />
  );
}
