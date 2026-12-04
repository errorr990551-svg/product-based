import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const coimbatoreSeoData = {
  city: "Coimbatore",
  state: "Tamil Nadu",
  metaTitle: "Flowmeter Manufacturer & Supplier in Coimbatore | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Coimbatore for pump, foundry, textile & Tiruppur dyeing units: electromagnetic, air, steam & gas meters with NABL.",
  metaKeywords: "flowmeter manufacturer in coimbatore, flowmeter supplier in coimbatore, flow meter coimbatore, electromagnetic flow meter coimbatore, pump testing flow meter coimbatore, tiruppur dyeing flow meter, foundry gas flow meter coimbatore, TNPCB ZLD flow meter",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Coimbatore", text: "Flow meters for Coimbatore's pump and motor makers, foundries, textile mills, Tiruppur dyeing units and IT parks." },
    { heading: "Flow Meters for Pump Test Benches and Water Systems in Coimbatore", text: "Electromagnetic and ultrasonic meters that give pump manufacturers repeatable flow readings on test rigs." },
    { heading: "ZLD and Effluent Flow Metering for Tiruppur and Coimbatore Textile Units", text: "Track water, recycled water and reject streams with MF-PRO meters and IOT Sense logging." },
  ]),

  featuresData: withIcons([
    { title: "25+ Years of Flow", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies the Coimbatore–Tiruppur industrial belt." },
    { title: "Engineering-Grade Choice", description: "Meters selected for Coimbatore's engineering culture: the right size, lining and output for each test bench, foundry or mill." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters in Coimbatore plants and test labs." },
    { title: "Service & AMC", description: "Installation guidance, commissioning and annual maintenance contracts from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration behind our products." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Coimbatore",
        paragraphs: [
          "Coimbatore is often called the Manchester of South India, but its industry today goes far beyond textiles. The city is one of India's largest centres for pumps, motors and wet grinders, with hundreds of foundries and machining units in SIDCO Kurichi, Ganapathy, Peelamedu and along Avinashi Road. Spinning mills still dot the district, Tiruppur next door is the country's knitwear and dyeing capital, and TIDEL Park and other IT campuses add a large commercial sector.",
          "IOTAFLOW has been a flowmeter manufacturer since 1999. Our meters are made at our New Delhi unit and supplied, installed and calibrated for customers in Coimbatore. Because we manufacture the meters ourselves, we can match each one to Coimbatore's very practical, engineering-led buyers, who want a meter that reads correctly and keeps doing so.",
        ],
        listTitle: "Flow meters we supply to Coimbatore",
        listItems: [
          "MF-PRO electromagnetic and Robust™ ultrasonic meters for pump test benches and water lines",
          "EQZ turbine and GasPro RPD meters for foundry and furnace gas",
          "TRX ultrasonic air meters and SCHMIDT thermal mass meters for compressed air",
          "VFM vortex meters for steam in textile processing and food units",
          "MF-PRO meters for dyeing effluent, RO reject and recycled water in ZLD plants",
          "Ultrasonic BTU meters for IT parks and commercial buildings",
        ],
        closingParagraph: "Every meter is supported with NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Coimbatore",
        paragraphs: [
          "As a flowmeter supplier in Coimbatore, we hear from pump manufacturers who need reliable flow readings on their test beds, foundries that want to measure gas per melt, spinning mills controlling humidification water and compressed air, and dyeing units in Tiruppur and Karur that must account for every litre in their zero liquid discharge (ZLD) systems.",
          "IOTAFLOW has no warehouse in Coimbatore. Meters are made to order in New Delhi and dispatched to your site, with a lean process built for 7-day delivery. Our engineers visit for commissioning and NABL calibration.",
        ],
      },
      {
        title: "Flow Measurement for Pump Testing and Foundries",
        paragraphs: [
          "Pump makers test each pump's flow against head before dispatch. A test bench needs a flow meter that is accurate across a wide range and repeatable day after day. Full-bore electromagnetic meters are popular for this, because they cause no pressure loss and have no moving parts to wear. Clamp-on ultrasonic meters are useful for checking pumps in the field after installation.",
          "Foundries and heat-treatment shops in Coimbatore use LPG, PNG or natural gas for melting and furnaces. Measuring gas per furnace and per tonne of castings shows where burners need tuning. Compressed air for moulding machines and fettling tools is another large energy cost that a TRX meter can make visible.",
        ],
      },
      {
        title: "Water Accounting for Tiruppur Dyeing and ZLD",
        paragraphs: [
          "Dyeing and bleaching units in the Noyyal river basin operate under zero liquid discharge rules, where effluent must be treated and recycled rather than released. A ZLD plant has many streams, including raw water, treated permeate, RO reject and evaporator condensate, and each should be metered to prove the balance.",
          "Electromagnetic meters such as MF-PRO handle effluent and reject streams, and logging their totals through IOT Sense gives a ready daily water balance for the Tamil Nadu Pollution Control Board (TNPCB) and for internal cost control.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Coimbatore and its neighbouring towns form one of India's most diverse industrial clusters. This table links each area to its typical flow measurement needs.",
  industrialAreas: [
    { area: "SIDCO Kurichi & Ganapathy", industries: "Pumps, motors, foundries, machining", need: "Pump test benches, foundry gas, compressed air", meters: [M.mf, M.eqz, M.trx] },
    { area: "Avinashi Road & Peelamedu", industries: "Engineering, textiles machinery, auto parts", need: "Cooling water, compressed air, furnace oil", meters: [M.mf, M.trx, M.contoil] },
    { area: "Tiruppur & Palladam", industries: "Knitwear, dyeing and bleaching", need: "Dyeing water, steam, ZLD streams", meters: [M.mf, M.vortex, M.robust] },
    { area: "Spinning mills (Pollachi, Udumalpet, Mettupalayam)", industries: "Cotton spinning, weaving", need: "Humidification water, compressed air, borewell metering", meters: [M.robust, M.trx, M.mf] },
    { area: "TIDEL Park & IT corridor", industries: "IT campuses, hospitals, commercial towers", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
  ],

  compliance: {
    intro: "Coimbatore-region units face some of India's strictest water rules. These are the flow metering points to plan for.",
    items: [
      cgwaItem("Coimbatore"),
      { title: "TNPCB zero liquid discharge", text: "Textile dyeing and bleaching units in the region are required to run zero liquid discharge systems under the Tamil Nadu Pollution Control Board. Metering raw water, permeate, reject and recycled streams shows the water balance the board expects." },
      { title: "Pump test certificates", text: "Pump manufacturers issue test reports with each pump. Using a calibrated, well-maintained flow meter on the test bench, verified with NABL on-site calibration, supports those reports." },
    ],
  },

  caseStudies: [3, 6, 1],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Coimbatore's industrial instrumentation needs beyond flow meters, including telemetry, data logging and energy metering. IOT Sense brings readings from many meters together for daily reports.",
      "Our meters use standard outputs, so they connect to the PLCs and test-bench software Coimbatore plants already use.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form and our engineers will recommend the right meter for your Coimbatore plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer serving Coimbatore?", a: "Yes. IOTAFLOW manufactures flow meters at its New Delhi unit and supplies, installs and calibrates them for customers in Coimbatore, Tiruppur and the wider Kongu region." },
    { q: "Do you have an office in Coimbatore?", a: "Our head office and factory are in New Delhi. Meters for Coimbatore are dispatched to site, and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter is best for a pump test bench?", a: "A full-bore electromagnetic meter such as MF-PRO is a common choice, because it has no moving parts and no pressure loss. Share your pump flow range so we can size it correctly." },
    { q: "How can a foundry measure gas consumption?", a: "An EQZ turbine gas meter or a GasPro RPD rotary gas meter on each furnace line shows gas use per melt. GasPro RPD covers DN25–DN200 and is MID certified." },
    { q: "What meters are needed for a ZLD plant in Tiruppur?", a: "Each stream should be metered: raw water, treated permeate, RO reject and recycled water. Electromagnetic meters such as MF-PRO handle effluent and reject streams well." },
    { q: "Can you measure compressed air in a spinning mill?", a: "Yes. The TRX ultrasonic air flow meter or a SCHMIDT thermal mass meter measures compressed air per header for leak detection and energy audits." },
    { q: "How long does delivery take to Coimbatore?", a: "IOTAFLOW's lean manufacturing unit is built for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Do you calibrate meters on site?", a: "Yes. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
