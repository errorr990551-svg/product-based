import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const chandigarhSeoData = {
  city: "Chandigarh",
  state: "Chandigarh",
  metaTitle: "Flowmeter Manufacturer & Supplier in Chandigarh | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Chandigarh, Mohali & Panchkula for industrial areas, pharma, hospitals & IT: water, BTU & steam meters with NABL.",
  metaKeywords: "flowmeter manufacturer in chandigarh, flowmeter supplier in chandigarh, flow meter chandigarh, flow meter mohali, flow meter panchkula, electromagnetic flow meter chandigarh, BTU meter chandigarh, pharma flow meter chandigarh tricity",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Chandigarh", text: "Flow meters for the Chandigarh tricity: Industrial Area Phase I and II, Mohali, Panchkula, hospitals, campuses and IT parks." },
    { heading: "Water, Steam & Purified-Water Meters for Tricity Pharma and Food Plants", text: "MF-PRO, vortex and ultrasonic meters for plants in Mohali, Panchkula and Derabassi." },
    { heading: "BTU & Water Metering for Chandigarh Hospitals, Campuses and IT Parks", text: "Ultrasonic BTU and Robust™ water meters for large institutional buildings." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies the Chandigarh tricity." },
    { title: "Institution-Ready", description: "Meters selected for hospitals, universities and government buildings as well as factories." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters across Chandigarh, Mohali and Panchkula." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC, useful for government and public-sector buyers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Chandigarh",
        paragraphs: [
          "Chandigarh is a planned city, a Union Territory and the shared capital of Punjab and Haryana. With Mohali and Panchkula it forms the tricity, which has a mixed economy of light industry, institutions and services. Chandigarh's Industrial Area Phase I and II host engineering, electrical and food units, Mohali has pharma, electronics, tractor and IT companies, Panchkula has its own industrial area, and Derabassi and Zirakpur add chemical and pharma plants. Large hospitals, universities and government campuses are major water and energy users too.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are made at our New Delhi unit and supplied, installed and calibrated for customers across the tricity. Building our own meters lets us recommend the right type for each Chandigarh user, whether a pharma plant's purified-water loop or a hospital's chiller plant.",
        ],
        listTitle: "What we supply in the Chandigarh tricity",
        listItems: [
          "MF-PRO electromagnetic meters for process water, borewells, ETP and STP",
          "Robust™ ultrasonic meters for campus and hospital water distribution",
          "Ultrasonic BTU meters for hospitals, universities and IT parks",
          "VFM vortex meters for steam in pharma and food plants",
          "TRX air flow meters for compressed air in engineering units",
          "Fire Pump Test Meters for NFPA 20/25 testing",
        ],
        closingParagraph: "NABL on-site calibration and AMC are available for every meter.",
      },
      {
        title: "Flowmeter Supplier in Chandigarh",
        paragraphs: [
          "As a flowmeter supplier in Chandigarh, we work with engineering and food units in the Industrial Area, pharma and electronics plants in Mohali and Derabassi, hospital and university engineering departments, and government bodies managing water supply and sewerage. For pharma and industrial clusters further north, our Baddi page covers the Himachal belt.",
          "IOTAFLOW does not have a Chandigarh office. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Institutions and Pharma",
        paragraphs: [
          "Hospitals, universities and government campuses in Chandigarh run large central chiller plants, kitchens, laundries and hostels. Ultrasonic BTU meters on each building's chilled-water connection show how much cooling energy it uses, and water meters on each block help find leaks and plan reuse. Our metro rail water management case study shows how a large public operator tracks water across many sites.",
          "Pharma plants in Mohali, Derabassi and Panchkula need documented flow measurement on purified water, steam and utilities. Electromagnetic meters handle purified water and effluent, while vortex meters measure steam for each block.",
        ],
      },
      {
        title: "Calibration and Support in Chandigarh",
        paragraphs: [
          "Pharma plants face GMP audits and hospitals face accreditation audits, both of which check instrument calibration. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers integrate meters with BMS, SCADA or PLC through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "The Chandigarh tricity mixes industry, institutions and services. This table links each area to its typical flow measurement needs.",
  industrialAreas: [
    { area: "Industrial Area Phase I & II", industries: "Engineering, electrical, food, printing", need: "Process water, compressed air, borewell metering", meters: [M.mf, M.trx, M.robust] },
    { area: "Mohali industrial area", industries: "Pharma, electronics, tractors, IT", need: "Purified water, steam, compressed air, chilled water energy", meters: [M.mf, M.vortex, M.btu] },
    { area: "Panchkula industrial area", industries: "Engineering, food, light manufacturing", need: "Process water, ETP outlet", meters: [M.mf, M.robust] },
    { area: "Derabassi & Zirakpur", industries: "Chemicals, pharma, food", need: "Solvents in flameproof areas, steam, effluent", meters: [M.mfter, M.vortex, M.mf] },
    { area: "Hospitals, universities & campuses", industries: "Healthcare, education, government", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
  ],

  compliance: {
    intro: "Tricity users report to different authorities depending on where they are. These are the key flow metering points.",
    items: [
      cgwaItem("Chandigarh"),
      { title: "Chandigarh Pollution Control Committee", text: "In the Union Territory, consents are issued by the Chandigarh Pollution Control Committee; units in Mohali report to the Punjab Pollution Control Board and in Panchkula to the Haryana State Pollution Control Board. All generally expect records of effluent discharged." },
      { title: "Campus water and energy audits", text: "Hospitals and universities are expected to manage water and energy carefully. Sub-metering each building with water and BTU meters provides the data." },
    ],
  },

  caseStudies: [2, 5, 3],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports the tricity's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the BMS, SCADA and PLC systems used in Chandigarh's plants and institutions.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Chandigarh site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Chandigarh?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Chandigarh, Mohali and Panchkula." },
    { q: "Do you have an office in Chandigarh?", a: "Our head office and factory are in New Delhi. Meters are dispatched to tricity sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter suits a hospital's chilled-water system?", a: "An ultrasonic BTU meter measures chilled-water energy per building for audits and cost allocation." },
    { q: "Which meter should a Mohali pharma plant use for steam?", a: "A VFM vortex flow meter with temperature and pressure compensation is the usual choice for saturated or superheated steam." },
    { q: "Which pollution authority applies in the tricity?", a: "Chandigarh units deal with the Chandigarh Pollution Control Committee, Mohali units with the Punjab Pollution Control Board, and Panchkula units with the Haryana State Pollution Control Board." },
    { q: "Do you supply CGWA-compliant borewell meters?", a: "Yes. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "How long does delivery to Chandigarh take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
