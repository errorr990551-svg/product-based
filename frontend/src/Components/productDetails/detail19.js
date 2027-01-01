import React from "react";
import ProductCopyPage from "../common/ProductCopyPage";
import { parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/turbineGasMeter";

import img1 from "../../images/turbine-gas-meter-eqz-counter.webp";
import img2 from "../../images/turbine-gas-meter-eqz-threaded-dn50.webp";
import img3 from "../../images/turbine-gas-meter-with-elcor-converter.webp";
import img4 from "../../images/elcor-gas-volume-converter.webp";

import related1 from "../../images/d20a.webp";
import related2 from "../../images/d21a.webp";
import related3 from "../../images/d23a.webp";
import related4 from "../../images/d16a.webp";

import exProof from "../../images/Ex proof.webp";
import mid from "../../images/MID Certified.webp";
import ce from "../../images/CE.webp";

const copy = parseCopy(text);
const images = [img1, img2, img3, img4];

const badges = [
  { img: exProof, alt: "Explosion-proof (Ex) mark" },
  { img: mid, alt: "MID certification mark (ELCOR volume converter)" },
  { img: ce, alt: "CE mark" },
];

const downloads = [
  { path: "/documents/123_GWF Gas Meter.pdf", title: "EQZ, EQZK and TRZ turbine gas meter datasheet", size: "1.4 MB" },
  { path: "/documents/Radial Blade Turbine Gas Meter TRZ Manual.pdf", title: "Radial-blade turbine gas meter manual", size: "3.5 MB" },
];

const related = [
  { img: related1, title: "Ultra-NXT Ultrasonic Gas Flow Meter", link: "/product-detail/detail20" },
  { img: related2, title: "GasPro RPD Gas Meter", link: "/product-detail/detail21" },
  { img: related3, title: "Conical Shaped Flow Meter", link: "/product-detail/detail23" },
  { img: related4, title: "VFM Inline Vortex Flow Meter", link: "/product-detail/detail16" },
];

export default function ProductDetail() {
  return (
    <ProductCopyPage
      id="detail19"
      category="Gas Flow Meters"
      copy={copy}
      images={images}
      badges={badges}
      downloads={downloads}
      related={related}
    />
  );
}
