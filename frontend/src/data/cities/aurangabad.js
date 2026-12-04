import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const aurangabadSeoData = {
  city: "Aurangabad",
  state: "Maharashtra",
  metaTitle: "Flowmeter Manufacturer & Supplier in Aurangabad | IOTAFLOW",
  metaDescription: "Flowmeter supplier in Aurangabad (Chhatrapati Sambhajinagar) for Waluj, Shendra, AURIC & breweries: electromagnetic, steam, air & gas meters with NABL.",
  metaKeywords: "flowmeter manufacturer in aurangabad, flowmeter supplier in aurangabad, flow meter chhatrapati sambhajinagar, waluj MIDC flow meter, shendra AURIC flow meter, brewery flow meter aurangabad, electromagnetic flow meter aurangabad",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Aurangabad", text: "Flow meters for Chhatrapati Sambhajinagar's auto, pharma, brewery and engineering plants in Waluj, Chikalthana, Shendra and AURIC." },
    { heading: "Water & Steam Flow Meters for Aurangabad Breweries and Beverage Plants", text: "Measure water used per litre of product and steam per brew with electromagnetic and vortex meters." },
    { heading: "Borewell & ETP Flow Metering in Water-Stressed Marathwada", text: "CGWA-compliant MF-PRO meters with IOT Sense telemetry to prove every litre drawn and discharged." },
  ]),

  featuresData: withIcons([
    { title: "Built Since 1999", description: "IOTAFLOW has designed and manufactured flow meters in New Delhi since 1999 and supplies them to plants in Aurangabad and Marathwada." },
    { title: "Water-Saving Focus", description: "In a water-scarce region, we help Aurangabad plants measure every source and every user, so savings can be proven." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On Site", description: "NABL (ISO/IEC 17025) on-site calibration keeps meters in Aurangabad plants audit-ready." },
    { title: "Full Support", description: "Sizing advice, installation guidance, commissioning and AMC from our engineering team." },
    { title: "ZED Gold Certified", description: "ZED Gold and ISO certified, and an approved vendor for PSUs including NTPC." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Aurangabad",
        paragraphs: [
          "Aurangabad, now officially Chhatrapati Sambhajinagar, is the industrial capital of Marathwada. The Waluj MIDC estate is home to major two-wheeler, auto component and engineering plants. Chikalthana and Railway Station MIDC host pharmaceutical and food units, Paithan has chemical and pharma plants, and the Shendra–Bidkin Industrial Area (AURIC) on the Delhi–Mumbai Industrial Corridor is attracting new large factories. The city is also known for its breweries and beverage plants.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years in flow measurement. We make our meters at our New Delhi unit and supply, install and calibrate them for Aurangabad customers. Owning the design and manufacture lets us select the right sensor, lining and output for each Aurangabad line, and stand behind it for years.",
        ],
        listTitle: "Flow meters we supply in Aurangabad",
        listItems: [
          "MF-PRO electromagnetic meters for borewell, process and effluent water",
          "Robust™ inline ultrasonic meters for clean water distribution",
          "VFM vortex meters for steam in breweries, pharma and food plants",
          "TRX and SCHMIDT meters for compressed air and CO₂ or nitrogen utilities",
          "EQZ turbine and GasPro RPD meters for natural gas",
          "Contoil® oil meters for diesel and furnace oil",
        ],
        closingParagraph: "Each meter is supported with NABL on-site calibration and AMC options.",
      },
      {
        title: "Flowmeter Supplier in Aurangabad",
        paragraphs: [
          "As a flowmeter supplier in Aurangabad, we work with auto plants in Waluj that want to cut compressed air and water costs, breweries tracking their water-to-beer ratio, pharma units in Chikalthana and Paithan that need documented utilities metering, and developers in AURIC building new factories with metering designed in from day one.",
          "IOTAFLOW does not keep a local warehouse in Aurangabad. Meters are made to order in New Delhi and dispatched to site, through a lean process built for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Why Water Metering Matters So Much in Marathwada",
        paragraphs: [
          "Marathwada has faced repeated droughts, and Aurangabad industry has at times faced water cuts. Plants that know exactly how much water they draw from each borewell, tanker or municipal connection, and how much each process uses, can plan for shortages and justify water-saving investments. A brewery, for example, can only lower its water use per litre of beer if it measures the water used for brewing, cleaning and utilities separately.",
          "Recycling treated effluent for cooling towers or gardening is common in the region. Metering the ETP outlet and the recycled water line shows how much fresh water is being saved, which is useful both for cost control and for pollution board reports.",
        ],
      },
      {
        title: "Calibration and Service for Aurangabad Plants",
        paragraphs: [
          "Auto and pharma plants in Aurangabad run strict quality systems where instrument calibration is checked at every audit. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified without removing them.",
          "We also help with retrofits, such as adding IOT Sense telemetry to borewell meters, and with integration to PLC or SCADA through 4-20 mA, pulse or Modbus outputs.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Aurangabad's industry is concentrated in a few large estates. This table shows where each meter type is typically used.",
  industrialAreas: [
    { area: "Waluj MIDC", industries: "Two-wheelers, auto components, engineering", need: "Compressed air, cooling water, paint-shop utilities", meters: [M.trx, M.mf, M.vortex] },
    { area: "Chikalthana & Railway Station MIDC", industries: "Pharmaceuticals, food, breweries", need: "Purified water, steam, ETP outlet", meters: [M.mf, M.vortex, M.robust] },
    { area: "Shendra & AURIC (Bidkin)", industries: "New large factories on the DMIC corridor", need: "Borewell and municipal water, STP flow, fire pump tests", meters: [M.mf, M.robust, M.fire] },
    { area: "Paithan MIDC", industries: "Chemicals, pharmaceuticals", need: "Solvent lines in hazardous areas, effluent, steam", meters: [M.mfter, M.mf, M.vortex] },
    { area: "Breweries & beverage plants", industries: "Beer, liquor, soft drinks", need: "Water per litre of product, CO₂ and steam", meters: [M.mf, M.schmidt, M.vortex] },
  ],

  compliance: {
    intro: "Water is tightly watched in Marathwada. These are the flow metering checks Aurangabad units commonly face.",
    items: [
      cgwaItem("Aurangabad"),
      { title: "MPCB effluent and recycling records", text: "Maharashtra Pollution Control Board consent orders generally require records of effluent treated and discharged. Metering both the ETP outlet and any recycled-water line documents compliance and water savings." },
      { title: "Water budgeting in drought years", text: "When supply is cut, plants need to know which process uses how much water. Sub-metering each user with electromagnetic or clamp-on meters makes that possible." },
    ],
  },

  caseStudies: [5, 6, 3],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Aurangabad's industrial instrumentation needs with telemetry, data logging and energy metering, alongside our flow meters.",
      "Our meters use standard outputs, so they plug into the PLC and SCADA systems in Waluj, Shendra and AURIC plants without special interfaces.",
    ],
    highlight: "Tell us your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Aurangabad plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Aurangabad (Chhatrapati Sambhajinagar)?", a: "Yes. IOTAFLOW manufactures flow meters at its New Delhi unit and supplies, installs and calibrates them for customers in Aurangabad and the rest of Marathwada." },
    { q: "Do you have an Aurangabad office?", a: "Our head office and factory are in New Delhi. Meters are dispatched to your Aurangabad site and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter should a brewery use?", a: "Breweries usually use electromagnetic meters such as MF-PRO for water and wort-free utility lines, a VFM vortex meter for steam, and a thermal mass meter for CO₂ or compressed air." },
    { q: "How can an Aurangabad plant reduce water use?", a: "Start by measuring. Fit meters on each source (borewell, tanker, municipal) and on major users. Clamp-on ultrasonic meters can be added to running lines without cutting the pipe." },
    { q: "Do you supply meters for AURIC and Shendra projects?", a: "Yes. We supply flow meters for new factories, including water, STP and fire pump test meters, and can share specifications for your consultant's design." },
    { q: "What meter is CGWA compliant for borewells?", a: "The MF-PRO electromagnetic flow meter is CGWA compliant and supports data transfer through IOT Sense telemetry." },
    { q: "How long does delivery take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline for your model in the quotation." },
    { q: "Can you calibrate flow meters at my Waluj plant?", a: "Yes. IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration so meters can be checked in place." },
  ],
};
