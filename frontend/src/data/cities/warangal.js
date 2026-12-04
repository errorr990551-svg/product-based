import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const warangalSeoData = {
  city: "Warangal",
  state: "Telangana",
  metaTitle: "Flowmeter Manufacturer & Supplier in Warangal | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Warangal for the Kakatiya textile park, agro-processing & city water: effluent, steam & bulk water meters with NABL.",
  metaKeywords: "flowmeter manufacturer in warangal, flowmeter supplier in warangal, flow meter warangal, flow meter telangana, textile park flow meter warangal, electromagnetic flow meter warangal, bulk water flow meter telangana, cotton ginning flow meter",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Warangal", text: "Flow meters for Warangal's textile park, cotton and agro-processing units, rice mills, IT campuses and water utilities." },
    { heading: "Process Water, Steam & Effluent Meters for Textile Processing", text: "MF-PRO and vortex meters for spinning, weaving and processing units in the Kakatiya Mega Textile Park." },
    { heading: "Bulk Water Meters for Pipelines and Municipal Supply", text: "UF-1500 insertion and MF-PRO meters for large mains and town water schemes." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers in Warangal and Telangana." },
    { title: "Textile & Agro Know-How", description: "Meters chosen for textile processing water, steam and effluent, and for agro-processing utilities." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters at Warangal plants and utilities." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC, for public-sector and utility buyers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Warangal",
        paragraphs: [
          "Warangal is Telangana's second-largest city and the historic capital of the Kakatiya dynasty. Its economy is built on agriculture and the industries that grow from it. The Enumamula market is one of the region's biggest for cotton and chillies, cotton ginning and pressing units dot the district, and rice mills process the paddy of the surrounding farms. The Kakatiya Mega Textile Park is building a farm-to-fabric textile cluster, Madikonda hosts an IT park, and Kazipet is a major railway junction with workshops.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are made at our New Delhi unit and supplied, installed and calibrated for Warangal customers. Building our own meters lets us recommend the right type for each Warangal user, from a textile unit's effluent line to a town water main.",
        ],
        listTitle: "What we supply in Warangal",
        listItems: [
          "MF-PRO electromagnetic meters for process water, borewells and effluent",
          "VFM vortex meters for steam in textile processing and rice parboiling",
          "UF-1500 insertion meters for large-diameter water mains",
          "UF-1500 clamp-on meters for checking flow without cutting pipes",
          "Ultrasonic BTU meters for IT campuses and hospitals",
          "Contoil® meters for diesel in boilers and DG sets",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Warangal",
        paragraphs: [
          "As a flowmeter supplier in Warangal, we work with textile units setting up in the Kakatiya Mega Textile Park, cotton ginning and agro-processing units, rice mills with parboiling steam, IT and institutional campuses in Madikonda and Hanamkonda, and contractors and agencies running drinking-water pipelines. For the Hyderabad region, see our Hyderabad page.",
          "IOTAFLOW does not have a Warangal office. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Textiles, Agro-Processing and Water Supply",
        paragraphs: [
          "Textile processing uses large volumes of water and steam for dyeing, washing and finishing, and its effluent must be treated before discharge. Metering fresh water, steam and effluent per process line helps new units in the textile park design efficient plants from day one and keep the records their consent requires. Rice mills that parboil paddy use steam heavily, and a vortex meter on the boiler header shows steam per tonne processed.",
          "Telangana's Mission Bhagiratha drinking-water programme moves treated water through long pipelines to towns and villages. Bulk meters at reservoirs, pumping stations and town inlets show how much water is delivered and where it is lost. UF-1500 insertion meters suit large mains, and our municipal water case study shows how utilities use flow data.",
        ],
      },
      {
        title: "Calibration and Support in Warangal",
        paragraphs: [
          "Textile exporters and utilities need calibrated meters for audits and billing. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers integrate meters with PLC or SCADA through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Warangal's flow measurement needs come from textiles, agro-processing and water supply. This table links each area to the right meters.",
  industrialAreas: [
    { area: "Kakatiya Mega Textile Park", industries: "Spinning, weaving, textile processing", need: "Process water, steam, effluent", meters: [M.mf, M.vortex] },
    { area: "Enumamula & ginning belts", industries: "Cotton ginning, chilli trade, agro-processing", need: "Utility water, diesel for DG sets", meters: [M.robust, M.contoil] },
    { area: "Rice mills", industries: "Paddy parboiling and milling", need: "Steam, process water, borewell metering", meters: [M.vortex, M.mf] },
    { area: "Madikonda IT park & campuses", industries: "IT, education, healthcare", need: "Chilled water energy, STP outlet, domestic water", meters: [M.btu, M.mf, M.robust] },
    { area: "Kazipet rail workshops", industries: "Railway maintenance, engineering", need: "Utility water, compressed air, diesel", meters: [M.mf, M.trx, M.contoil] },
    { area: "Water supply pipelines", industries: "Drinking water, irrigation", need: "Bulk flow on large mains, reservoir outlets", meters: [M.insertion, M.mf, M.clamp] },
  ],

  compliance: {
    intro: "Warangal users typically need flow records for these requirements.",
    items: [
      cgwaItem("Warangal"),
      { title: "TSPCB consent conditions", text: "The Telangana State Pollution Control Board's consents generally require records of effluent discharged. Electromagnetic meters on ETP outlets provide them." },
      { title: "Bulk water accounting", text: "Water utilities and pipeline operators need flow data at each handover point to account for water delivered and lost." },
    ],
  },

  caseStudies: [3, 2, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Warangal's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC and SCADA systems used in Warangal's plants and water schemes.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Warangal site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Warangal?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Warangal and across Telangana." },
    { q: "Do you have an office in Warangal?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Warangal sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meters does a textile processing unit need?", a: "Typically MF-PRO electromagnetic meters for process water and effluent, and VFM vortex meters for steam." },
    { q: "Which meter measures steam in a rice mill?", a: "A VFM vortex flow meter with temperature and pressure compensation on the boiler header shows steam use per batch." },
    { q: "Which meter suits a large drinking-water main?", a: "The UF-1500 insertion ultrasonic meter is economical on large pipes. For temporary checks, the UF-1500 clamp-on meter fits outside the pipe." },
    { q: "Do you supply CGWA-compliant borewell meters?", a: "Yes. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "How long does delivery to Warangal take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
