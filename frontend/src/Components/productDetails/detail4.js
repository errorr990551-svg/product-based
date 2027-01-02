import React from "react";
import ProductCopyPage from "../common/ProductCopyPage";
import { parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/clampOnFlowMeter";

import img1 from "../../images/d4b.webp";
import img2 from "../../images/d4c.webp";
import img3 from "../../images/UFM Clamp On (1).webp";

import related1 from "../../images/d5a.webp";
import related2 from "../../images/d3a.webp";
import related3 from "../../images/d2a.webp";
import related4 from "../../images/d17a.webp";

import iot from "../../images/IOT Ready.webp";
import datalogger from "../../images/built-in data logger..webp";
import ethernet from "../../images/Ethernet.webp";

const copy = parseCopy(text);
const images = [img1, img2, img3];

const badges = [
  { img: iot, alt: "IoT ready" },
  { img: datalogger, alt: "Built-in data logger" },
  { img: ethernet, alt: "Ethernet connection" },
];

const downloads = [
  { path: "/documents/103_UF Clamp On Ultrasonic Flow Meter.pdf", title: "UF-1500 clamp-on flow meter datasheet", size: "4.0 MB" },
];

const related = [
  { img: related1, title: "Portable Clamp-On Meter PF222/PF333", link: "/product-detail/detail5" },
  { img: related2, title: "UF-1500 Insertion Ultrasonic Flow Meter", link: "/product-detail/detail3" },
  { img: related3, title: "Robust Inline Ultrasonic Flow Meter", link: "/product-detail/detail2" },
  { img: related4, title: "Ultrasonic BTU Meter", link: "/product-detail/detail17" },
];

export default function ProductDetail() {
  return (
    <ProductCopyPage
      id="detail4"
      category="Ultrasonic Flow Meters"
      copy={copy}
      images={images}
      badges={badges}
      downloads={downloads}
      related={related}
    />
  );
}
