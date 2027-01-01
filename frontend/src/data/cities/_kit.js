// Shared building blocks for the in-depth city pages (images, icons, the CGWA checklist item).
import { Award, Settings, Truck, ThumbsUp, Users, ShieldCheck } from "lucide-react";
import slide1 from "../../images/flow-meters-pipeline-banner.webp";
import slide2 from "../../images/oil-milk-steam-water-banner.webp";
import slide3 from "../../images/Flow web banner  (1600 x 833 px).webp";
import productImg from "../../images/d1a.webp";

export { productImg };

const ICONS = [Award, Settings, Truck, ThumbsUp, Users, ShieldCheck];
const SLIDES = [slide1, slide2, slide3];

export const withIcons = (items) => items.map((it, i) => ({ icon: ICONS[i % ICONS.length], ...it }));

export const withImages = (slides) =>
  slides.map((s, i) => ({ img: SLIDES[i % SLIDES.length], subHeading: "", alt: s.heading, title: s.heading, ...s }));

const CGWA_TEXT = [
  (c) => `Units in ${c} that draw groundwater under a Central Ground Water Authority (CGWA) No Objection Certificate must meter every borewell with a tamper-proof digital flow meter, and many NOCs also ask for telemetry. The CGWA-compliant MF-PRO electromagnetic meter with IOT Sense logging is built for exactly this.`,
  (c) => `A CGWA No Objection Certificate for groundwater use in ${c} requires a tamper-proof digital flow meter on each borewell, often with telemetry. Our CGWA-compliant MF-PRO electromagnetic meter, logged through IOT Sense, meets that condition.`,
  (c) => `If your ${c} site pumps groundwater, the Central Ground Water Authority NOC asks for a tamper-proof digital meter on every borewell and, in many cases, online data transfer. MF-PRO with IOT Sense is CGWA compliant for this.`,
];
export const cgwaItem = (city) => ({
  title: "CGWA groundwater NOC",
  text: CGWA_TEXT[[...city].reduce((n, ch) => n + ch.charCodeAt(0), 0) % CGWA_TEXT.length](city),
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

// ---------------------------------------------------------------------------
// cityPage(spec): builds a full city page from the parts that are unique to the
// city (intro, local users, industry focus, areas table, local rules, FAQs).
// The shared parts (features, calibration, delivery FAQs) rotate between three
// wordings so neighbouring city pages do not repeat each other word for word.
// city / metaTitle / metaDescription must stay literal in each file: the build
// script reads them with a regex to make the sitemap and prerendered <head>.
// ---------------------------------------------------------------------------
const pick = (city, list) => list[[...city].reduce((n, c) => n + c.charCodeAt(0), 0) % list.length];

const SUPPLY = {
  mf: (c) => `MF-PRO electromagnetic meters for water, borewells and effluent in ${c}`,
  mfter: () => "MF-TER flameproof electromagnetic meters for hazardous areas",
  robust: () => "Robust™ ultrasonic meters for building and campus water lines",
  clamp: () => "UF-1500 clamp-on meters to check flow without cutting the pipe",
  insertion: () => "UF-1500 insertion meters for large-diameter water mains",
  av: () => "AV5500 area-velocity meters for drains, nallahs and open channels",
  vortex: () => "VFM vortex meters for saturated and superheated steam",
  ivf: () => "IVF insertion vortex meters for large steam and gas headers",
  trx: () => "TRX ultrasonic meters for compressed air",
  schmidt: () => "SCHMIDT thermal mass meters for air, biogas and process gases",
  eqz: () => "EQZ turbine meters for natural gas and fuel gas",
  rpd: () => "GasPro RPD meters for piped natural gas and LPG",
  bio: () => "UF-BioSonic meters for biogas",
  contoil: () => "Contoil® meters for diesel and furnace oil in boilers and DG sets",
  oval: () => "Oval gear meters for oils, syrups and viscous liquids",
  btu: () => "Ultrasonic BTU meters for chilled-water energy",
  fire: () => "Fire pump test meters for hydrant and sprinkler systems",
};

const FEATURES = [
  (c, s) => [
    { title: "Since 1999", description: `IOTAFLOW has made industrial flow meters in New Delhi since 1999 and supplies them to ${c} and across ${s}.` },
    { title: "Right Meter, Right Line", description: `Each meter for a ${c} site is chosen for its real fluid, pipe size and flow range.` },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: `NABL (ISO/IEC 17025) on-site calibration for meters already installed in ${c}.` },
    { title: "Engineer Support", description: "Sizing, installation guidance, commissioning and AMC from our own engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ],
  (c, s) => [
    { title: "25+ Years", description: `More than 25 years of making flow meters, now serving customers in ${c} from our New Delhi factory.` },
    { title: "Made to Order", description: `Meters for ${c} are built to the pipe size, fluid and output your system needs.` },
    { title: "Fast Dispatch", description: `A lean production line built for 7-day delivery to sites in ${s}.` },
    { title: "Calibration in Place", description: "NABL (ISO/IEC 17025) on-site calibration, so meters stay on the line." },
    { title: "From Sizing to AMC", description: "Help with selection, installation, commissioning and yearly maintenance." },
    { title: "Certified Maker", description: "ZED Gold and ISO certified, and an approved vendor for PSUs such as NTPC." },
  ],
  (c, s) => [
    { title: "Own Manufacturing", description: `We design and build our meters in New Delhi, then supply and support them in ${c}.` },
    { title: "Wide Range", description: "Electromagnetic, ultrasonic, vortex, thermal mass, gas, oil and BTU meters from one maker." },
    { title: "7-Day Delivery", description: `Lean manufacturing designed to get meters to ${s} sites in about a week.` },
    { title: "NABL Calibration", description: `On-site NABL (ISO/IEC 17025) calibration for ${c} plants and utilities.` },
    { title: "Data Ready", description: "4-20 mA, pulse and Modbus outputs, plus IOT Sense telemetry for remote reading." },
    { title: "ZED Gold & ISO", description: "Certified quality, with German technical collaboration since our early years." },
  ],
  (c, s) => [
    { title: "Indian Maker", description: `Flow meters designed and built in New Delhi since 1999, shipped to ${c} and other ${s} sites.` },
    { title: "Sized for Your Pipe", description: "Our engineers check fluid, pressure, temperature and pipe size before quoting." },
    { title: "About a Week", description: "Lean production planned for 7-day delivery of standard industrial meters." },
    { title: "Calibrated on Site", description: `NABL (ISO/IEC 17025) calibration at your ${c} plant, with certificates.` },
    { title: "Telemetry Ready", description: "IOT Sense logging and 4-20 mA, pulse or Modbus outputs." },
    { title: "Recognised Quality", description: "ZED Gold and ISO certified manufacturer." },
  ],
  (c, s) => [
    { title: "One Supplier", description: `Water, steam, air, gas, oil and energy meters for ${c} from a single manufacturer.` },
    { title: "Engineering First", description: `We start from your ${c} application, not from a catalogue.` },
    { title: "Quick Turnaround", description: `Built in New Delhi and dispatched to ${s} on a 7-day production plan.` },
    { title: "Accuracy Checks", description: "On-site NABL (ISO/IEC 17025) calibration keeps readings trustworthy." },
    { title: "Long-Term Care", description: "Commissioning, AMC and service visits by our own engineers." },
    { title: "Since 1999", description: "More than 25 years in flow measurement, ZED Gold and ISO certified." },
  ],
];

const CALIBRATION = [
  (c) => [
    `Audits, billing and consent renewals all depend on meters that read correctly. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration, so meters in ${c} can be checked where they are installed.`,
    "Our meters connect to PLC, SCADA or BMS through 4-20 mA, pulse or Modbus outputs, and AMC plans keep them checked through the year.",
  ],
  (c) => [
    `A meter is only useful if its reading can be trusted. We offer NABL (ISO/IEC 17025) on-site calibration for meters in ${c}, without removing them from the pipe.`,
    "Every meter has standard 4-20 mA, pulse or Modbus outputs for your control system, and an AMC keeps it verified year after year.",
  ],
  (c) => [
    `For ${c} sites that report water or energy to auditors, we provide NABL (ISO/IEC 17025) calibration on site, with certificates for your records.`,
    "Readings can go straight to PLC, SCADA, BMS or IOT Sense dashboards, and annual maintenance contracts keep meters accurate.",
  ],
];

const NO_OFFICE = [
  (c) => `IOTAFLOW has no office in ${c}. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery, and our engineers travel for commissioning and calibration.`,
  (c) => `We do not run a branch in ${c}. Every meter is built at our New Delhi unit for the line it will go on, shipped to site, and our engineers come out to commission it.`,
  (c) => `There is no IOTAFLOW office in ${c}; orders are handled directly by our New Delhi factory. That keeps the chain short: one team sizes, builds, ships and later calibrates your meter.`,
  (c) => `Our factory and engineering team are in New Delhi, not in ${c}. We dispatch meters by road or courier and send engineers for start-up, calibration and service visits.`,
];

const CLOSING = [
  "NABL on-site calibration and AMC are available for every meter.",
  "Each of these can be supplied with NABL on-site calibration and an AMC.",
  "All of them come with outputs for your control system and optional on-site NABL calibration.",
  "Tell us the line and we will size the meter; calibration and AMC can be added to any order.",
];

const COMPLIANCE_INTRO = [
  (c) => `These are the flow records ${c} users are most often asked for.`,
  (c) => `Inspectors and auditors in ${c} usually ask to see the following flow figures.`,
  (c) => `Most ${c} sites need meter readings for at least one of these rules or reviews.`,
  (c) => `A short checklist of where a flow meter keeps a ${c} unit on the right side of the paperwork.`,
];

const INSTRUMENTATION = [
  (c) => ({
    paragraphs: [`Besides flow meters, IOTAFLOW supports ${c} with telemetry, data logging and energy metering.`, "Standard outputs let our meters feed the PLC, SCADA and BMS systems already in use."],
    highlight: `Send your fluid, pipe size and flow range through the enquiry form and our engineers will suggest the right meter for your ${c} site.`,
  }),
  (c) => ({
    paragraphs: [`Many ${c} customers want readings on a screen, not just on the meter. IOT Sense telemetry sends flow data to a dashboard and keeps a log for reports.`, "Meters also connect over 4-20 mA, pulse or Modbus to the control room."],
    highlight: `Fill in the enquiry form with your line details and we will reply with a meter and quote for ${c}.`,
  }),
  (c) => ({
    paragraphs: [`For plants and buildings in ${c} we can supply the meter together with data logging, so totals and alarms are recorded without manual readings.`, "BTU and energy meters sit on the same system for utility costing."],
    highlight: `Use the enquiry form to tell us what you need to measure in ${c}; an engineer will call back with a recommendation.`,
  }),
  (c) => ({
    paragraphs: [`A meter is most useful when its data reaches the people who act on it. Our meters for ${c} sites output to PLC, SCADA and BMS, or to IOT Sense for remote access.`, "This makes monthly water, steam and energy reports simple to produce."],
    highlight: `Share your fluid, pipe size and flow range in the enquiry form for a ${c} quotation.`,
  }),
];

const FAQ_MAKER = [
  (c, s) => ({ q: `Is IOTAFLOW a flowmeter manufacturer for ${c}?`, a: `IOTAFLOW makes industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in ${c} and across ${s}.` }),
  (c, s) => ({ q: `Who makes the flow meters you supply in ${c}?`, a: `We do. IOTAFLOW designs and builds its meters in New Delhi and supplies them directly to ${c} and the rest of ${s}.` }),
  (c, s) => ({ q: `Do you manufacture or only trade flow meters for ${c}?`, a: `We manufacture them at our own New Delhi unit, then deliver and support them in ${c} and other ${s} cities.` }),
];
const FAQ_OFFICE = [
  (c) => ({ q: `Do you have an office in ${c}?`, a: `Our head office and factory are in New Delhi. Meters are dispatched to ${c} and our engineers visit for commissioning and NABL on-site calibration.` }),
  (c) => ({ q: `Can your engineers visit our ${c} site?`, a: `Yes. We have no local office, but engineers travel from New Delhi for commissioning, calibration and service.` }),
  (c) => ({ q: `How do we order from ${c}?`, a: `Fill in the enquiry form with your fluid, pipe size and flow range. Our New Delhi team replies with a meter and quotation.` }),
];
const FAQ_DELIVERY = [
  (c) => ({ q: `How long does delivery to ${c} take?`, a: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." }),
  (c) => ({ q: `How quickly can a meter reach ${c}?`, a: "Production is planned for 7-day delivery of standard industrial meters; the quotation gives the exact date." }),
  (c) => ({ q: `What is the lead time for ${c} orders?`, a: "We aim for about a week from order to dispatch for most meters, and confirm it when we quote." }),
];

export const cityPage = (s) => {
  const c = s.city;
  const meterKeys = [...new Set(s.areas.flatMap((a) => a[3]))];
  const supply = s.supply || meterKeys.slice(0, 6).map((k) => SUPPLY[k](c));
  return {
    city: c,
    state: s.state,
    metaTitle: s.metaTitle,
    metaDescription: s.metaDescription,
    metaKeywords: s.metaKeywords,
    slides: withImages([
      { heading: `Flowmeter Manufacturer & Supplier in ${c}`, text: s.tagline },
      ...s.hero.map(([heading, text]) => ({ heading, text })),
    ]),
    featuresData: withIcons(pick(c, FEATURES)(c, s.state)),
    seoContent: [{
      image: productImg,
      sections: [
        { title: `Flowmeter Manufacturer in ${c}`, paragraphs: s.intro, listTitle: `What we supply in ${c}`, listItems: supply, closingParagraph: pick(c + "x", CLOSING) },
        { title: `Flowmeter Supplier in ${c}`, paragraphs: [s.users, pick(c, NO_OFFICE)(c)] },
        { title: s.focus[0], paragraphs: s.focus.slice(1) },
        { title: `Calibration and Support in ${c}`, paragraphs: pick(c + "c", CALIBRATION)(c) },
      ],
    }],
    industrialAreasIntro: s.areasIntro,
    industrialAreas: s.areas.map(([area, industries, need, meters]) => ({ area, industries, need, meters: meters.map((k) => M[k]) })),
    compliance: { intro: pick(c + "r", COMPLIANCE_INTRO)(c), items: [cgwaItem(c), ...s.rules.map(([title, text]) => ({ title, text }))] },
    caseStudies: s.cases,
    instrumentation: pick(c + "i", INSTRUMENTATION)(c),
    faqs: [
      pick(c, FAQ_MAKER)(c, s.state),
      pick(c + "o", FAQ_OFFICE)(c),
      ...s.faqs.map(([q, a]) => ({ q, a })),
      pick(c + "d", FAQ_DELIVERY)(c),
    ],
  };
};
