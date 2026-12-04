import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const nashikSeoData = {
  city: "Nashik",
  state: "Maharashtra",
  metaTitle: "Flowmeter Manufacturer & Supplier in Nashik | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Nashik for Satpur, Ambad, Sinnar & winery units: electromagnetic, oil, gas & vortex meters with NABL.",
  metaKeywords: "flowmeter manufacturer in nashik, flowmeter supplier in nashik, flow meter nashik, electromagnetic flow meter nashik, satpur ambad flow meter, winery flow meter nashik, sinnar MIDC flow meter, ETP flow meter nashik",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Nashik", text: "Flow meters for Nashik's engineering, electrical, pharma, food and wine industries, from Satpur and Ambad to Sinnar and Igatpuri." },
    { heading: "Process Water & CIP Flow Meters for Nashik Wineries and Food Units", text: "Full-bore electromagnetic meters for crushing, cleaning-in-place and winery wastewater." },
    { heading: "Compressed Air, Gas & Oil Metering for Satpur and Ambad Engineering Plants", text: "TRX air, gas and Contoil® oil meters that show where energy is used on each line." },
  ]),

  featuresData: withIcons([
    { title: "Manufacturer Since 1999", description: "IOTAFLOW designs and manufactures flow meters in New Delhi and has supplied industry for over 25 years, including units in the Nashik region." },
    { title: "Right Meter, First Time", description: "We select each meter for Nashik's real conditions, whether it is winery effluent, furnace oil or compressed air." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit aims for fast 7-day delivery of industrial flow meters to Nashik sites." },
    { title: "Audit-Ready Calibration", description: "NABL (ISO/IEC 17025) on-site calibration gives Nashik plants the certificates their quality audits need." },
    { title: "Service & AMC", description: "Installation guidance, commissioning and annual maintenance contracts for meters across Nashik district." },
    { title: "Certified Quality", description: "ZED Gold and ISO certified, with German technical collaboration behind our designs." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Nashik",
        paragraphs: [
          "Nashik has grown from a temple town into one of Maharashtra's key industrial districts. The Satpur and Ambad MIDC estates host electrical equipment, auto component and engineering plants. Sinnar and the Igatpuri–Gonde belt add large manufacturing and food units, while the vineyards around the city support India's best-known wine industry. The Eklahare thermal power station and many pharmaceutical units complete the picture.",
          "IOTAFLOW has been a flowmeter manufacturer since 1999. We build our meters at our New Delhi unit and supply, install and calibrate them for customers in Nashik. Manufacturing in-house means we can adapt each meter for Nashik's very different users, from a winery's food-grade process lines to the hot oil lines of a forging shop.",
        ],
        listTitle: "Our range for Nashik industry",
        listItems: [
          "MF-PRO electromagnetic meters for process water, CIP lines and winery or food effluent",
          "TRX and SCHMIDT meters for compressed air and nitrogen",
          "Contoil® and oval gear meters for furnace oil, diesel and lube oil",
          "EQZ and GasPro RPD meters for natural gas, PNG and LPG",
          "VFM vortex meters for steam in food, pharma and process plants",
          "UF-1500 clamp-on meters for checking flow on running lines",
        ],
        closingParagraph: "Nashik customers also get NABL on-site calibration and AMC support for the meters we supply.",
      },
      {
        title: "Flowmeter Supplier in Nashik",
        paragraphs: [
          "As a flowmeter supplier in Nashik, we hear from maintenance heads in Satpur who want to track compressed air per shop, from wineries that must measure wash water and wastewater during the crushing season, and from pharma plants in Sinnar that need clean, well-documented flow measurement for purified water and utilities.",
          "We are open about how supply works: IOTAFLOW has no warehouse in Nashik. Meters are made to order in New Delhi and dispatched to your site, with a lean process built for 7-day delivery. Nashik's road links to Mumbai and Pune also make dispatch to the district straightforward.",
        ],
      },
      {
        title: "Flow Measurement for Nashik's Wine and Food Processing Industry",
        paragraphs: [
          "Wineries use large volumes of water for cleaning tanks, presses and bottling lines, and most of that water becomes high-strength wastewater during the harvest season. Measuring water at each stage helps a winery reduce use and size its treatment plant correctly. Electromagnetic meters are ideal here, because they handle juice, wash water and effluent without moving parts that can clog.",
          "Onion, grape and fruit processing units around Nashik face the same seasonal peaks. Metering the water and steam used per batch gives a clear cost picture, and logging the ETP outlet flow gives the records needed for pollution board inspections.",
        ],
      },
      {
        title: "Calibration and Support for Nashik Plants",
        paragraphs: [
          "Electrical and auto component makers in Satpur and Ambad work to strict quality systems, where every measuring instrument needs a valid calibration certificate. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration, so meters can be checked in place.",
          "Our engineers also advise on installation, such as straight-pipe length and earthing, and on outputs for your PLC or SCADA, including 4-20 mA, pulse and Modbus. An AMC keeps the meters verified year after year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Nashik's industrial estates each have a different character. This guide links the main areas to the flow measurement they need most.",
  industrialAreas: [
    { area: "Satpur MIDC", industries: "Electrical equipment, engineering, auto components", need: "Compressed air, cooling water, furnace oil", meters: [M.trx, M.mf, M.contoil] },
    { area: "Ambad MIDC", industries: "Auto parts, metal fabrication, plastics", need: "Process water, compressed air, gas for heat treatment", meters: [M.mf, M.trx, M.eqz] },
    { area: "Sinnar & Malegaon MIDC", industries: "Engineering, pharmaceuticals, food, power", need: "Purified and process water, steam, ETP outlet", meters: [M.mf, M.vortex, M.robust] },
    { area: "Igatpuri & Gonde", industries: "Large manufacturing, consumer goods, warehousing", need: "Borewell metering, STP flow, utility water", meters: [M.mf, M.clamp] },
    { area: "Dindori & Niphad wine belt", industries: "Wineries, grape and food processing", need: "CIP and wash water, winery effluent", meters: [M.mf, M.av] },
    { area: "Eklahare & Nashik Road", industries: "Thermal power, railway workshops", need: "Raw and cooling water on large pipes, fuel oil", meters: [M.insertion, M.contoil] },
  ],

  compliance: {
    intro: "Nashik units often answer to both the groundwater authority and the state pollution board. These are the main flow metering points to plan for.",
    items: [
      cgwaItem("Nashik"),
      { title: "MPCB effluent records", text: "Consent orders from the Maharashtra Pollution Control Board typically require records of effluent discharged. An electromagnetic meter at the ETP outlet, logged through IOT Sense, keeps those records ready for inspection." },
      { title: "Seasonal water planning for wineries", text: "Water use at wineries peaks at harvest. Metering wash water and effluent separately lets a winery show actual volumes and size its treatment plant to match." },
    ],
  },

  caseStudies: [1, 6, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW also helps Nashik plants with wider industrial instrumentation, from telemetry and data logging to energy metering. IOT Sense brings readings from many meters onto one screen.",
      "Our meters provide standard industrial outputs, so they connect to the PLC and SCADA systems Nashik plants already use.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form and get a meter recommendation for your Nashik site.",
  },

  faqs: [
    { q: "Who is a reliable flowmeter manufacturer for Nashik?", a: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies, installs and calibrates them for plants in Nashik. You buy directly from the manufacturer." },
    { q: "Does IOTAFLOW have an office in Nashik?", a: "No, our head office and manufacturing unit are in New Delhi. We dispatch meters to Nashik sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter suits a winery?", a: "Wineries usually use full-bore electromagnetic meters, such as MF-PRO, for wash water, process water and effluent. They have no moving parts, so they do not clog with solids." },
    { q: "How do Satpur plants measure compressed air?", a: "The TRX ultrasonic air flow meter or a SCHMIDT thermal mass meter measures compressed air per header, which reveals leaks and idle consumption." },
    { q: "What meter should I use for furnace oil?", a: "For furnace oil, diesel or lube oil, a positive displacement meter such as Contoil® or an oval gear meter is recommended. Contoil® accuracy does not depend on temperature or viscosity." },
    { q: "Do you supply CGWA-compliant borewell meters in Nashik?", a: "Yes. The MF-PRO electromagnetic meter is CGWA compliant and supports data transfer through IOT Sense telemetry." },
    { q: "How long does delivery to Nashik take?", a: "IOTAFLOW's lean manufacturing unit is built for fast 7-day delivery of industrial flow meters. We confirm the exact timeline in your quotation." },
    { q: "Can existing meters be calibrated on site?", a: "Yes, we offer NABL (ISO/IEC 17025) on-site calibration for flow meters in Nashik." },
  ],
};
