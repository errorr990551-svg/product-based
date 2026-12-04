import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const lucknowSeoData = {
  city: "Lucknow",
  state: "Uttar Pradesh",
  metaTitle: "Flowmeter Manufacturer & Supplier in Lucknow | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Lucknow for Amausi, Chinhat, STPs & hospitals: electromagnetic, ultrasonic, open-channel & BTU meters with NABL.",
  metaKeywords: "flowmeter manufacturer in lucknow, flowmeter supplier in lucknow, flow meter lucknow, electromagnetic flow meter lucknow, STP flow meter lucknow, ultrasonic flow meter uttar pradesh, BTU meter lucknow, UPPCB flow meter",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Lucknow", text: "Flow meters for Lucknow's industrial areas, water and sewerage projects, hospitals, campuses and commercial buildings." },
    { heading: "STP and Drain Flow Meters for Lucknow's Gomti Clean-Up Projects", text: "Electromagnetic and AV5500 open-channel meters for STP inlets, outlets and nallahs." },
    { heading: "Borewell & Bulk Water Metering for Lucknow Institutions and Townships", text: "CGWA-compliant MF-PRO and ultrasonic meters with IOT Sense telemetry." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers across Lucknow and Uttar Pradesh." },
    { title: "Projects of All Sizes", description: "From a single hospital borewell to city-scale STP and water-supply projects, we size each Lucknow meter to its duty." },
    { title: "7-Day Delivery", description: "Lean manufacturing built for fast 7-day delivery of industrial flow meters to Lucknow." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC, helpful for government and public-sector buyers in Lucknow." },
    { title: "NABL Calibration", description: "On-site NABL (ISO/IEC 17025) calibration for meters at Lucknow plants and utilities." },
    { title: "ZED Gold & ISO", description: "Certified quality backed by German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Lucknow",
        paragraphs: [
          "Lucknow, the capital of Uttar Pradesh, is better known for government, education and healthcare than for heavy industry, yet it has a busy industrial base. The Amausi, Chinhat, Talkatora and Sarojini Nagar industrial areas host food, pharma, engineering and packaging units, and the city's large hospitals, universities, malls and townships use enormous amounts of water and energy. Sewage treatment plants along the Gomti and major water-supply works add a big public-utility sector.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. We make our meters at our New Delhi unit and supply, install and calibrate them for Lucknow customers. Being the manufacturer, we can choose the right meter for each Lucknow application, whether it is an STP outlet, a hospital chiller or a food plant's process line.",
        ],
        listTitle: "Our flow meters for Lucknow",
        listItems: [
          "MF-PRO electromagnetic meters for borewells, process water, STP and ETP flow",
          "AV5500 area-velocity meters for drains, nallahs and open channels",
          "UF-1500 insertion and clamp-on meters for water-supply mains",
          "Robust™ ultrasonic meters for township and campus water distribution",
          "Ultrasonic BTU meters for hospitals, offices and malls",
          "VFM vortex meters for steam in food, dairy and pharma plants",
        ],
        closingParagraph: "All meters come with NABL on-site calibration and AMC options.",
      },
      {
        title: "Flowmeter Supplier in Lucknow",
        paragraphs: [
          "As a flowmeter supplier in Lucknow, we work with food, dairy and pharma units in the city's industrial areas, contractors on water and sewerage projects, hospital and university engineering teams, and facility managers of commercial buildings in Gomti Nagar and along Shaheed Path. Many government buyers prefer PSU-approved vendors, and IOTAFLOW is an approved vendor for PSUs such as NTPC.",
          "IOTAFLOW has no warehouse in Lucknow. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for STPs, Drains and Water Supply",
        paragraphs: [
          "Cleaning up the Gomti depends on knowing how much sewage reaches each treatment plant and how much treated water leaves it. Electromagnetic meters measure full pipes at STP inlets and outlets, while the AV5500 area-velocity meter records flow in open drains and nallahs where building a flume is not practical.",
          "On the supply side, water-treatment plants and distribution mains need bulk meters to track production and losses. Insertion ultrasonic meters are economical on large pipes, and our 4-track ultrasonic case study shows how multi-path meters keep accuracy on municipal mains.",
        ],
      },
      {
        title: "Calibration and Support in Lucknow",
        paragraphs: [
          "Utilities, hospitals and food plants increasingly need calibration certificates for their meters. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "We also help with telemetry through IOT Sense and with integration to SCADA or BMS through 4-20 mA, pulse or Modbus outputs. AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Lucknow's flow measurement needs come from industry, utilities and large institutions. This table links each to the right meter.",
  industrialAreas: [
    { area: "Amausi industrial area", industries: "Engineering, food, packaging, logistics near the airport", need: "Process water, borewell metering, compressed air", meters: [M.mf, M.robust, M.trx] },
    { area: "Chinhat & Deva Road", industries: "Food, dairy, pharmaceuticals, consumer goods", need: "Process water, steam, ETP outlet", meters: [M.mf, M.vortex] },
    { area: "Talkatora & Aishbagh", industries: "Small engineering, printing, workshops", need: "Utility water, furnace oil, compressed air", meters: [M.mf, M.contoil, M.trx] },
    { area: "Sarojini Nagar & Kanpur Road", industries: "Manufacturing, warehousing", need: "Borewell abstraction, STP flow, fire pump tests", meters: [M.mf, M.fire] },
    { area: "Gomti STPs & city drains", industries: "Sewage treatment, drainage", need: "STP inlet and outlet, open-channel drains", meters: [M.mf, M.av] },
    { area: "Hospitals, universities & malls", industries: "Healthcare, education, commercial", need: "Chilled water energy, domestic water", meters: [M.btu, M.robust] },
  ],

  compliance: {
    intro: "Lucknow units and institutions usually need flow records for these requirements.",
    items: [
      cgwaItem("Lucknow"),
      { title: "UPPCB consent and STP outlet records", text: "The Uttar Pradesh Pollution Control Board's consents generally set limits on effluent and sewage discharge. Electromagnetic meters on ETP and STP outlets, logged through IOT Sense, keep the records inspectors ask for." },
      { title: "Ganga basin monitoring", text: "The Gomti flows into the Ganga, and industries in the Ganga basin face close monitoring of effluent. Continuous flow measurement of treated effluent is a basic part of compliance." },
    ],
  },

  caseStudies: [3, 4, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Lucknow's industrial instrumentation needs with telemetry, data logging and energy metering, alongside our flow meters.",
      "Our meters use standard outputs, so they connect easily to the SCADA and building management systems used by Lucknow utilities and institutions.",
    ],
    highlight: "Tell us your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Lucknow project.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer serving Lucknow?", a: "Yes. IOTAFLOW manufactures flow meters at its New Delhi unit and supplies, installs and calibrates them for customers in Lucknow and across Uttar Pradesh." },
    { q: "Do you have a Lucknow office?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Lucknow sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter suits an STP outlet?", a: "A full-bore electromagnetic meter such as MF-PRO is widely used for STP and ETP outlets, because it has no moving parts and does not obstruct flow." },
    { q: "How do you measure flow in an open drain?", a: "The AV5500 area-velocity meter measures velocity and level together, so it records flow in open drains and part-filled pipes without a flume." },
    { q: "Can hospitals in Lucknow meter chilled-water energy?", a: "Yes. IOTAFLOW's ultrasonic BTU meter measures chilled and hot water energy for HVAC audits and billing." },
    { q: "Do you supply CGWA-compliant borewell meters?", a: "Yes. The MF-PRO electromagnetic meter is CGWA compliant and supports data transfer through IOT Sense telemetry." },
    { q: "Is IOTAFLOW an approved vendor for government projects?", a: "IOTAFLOW is an approved vendor for PSUs including NTPC. Share your tender specification so we can confirm the right model." },
    { q: "How long does delivery to Lucknow take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
  ],
};
