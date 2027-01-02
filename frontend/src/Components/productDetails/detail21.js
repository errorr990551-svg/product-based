import React from "react";
import ProductCopyPage from "../common/ProductCopyPage";
import { parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/rpdGasMeter";

import img1 from "../../images/d21a.webp";
import img2 from "../../images/d21b.webp";
import img3 from "../../images/d21c.webp";
import img4 from "../../images/d21d.webp";

import related1 from "../../images/d20a.webp";
import related2 from "../../images/turbine-gas-meter-eqz-counter.webp";
import related3 from "../../images/d22a.webp";
import related4 from "../../images/d23a.webp";

const copy = parseCopy(text);
const images = [img1, img2, img3, img4];

const downloads = [
  { path: "/documents/122_GasPro RPD Gas meter.pdf", title: "GasPro RPD gas meter and ELCOR converter datasheet", size: "2.6 MB" },
  { path: "/documents/GasPro RPD Gas Meter Installation User Manual.pdf", title: "RPD gas meter installation manual", size: "2.3 MB" },
];

const related = [
  { img: related1, title: "Ultra-NXT Ultrasonic Gas Flow Meter", link: "/product-detail/detail20" },
  { img: related2, title: "EQZ Turbine Gas Meter", link: "/product-detail/detail19" },
  { img: related3, title: "UF-BioSonic Biogas Flow Meter", link: "/product-detail/detail22" },
  { img: related4, title: "Conical Shaped Flow Meter", link: "/product-detail/detail23" },
];

export default function ProductDetail() {
  return (
    <ProductCopyPage
      id="detail21"
      category="Gas Flow Meters"
      copy={copy}
      images={images}
      downloads={downloads}
      related={related}
    />
  );
}
