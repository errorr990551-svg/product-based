import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const noidaSeoData = {
  city: "Noida",
  state: "Uttar Pradesh",
  metaTitle: "Flowmeter Manufacturer & Supplier in Noida | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Noida and Greater Noida for electronics, data centres, garments & STPs: electromagnetic, BTU & air meters with NABL.",
  metaKeywords: "flowmeter manufacturer in noida, flowmeter supplier in noida, flow meter noida, flow meter greater noida, BTU meter noida data centre, electromagnetic flow meter noida, STP flow meter noida, compressed air flow meter noida",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Noida", text: "Flow meters for Noida and Greater Noida's electronics, mobile, garment, auto, data centre and commercial sectors, a short drive from our New Delhi unit." },
    { heading: "BTU and Chilled-Water Meters for Noida Data Centres and IT Towers", text: "Ultrasonic BTU meters that measure cooling energy for PUE tracking and tenant billing." },
    { heading: "Borewell, STP & Process Water Meters for Noida Phases and Greater Noida", text: "CGWA-compliant MF-PRO meters with IOT Sense telemetry for factories and societies." },
  ]),

  featuresData: withIcons([
    { title: "Next Door to Our Factory", description: "IOTAFLOW manufactures in New Delhi, so Noida is one of the closest industrial hubs we serve." },
    { title: "Since 1999", description: "More than 25 years of flow measurement experience, with German technical collaboration." },
    { title: "7-Day Delivery", description: "Lean manufacturing built for fast 7-day delivery of industrial flow meters to Noida sites." },
    { title: "NABL Calibration", description: "On-site NABL (ISO/IEC 17025) calibration for meters in Noida factories, data centres and buildings." },
    { title: "Engineering Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, and an approved vendor for PSUs including NTPC." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Noida",
        paragraphs: [
          "Noida and Greater Noida have become one of India's most important manufacturing and technology zones. The Phase I, II and III industrial areas host garment exporters, auto component and engineering units, while Sectors 57–63 and 80–88 have become a hub for electronics and mobile phone assembly. Greater Noida adds the Ecotech, Kasna and Surajpur industrial areas, and the whole region now has a large and growing cluster of data centres, alongside the IT towers along the Noida Expressway.",
          "IOTAFLOW is a flowmeter manufacturer based in New Delhi, where we have designed and built industrial flow meters since 1999. Noida is one of the closest industrial hubs to our manufacturing unit, which makes dispatch, site visits and calibration simple. We manufacture each meter for its application, so Noida buyers get the right lining, size and output rather than an off-the-shelf compromise.",
        ],
        listTitle: "Our meters for Noida and Greater Noida",
        listItems: [
          "Ultrasonic BTU meters for data centre and IT tower chilled-water systems",
          "MF-PRO electromagnetic meters for borewells, process water, ETP and STP",
          "Robust™ ultrasonic meters for society and campus water distribution",
          "TRX and SCHMIDT meters for compressed air and nitrogen in electronics plants",
          "VFM vortex meters for steam in garment washing and food units",
          "Fire Pump Test Meters for NFPA 20/25 testing in factories and towers",
        ],
        closingParagraph: "Every meter comes with NABL on-site calibration and AMC options.",
      },
      {
        title: "Flowmeter Supplier in Noida",
        paragraphs: [
          "As a flowmeter supplier in Noida, we serve electronics and mobile manufacturers, garment exporters with washing and dyeing lines, auto and engineering units, data centre operators, and facility managers of IT parks, malls and high-rise societies. Many projects here are managed by consultants and MEP contractors, and we support them with datasheets and sizing.",
          "Our head office and factory are in New Delhi rather than Noida, but the distance is short. Meters are made to order and dispatched to your site, with a lean process designed for 7-day delivery, and our engineers can reach Noida sites easily for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Data Centres and Electronics Plants",
        paragraphs: [
          "Data centres spend a large share of their power on cooling. Measuring chilled-water flow and temperature difference with an ultrasonic BTU meter shows exactly how much cooling energy each hall uses, which supports PUE (power usage effectiveness) tracking and fair billing for colocation tenants.",
          "Electronics and mobile assembly plants use compressed air and nitrogen across SMT lines and test areas. A TRX ultrasonic air meter or SCHMIDT thermal mass meter on each header reveals leaks and abnormal use, and electromagnetic meters on RO and process water lines track water use per line.",
        ],
      },
      {
        title: "Calibration and Support in Noida",
        paragraphs: [
          "Electronics, auto and data centre customers work to ISO and customer audits that require calibrated instruments. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers also connect meters to BMS, SCADA or PLC through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Noida's industrial and commercial zones each have their own flow measurement needs. This table links the main areas to the right meters.",
  industrialAreas: [
    { area: "Noida Phase I, II & III", industries: "Garments, auto parts, engineering, printing", need: "Garment washing water and steam, compressed air, ETP outlet", meters: [M.mf, M.vortex, M.trx] },
    { area: "Sectors 57–63 & 80–88", industries: "Electronics, mobile phone assembly, appliances", need: "Compressed air and nitrogen, RO and process water", meters: [M.trx, M.schmidt, M.mf] },
    { area: "Greater Noida (Ecotech, Kasna, Surajpur)", industries: "Auto, appliances, chemicals, large factories", need: "Borewell abstraction, STP flow, gas and oil", meters: [M.mf, M.eqz, M.contoil] },
    { area: "Data centre cluster", industries: "Data centres, colocation, cloud", need: "Chilled water energy, make-up water for cooling towers", meters: [M.btu, M.mf] },
    { area: "Noida Expressway & IT towers", industries: "IT parks, offices, malls, high-rise societies", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
  ],

  compliance: {
    intro: "Noida factories, data centres and societies usually need flow records for these requirements.",
    items: [
      cgwaItem("Noida"),
      { title: "UPPCB consent conditions", text: "The Uttar Pradesh Pollution Control Board's consents generally require records of effluent and sewage discharged. Electromagnetic meters on ETP and STP outlets, logged through IOT Sense, provide them." },
      { title: "Data centre energy reporting", text: "Operators track cooling energy to report PUE and bill tenants. Ultrasonic BTU meters on each chilled-water circuit give the data." },
      { title: "Fire safety tests", text: "Fire pumps in factories and high-rises are tested to NFPA 20/25. The UL complied IOTAFLOW Fire Pump Test Meter covers DN100–DN250." },
    ],
  },

  caseStudies: [5, 2, 6],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Noida's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters. IOT Sense brings readings from many meters onto one dashboard.",
      "Our meters use standard outputs, so they connect easily to BMS, SCADA and PLC systems in Noida's factories and buildings.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Noida site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer near Noida?", a: "Yes. IOTAFLOW manufactures flow meters at its unit in New Delhi, close to Noida, and supplies, installs and calibrates them across Noida and Greater Noida." },
    { q: "Do you have an office in Noida?", a: "Our head office and factory are in New Delhi, a short distance away. Our engineers visit Noida sites for commissioning and NABL on-site calibration." },
    { q: "Which meter measures cooling energy in a data centre?", a: "An ultrasonic BTU meter measures chilled-water flow and temperature difference to calculate cooling energy, which supports PUE tracking and tenant billing." },
    { q: "How can an electronics plant measure compressed air or nitrogen?", a: "The TRX ultrasonic air flow meter or SCHMIDT thermal mass meter measures consumption per header, showing leaks and abnormal use." },
    { q: "Do Noida societies need borewell meters?", a: "Users drawing groundwater under a CGWA NOC must fit a digital flow meter on each borewell. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "Which meter suits an STP outlet in Greater Noida?", a: "A full-bore electromagnetic meter such as MF-PRO is widely used for STP outlets." },
    { q: "How fast can you deliver to Noida?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters, and Noida is close to our factory. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site in Noida?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
