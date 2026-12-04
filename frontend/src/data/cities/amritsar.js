import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const amritsarSeoData = {
  city: "Amritsar",
  state: "Punjab",
  metaTitle: "Flowmeter Manufacturer & Supplier in Amritsar | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Amritsar for Focal Point, dairy, food, woollen & hotels: electromagnetic, steam, BTU & borewell meters with NABL.",
  metaKeywords: "flowmeter manufacturer in amritsar, flowmeter supplier in amritsar, flow meter amritsar, electromagnetic flow meter amritsar, dairy flow meter amritsar, focal point amritsar flow meter, BTU meter amritsar hotel, borewell flow meter punjab",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Amritsar", text: "Flow meters for Amritsar's food, dairy, woollen textile, engineering and hospitality sectors." },
    { heading: "Process Water, Steam & CIP Meters for Amritsar Dairy and Food Plants", text: "MF-PRO and vortex meters that track water and steam per litre of milk or tonne of product." },
    { heading: "Water & Energy Metering for Amritsar Hotels and Pilgrim Facilities", text: "Robust™ water meters, BTU meters and CGWA-compliant borewell meters for a city that hosts millions of visitors." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers in Amritsar and the Majha region." },
    { title: "Food-Grade Thinking", description: "Meters selected for dairy, food and beverage lines where hygiene and cleaning cycles matter." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters at Amritsar plants and hotels." },
    { title: "Full Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Amritsar",
        paragraphs: [
          "Amritsar is Punjab's second city and its spiritual capital. Beyond the millions of pilgrims and tourists it welcomes every year, it has a solid industrial base. The Focal Point and the industrial areas along the GT Road and Majitha Road host food processing, rice milling, dairy, woollen and textile units, engineering works and packaging plants. The city's hotels, hospitals and community kitchens also run some of the busiest water and steam systems in North India.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are manufactured at our New Delhi unit and supplied, installed and calibrated for Amritsar customers. Because we make our own meters, we can recommend the right type for each Amritsar user, from a dairy's CIP line to a hotel's borewell.",
        ],
        listTitle: "What we supply in Amritsar",
        listItems: [
          "MF-PRO electromagnetic meters for milk-plant water, CIP lines and effluent",
          "VFM vortex meters for steam in dairies, rice mills and kitchens",
          "Robust™ ultrasonic meters for hotel and hospital water distribution",
          "Ultrasonic BTU meters for hotel and hospital chilled-water systems",
          "Contoil® meters for diesel in boilers and DG sets",
          "UF-1500 clamp-on meters for checking flow on running lines",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Amritsar",
        paragraphs: [
          "As a flowmeter supplier in Amritsar, we work with dairy and milk-processing plants, rice millers and food processors, woollen and textile units, engineering and packaging works, and the engineering teams of hotels, hospitals and large institutions that serve the city's visitors.",
          "IOTAFLOW does not have an Amritsar office. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Dairy, Food and Hospitality",
        paragraphs: [
          "Milk plants use water and steam at every step: chilling, pasteurising, cleaning-in-place (CIP) and boiler feed. Metering each step shows water and steam per litre of milk processed, which is the main lever for cutting utility costs. Electromagnetic meters suit these lines well, because they handle water, CIP solutions and effluent without moving parts.",
          "Hotels and large kitchens serving pilgrims face the same challenge at a different scale. Metering borewell water, domestic distribution and chilled-water energy shows where water and power go, and helps facility teams plan maintenance before peak seasons. Our hotel water and BTU case study shows the approach.",
        ],
      },
      {
        title: "Calibration and Support in Amritsar",
        paragraphs: [
          "Food and dairy plants face FSSAI and customer audits, and hotels face energy and water audits. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "We also integrate meters with PLC, SCADA or BMS through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Amritsar's flow measurement needs come from industry and its large hospitality sector. This table links each area to the right meters.",
  industrialAreas: [
    { area: "Focal Point Amritsar", industries: "Engineering, packaging, food processing", need: "Process water, compressed air, ETP outlet", meters: [M.mf, M.trx] },
    { area: "GT Road & Majitha Road belts", industries: "Rice mills, food, woollen and textile units", need: "Steam, process water, borewell metering", meters: [M.vortex, M.mf, M.robust] },
    { area: "Dairy & milk processing", industries: "Milk plants, milk products", need: "CIP water, chilling water, steam, effluent", meters: [M.mf, M.vortex] },
    { area: "Hotels & pilgrim facilities", industries: "Hospitality, community kitchens", need: "Borewell and domestic water, steam, chilled water energy", meters: [M.robust, M.vortex, M.btu] },
    { area: "Hospitals & institutions", industries: "Healthcare, education", need: "Domestic water, chilled water energy, STP outlet", meters: [M.robust, M.btu, M.mf] },
  ],

  compliance: {
    intro: "Amritsar units and institutions usually need flow records for these requirements.",
    items: [
      cgwaItem("Amritsar"),
      { title: "PPCB consent conditions", text: "The Punjab Pollution Control Board's consents generally require records of effluent discharged. Electromagnetic meters on ETP outlets provide them." },
      { title: "Falling groundwater in Punjab", text: "Many blocks in Punjab are classed as over-exploited for groundwater. Metering borewells is the first step to proving water savings." },
    ],
  },

  caseStudies: [5, 3, 2],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Amritsar's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC, SCADA and BMS systems used in Amritsar's plants and buildings.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Amritsar site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Amritsar?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Amritsar and across Punjab." },
    { q: "Do you have an office in Amritsar?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Amritsar sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter suits a dairy CIP line?", a: "A full-bore electromagnetic meter such as MF-PRO handles water and CIP solutions without moving parts." },
    { q: "Which meter measures steam in a dairy or rice mill?", a: "A VFM vortex flow meter with temperature and pressure compensation is the usual choice for saturated or superheated steam." },
    { q: "Can hotels in Amritsar meter chilled-water energy?", a: "Yes. An ultrasonic BTU meter measures chilled-water energy for HVAC audits and cost sharing." },
    { q: "Do you supply CGWA-compliant borewell meters?", a: "Yes. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "How long does delivery to Amritsar take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
