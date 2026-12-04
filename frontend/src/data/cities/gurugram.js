import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const gurugramSeoData = {
  city: "Gurugram",
  state: "Haryana",
  metaTitle: "Flowmeter Manufacturer & Supplier in Gurugram | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Gurugram for IMT Manesar, Udyog Vihar & commercial towers: BTU, electromagnetic, air & borewell meters with NABL.",
  metaKeywords: "flowmeter manufacturer in gurugram, flowmeter supplier in gurugram, flow meter gurgaon, flow meter manesar, BTU meter gurugram, electromagnetic flow meter gurugram, borewell flow meter gurgaon, compressed air flow meter manesar",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Gurugram", text: "Flow meters for Gurugram's auto plants, Udyog Vihar units, IMT Manesar and its towers of offices, malls and hospitals." },
    { heading: "Compressed Air & Water Meters for IMT Manesar Auto Plants", text: "TRX air, MF-PRO water and BTU meters to cut utility cost per vehicle." },
    { heading: "Borewell & BTU Metering for Gurugram's Commercial Towers", text: "CGWA-compliant borewell meters and ultrasonic BTU meters for high-rise buildings." },
  ]),

  featuresData: withIcons([
    { title: "A Short Drive Away", description: "IOTAFLOW manufactures in New Delhi, so Gurugram and Manesar are among the closest hubs we serve." },
    { title: "Since 1999", description: "More than 25 years of designing and manufacturing industrial flow meters, with German technical collaboration." },
    { title: "7-Day Delivery", description: "Lean manufacturing built for fast 7-day delivery of industrial flow meters." },
    { title: "NABL Calibration", description: "On-site NABL (ISO/IEC 17025) calibration for meters in Gurugram's plants and buildings." },
    { title: "Engineering Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, and an approved vendor for PSUs including NTPC." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Gurugram",
        paragraphs: [
          "Gurugram is two cities in one. Its industrial side began with India's first mass-market car plant and grew into a dense auto and auto-component belt through Udyog Vihar and IMT Manesar. Its corporate side is a skyline of office towers, malls, hotels and hospitals along Golf Course Road, Cyber City and Sohna Road. Both sides depend on water and energy, and both face one of the most over-exploited groundwater situations in India.",
          "IOTAFLOW is a flowmeter manufacturer based in New Delhi, where we have built industrial flow meters since 1999. Gurugram is close to our manufacturing unit, which makes supply, installation and calibration straightforward. We manufacture each meter for its application, so Gurugram buyers get the right type, size and output for their system.",
        ],
        listTitle: "Our meters for Gurugram and Manesar",
        listItems: [
          "TRX ultrasonic air and SCHMIDT thermal mass meters for compressed air",
          "MF-PRO electromagnetic meters for borewells, process water, ETP and STP",
          "Ultrasonic BTU meters for chilled-water energy in towers and hospitals",
          "Robust™ and UF-1500 clamp-on ultrasonic meters for building water systems",
          "EQZ and GasPro RPD meters for PNG in paint shops and kitchens",
          "Fire Pump Test Meters for NFPA 20/25 testing in high-rises",
        ],
        closingParagraph: "NABL on-site calibration and AMC options come with every meter.",
      },
      {
        title: "Flowmeter Supplier in Gurugram",
        paragraphs: [
          "As a flowmeter supplier in Gurugram, we serve auto and component makers in Manesar and Udyog Vihar, facility managers of office towers and malls, hotel and hospital engineering teams, and MEP consultants designing new buildings. Many of our Gurugram enquiries are about two things: metering borewells to satisfy groundwater rules, and BTU metering to share cooling costs fairly among tenants.",
          "Our head office and factory are in New Delhi rather than Gurugram, but the distance is short. Meters are made to order and dispatched with a lean process built for 7-day delivery, and our engineers can reach Gurugram sites easily.",
        ],
      },
      {
        title: "Groundwater and Energy Metering for Gurugram Buildings",
        paragraphs: [
          "Gurugram's groundwater has fallen sharply over the years, and authorities expect large users to account for every litre they draw. Commercial towers and societies with borewells need tamper-proof digital meters, often with telemetry, under their groundwater NOC. Metering STP output and recycled water used for flushing and gardening also helps show reduced fresh-water use.",
          "Office towers and malls run large central chiller plants and recover cooling costs from tenants. Ultrasonic BTU meters on each tenant's chilled-water connection turn flow and temperature difference into energy, giving a fair and auditable basis for billing. Our hotel water and BTU metering case study shows this approach in practice.",
        ],
      },
      {
        title: "Calibration and Support in Gurugram",
        paragraphs: [
          "Auto plants work to IATF and customer audits, and building owners face energy and green-building audits. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers integrate meters with BMS, SCADA or PLC through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Gurugram's industrial and commercial zones need different meters. This table links each area to its typical requirements.",
  industrialAreas: [
    { area: "IMT Manesar", industries: "Cars, two-wheelers, auto components", need: "Compressed air per shop, paint-shop water and gas, ETP outlet", meters: [M.trx, M.mf, M.eqz] },
    { area: "Udyog Vihar (Phases I–VI)", industries: "Garments, electronics, engineering, offices", need: "Process water, compressed air, borewell metering", meters: [M.mf, M.trx, M.robust] },
    { area: "Cyber City & Golf Course Road", industries: "Office towers, malls, hotels", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
    { area: "Sohna Road & Southern Peripheral Road", industries: "Housing societies, hospitals, commercial", need: "Borewell abstraction, STP flow, BTU metering", meters: [M.mf, M.btu] },
    { area: "Bilaspur & Pataudi Road", industries: "Warehousing, logistics, new factories", need: "Borewell metering, fire pump testing", meters: [M.mf, M.fire] },
  ],

  compliance: {
    intro: "Gurugram users face some of India's strictest groundwater scrutiny. These are the key metering points.",
    items: [
      cgwaItem("Gurugram"),
      { title: "HSPCB consent conditions", text: "The Haryana State Pollution Control Board's consents generally require records of effluent and sewage discharged. Electromagnetic meters on ETP and STP outlets provide them." },
      { title: "Over-exploited groundwater area", text: "Gurugram is classed as an over-exploited groundwater area, where new abstraction is tightly controlled and existing users are expected to meter and report what they draw." },
      { title: "Tenant energy billing", text: "Ultrasonic BTU meters let towers and malls bill chilled-water energy to tenants fairly, based on measured use." },
    ],
  },

  caseStudies: [5, 6, 2],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Gurugram's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters. IOT Sense brings readings from many meters onto one dashboard.",
      "Our meters use standard outputs, so they connect to BMS, SCADA and PLC systems in Gurugram's plants and buildings.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Gurugram site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer near Gurugram?", a: "Yes. IOTAFLOW manufactures flow meters at its unit in New Delhi, close to Gurugram, and supplies, installs and calibrates them across Gurugram and Manesar." },
    { q: "Do you have an office in Gurugram?", a: "Our head office and factory are in New Delhi. Our engineers visit Gurugram sites for commissioning and NABL on-site calibration." },
    { q: "Do commercial buildings in Gurugram need borewell flow meters?", a: "Users drawing groundwater under a CGWA NOC must fit a tamper-proof digital flow meter on each borewell, and many NOCs ask for telemetry. MF-PRO is CGWA compliant and works with IOT Sense." },
    { q: "Which meter is used for tenant chilled-water billing?", a: "An ultrasonic BTU meter on each tenant connection measures chilled-water energy, giving a fair basis for billing." },
    { q: "How can a Manesar auto plant reduce compressed air cost?", a: "Measure it. A TRX ultrasonic air meter or SCHMIDT thermal mass meter on each header shows leaks, idle consumption and use per shop." },
    { q: "Do you supply fire pump test meters for high-rises?", a: "Yes. The IOTAFLOW Fire Pump Test Meter is UL complied, sized DN100–DN250, and made for NFPA 20/25 flow tests." },
    { q: "How fast can you deliver to Gurugram?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters, and Gurugram is close to our factory." },
    { q: "Can you calibrate meters on site in Gurugram?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
