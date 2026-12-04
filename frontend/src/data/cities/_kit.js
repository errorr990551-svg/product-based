// Shared building blocks for the in-depth city pages (images, icons, the CGWA checklist item).
import { Award, Settings, Truck, ThumbsUp, Users, ShieldCheck } from "lucide-react";
import slide1 from "../../images/banner 25.webp";
import slide2 from "../../images/bg2.webp";
import slide3 from "../../images/Flow web banner  (1600 x 833 px).webp";
import productImg from "../../images/d1a.webp";

export { productImg };

const ICONS = [Award, Settings, Truck, ThumbsUp, Users, ShieldCheck];
const SLIDES = [slide1, slide2, slide3];

export const withIcons = (items) => items.map((it, i) => ({ icon: ICONS[i % ICONS.length], ...it }));

export const withImages = (slides) =>
  slides.map((s, i) => ({ img: SLIDES[i % SLIDES.length], subHeading: "", alt: s.heading, title: s.heading, ...s }));

export const cgwaItem = (city) => ({
  title: "CGWA groundwater NOC",
  text: `Units in ${city} that draw groundwater under a Central Ground Water Authority (CGWA) No Objection Certificate must meter every borewell with a tamper-proof digital flow meter, and many NOCs also ask for telemetry. The CGWA-compliant MF-PRO electromagnetic meter with IOT Sense logging is built for exactly this.`,
});

// Product links used in the "Industrial areas" tables: [label, product page]
export const M = {
  mf: ["MF-PRO Electromagnetic", "/product-detail/detail7"],
  mfter: ["MF-TER Flameproof", "/product-detail/detail7b"],
  robust: ["Robust™ Ultrasonic", "/product-detail/detail2"],
  clamp: ["UF-1500 Clamp-On", "/product-detail/detail4"],
  insertion: ["UF-1500 Insertion", "/product-detail/detail3"],
  av: ["AV5500 Open Channel", "/product-detail/detail6"],
  vortex: ["VFM Vortex", "/product-detail/detail16"],
  ivf: ["IVF Insertion Vortex", "/product-detail/detail18"],
  trx: ["TRX Air Flow Meter", "/product-detail/detail14"],
  schmidt: ["SCHMIDT Thermal Mass", "/product-detail/detail15"],
  eqz: ["EQZ Turbine Gas Meter", "/product-detail/detail19"],
  rpd: ["GasPro RPD Gas Meter", "/product-detail/detail21"],
  bio: ["UF-BioSonic", "/product-detail/detail22"],
  contoil: ["Contoil® Oil Meter", "/product-detail/detail11"],
  oval: ["Oval Gear Meter", "/product-detail/detail12"],
  btu: ["Ultrasonic BTU Meter", "/product-detail/detail17"],
  fire: ["Fire Pump Test Meter", "/product-detail/detail26"],
};
