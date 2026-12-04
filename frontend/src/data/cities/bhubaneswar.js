import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const bhubaneswarSeoData = {
  city: "Bhubaneswar",
  state: "Odisha",
  metaTitle: "Flowmeter Manufacturer & Supplier in Bhubaneswar | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Bhubaneswar for Odisha steel, aluminium, mining & port users: electromagnetic, vortex & open-channel meters.",
  metaKeywords: "flowmeter manufacturer in bhubaneswar, flowmeter supplier in bhubaneswar, flow meter bhubaneswar, flow meter odisha, electromagnetic flow meter bhubaneswar, steel plant flow meter odisha, aluminium plant flow meter, mining flow meter odisha",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Bhubaneswar", text: "Flow meters for Bhubaneswar's industrial estates and for Odisha's steel, aluminium, mining and port industries." },
    { heading: "Cooling Water, Slurry & Gas Metering for Odisha Steel and Aluminium Plants", text: "MF-PRO, vortex and gas meters for plants in Angul, Kalinganagar and Jharsuguda." },
    { heading: "Open-Channel & Bulk Water Meters for Mines and Municipal Systems", text: "AV5500 and UF-1500 meters for mine dewatering, canals and city water mains." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers in Bhubaneswar and across Odisha." },
    { title: "Heavy-Industry Experience", description: "Case studies in steel, aluminium and mining, the industries that drive Odisha's economy." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters at Odisha plants, mines and utilities." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC, for public-sector buyers in Odisha." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Bhubaneswar",
        paragraphs: [
          "Bhubaneswar is the capital of Odisha and the commercial base for one of India's most important mineral and metal states. In and around the city, the Mancheswar and Chandaka industrial estates, Khordha and the Info City IT corridor host engineering, food, pharma, electronics and IT companies. Further out, Odisha's industrial hubs at Angul, Kalinganagar, Jharsuguda, Rourkela and Paradip run steel plants, aluminium smelters, power plants, refineries and mines, and many of these companies run their purchasing and engineering from Bhubaneswar.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are made at our New Delhi unit and supplied, installed and calibrated for customers in Bhubaneswar and across Odisha. We have documented case studies in steel, aluminium and mining, so we understand the cooling water, slurry, gas and dewatering duties these plants run every day.",
        ],
        listTitle: "What we supply in Bhubaneswar and Odisha",
        listItems: [
          "MF-PRO electromagnetic meters for cooling water, slurry, process water and effluent",
          "VFM and IVF vortex meters for steam in steel, aluminium and power plants",
          "SCHMIDT thermal mass and TRX meters for compressed air and process gases",
          "AV5500 area-velocity meters for mine dewatering, drains and canals",
          "UF-1500 insertion and clamp-on meters for large-diameter water mains",
          "MF-TER flameproof meters for refinery and chemical areas",
        ],
        closingParagraph: "NABL on-site calibration and AMC are available for every meter.",
      },
      {
        title: "Flowmeter Supplier in Bhubaneswar",
        paragraphs: [
          "As a flowmeter supplier in Bhubaneswar, we work with the head offices and project teams of steel, aluminium, power and mining companies, engineering and food units in Mancheswar and Chandaka, EPC contractors building Odisha's industrial and water projects, and the agencies that manage city water supply and sewerage.",
          "IOTAFLOW does not have a Bhubaneswar office. Meters are made to order in New Delhi and dispatched to your plant or project site anywhere in Odisha, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Steel, Aluminium and Mining",
        paragraphs: [
          "Steel plants and aluminium smelters move huge volumes of cooling water, and a small error on a large line hides a big loss. Electromagnetic meters on cooling circuits and process lines, vortex meters on steam headers and thermal mass meters on compressed air and gas lines give each department its own consumption. Our steel plant and aluminium plant case studies show how this works in practice.",
          "Mines in Odisha's iron ore, bauxite and coal belts pump water out of pits and must account for what they discharge. The AV5500 area-velocity meter measures flow in open channels and drains without a flume, while electromagnetic meters handle pumped dewatering lines. Our mining case study explains the approach.",
        ],
      },
      {
        title: "Calibration and Support in Bhubaneswar",
        paragraphs: [
          "Large plants face energy, environmental and ISO audits where meter calibration is checked. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified without removing them from service.",
          "Our engineers integrate meters with DCS, SCADA or PLC through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Bhubaneswar is both a local industrial city and the gateway to Odisha's heavy-industry hubs. This table links each area to its typical flow measurement needs.",
  industrialAreas: [
    { area: "Mancheswar & Chandaka", industries: "Engineering, food, pharma, electronics", need: "Process water, compressed air, ETP outlet", meters: [M.mf, M.trx] },
    { area: "Info City & Khordha", industries: "IT campuses, institutions, light industry", need: "Chilled water energy, STP outlet, domestic water", meters: [M.btu, M.mf, M.robust] },
    { area: "Angul & Kalinganagar", industries: "Steel, power, ferro-alloys", need: "Cooling water, steam, process gases", meters: [M.mf, M.ivf, M.schmidt] },
    { area: "Jharsuguda & Sambalpur", industries: "Aluminium smelting, power", need: "Cooling water, compressed air, steam", meters: [M.mf, M.trx, M.vortex] },
    { area: "Paradip", industries: "Port, refinery, fertiliser, chemicals", need: "Flameproof process metering, water, effluent", meters: [M.mfter, M.mf, M.av] },
    { area: "Mining belts (Keonjhar, Koraput, Talcher)", industries: "Iron ore, bauxite, coal", need: "Mine dewatering, slurry, open-channel discharge", meters: [M.av, M.mf, M.clamp] },
  ],

  compliance: {
    intro: "Odisha's industries and mines report water and effluent to several authorities. These are the key flow metering points.",
    items: [
      cgwaItem("Bhubaneswar"),
      { title: "State Pollution Control Board, Odisha", text: "The State Pollution Control Board, Odisha's consents generally require records of water used and effluent discharged. Electromagnetic and open-channel meters on outlets provide them." },
      { title: "Mine water discharge", text: "Mines are expected to account for the water they pump out and discharge. Open-channel and pipe meters with logged totals give a continuous record." },
    ],
  },

  caseStudies: [1, 6, 4],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Odisha's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the DCS, SCADA and PLC systems used in Odisha's plants and mines.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Odisha site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Bhubaneswar?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Bhubaneswar and across Odisha." },
    { q: "Do you have an office in Bhubaneswar?", a: "Our head office and factory are in New Delhi. Meters are dispatched to sites across Odisha and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter suits cooling water in a steel plant?", a: "A full-bore electromagnetic meter such as MF-PRO is the usual choice. Our steel plant case study shows how it is used." },
    { q: "Can you supply meters to plants in Angul, Jharsuguda or Paradip?", a: "Yes. We dispatch to plant sites anywhere in Odisha, and our engineers travel for commissioning." },
    { q: "How do mines measure dewatering discharge?", a: "The AV5500 area-velocity meter measures open channels and drains without a flume. Pumped lines use electromagnetic meters. Our mining case study covers both." },
    { q: "Which meter measures compressed air in an aluminium smelter?", a: "The TRX ultrasonic air flow meter or a SCHMIDT thermal mass meter measures compressed air per header for energy audits." },
    { q: "How long does delivery to Odisha take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Are you an approved PSU vendor?", a: "IOTAFLOW is an approved vendor for PSUs including NTPC." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
