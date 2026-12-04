import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const jodhpurSeoData = {
  city: "Jodhpur",
  state: "Rajasthan",
  metaTitle: "Flowmeter Manufacturer & Supplier in Jodhpur | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Jodhpur for Boranada, Basni, guar gum, handicraft & textile dyeing units: water, effluent & steam meters with NABL.",
  metaKeywords: "flowmeter manufacturer in jodhpur, flowmeter supplier in jodhpur, flow meter jodhpur, electromagnetic flow meter jodhpur, boranada flow meter, basni industrial area flow meter, guar gum plant flow meter, textile dyeing flow meter jodhpur",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Jodhpur", text: "Flow meters for Jodhpur's guar gum, handicraft, textile dyeing, food, engineering and hospitality sectors." },
    { heading: "Effluent Flow Meters for Jodhpur Textile Dyeing and CETP Connections", text: "MF-PRO and AV5500 meters to record discharge volumes in a river basin under close watch." },
    { heading: "Borewell & Recycled Water Metering in the Thar Desert", text: "CGWA-compliant meters with IOT Sense telemetry for every litre drawn and reused." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies western Rajasthan, including Jodhpur." },
    { title: "Desert-Ready Advice", description: "Meters chosen for Jodhpur's heat, dust and scarce water, with telemetry where daily site visits are hard." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters at Jodhpur plants and utilities." },
    { title: "Full Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Jodhpur",
        paragraphs: [
          "Jodhpur, the gateway to the Thar desert, is western Rajasthan's largest industrial city. The Boranada, Basni and Marudhar industrial areas host guar gum processors, handicraft and furniture exporters, textile dyeing and printing units, steel and engineering works, food plants and mineral processors. Tourism adds a large hotel sector, and nearly every user depends on scarce water brought from far away or drawn from deep borewells.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are made at our New Delhi unit and supplied, installed and calibrated for Jodhpur customers. Because we build the meters ourselves, we can choose materials and outputs that suit Jodhpur's heat and dust, and add telemetry where readings need to reach a manager remotely.",
        ],
        listTitle: "What we supply in Jodhpur",
        listItems: [
          "MF-PRO electromagnetic meters for borewells, process water and dyeing effluent",
          "AV5500 area-velocity meters for open channels and drains to the CETP",
          "VFM vortex meters for steam in guar gum, food and textile processing",
          "Robust™ ultrasonic meters for hotel and campus water distribution",
          "Contoil® meters for diesel used in boilers and DG sets",
          "Ultrasonic BTU meters for hotels and hospitals",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Jodhpur",
        paragraphs: [
          "As a flowmeter supplier in Jodhpur, we work with guar gum and food processors that use steam and water in every batch, textile dyers who must account for effluent sent to the common treatment plant, steel and engineering units managing cooling water, and hotels and hospitals that need to stretch every litre of water.",
          "IOTAFLOW has no Jodhpur office or warehouse, and we say so openly. Meters are manufactured to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Effluent and Water Metering for Jodhpur's Dyeing Units",
        paragraphs: [
          "Jodhpur's textile dyeing and printing units discharge coloured effluent that is treated at common effluent treatment plants before it reaches the Jojari river. Pollution of the river has been the subject of long-running regulatory action, so units are under pressure to prove how much effluent they produce and where it goes.",
          "A full-bore electromagnetic meter on each unit's discharge line, or an AV5500 meter on an open channel, gives a continuous volume record. Logged through IOT Sense, that record can be shared with the CETP and with the Rajasthan State Pollution Control Board when asked.",
        ],
      },
      {
        title: "Calibration and Support in Jodhpur",
        paragraphs: [
          "Exporters of handicrafts, guar gum and textiles face buyer audits on water and environmental practice. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "We also integrate meters with PLC or SCADA through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Jodhpur's industrial areas each have their own flow measurement needs. This table links them to the right meters.",
  industrialAreas: [
    { area: "Boranada industrial area", industries: "Guar gum, food, handicrafts, engineering", need: "Steam, process water, borewell metering", meters: [M.vortex, M.mf, M.robust] },
    { area: "Basni industrial area", industries: "Textile dyeing and printing, steel, engineering", need: "Dyeing water, effluent to CETP, cooling water", meters: [M.mf, M.av] },
    { area: "Marudhar & Sangariya", industries: "Handicrafts, furniture, minerals, food", need: "Utility water, diesel for boilers and DG sets", meters: [M.robust, M.contoil] },
    { area: "Hotels & heritage properties", industries: "Hospitality", need: "Borewell and tanker water, chilled water energy", meters: [M.robust, M.btu] },
    { area: "City water & STPs", industries: "Water supply, sewage treatment", need: "Bulk water on canal-fed mains, STP outlet", meters: [M.insertion, M.mf] },
  ],

  compliance: {
    intro: "Water and effluent are both closely regulated in Jodhpur. These are the key metering points.",
    items: [
      cgwaItem("Jodhpur"),
      { title: "RSPCB consent and CETP discharge", text: "The Rajasthan State Pollution Control Board's consents generally require records of effluent discharged. Meters on each unit's line to the CETP provide them." },
      { title: "Water reuse in a desert city", text: "Recycling treated water for cooling or gardening saves scarce fresh water. Metering the recycled line alongside the borewell shows how much is saved." },
    ],
  },

  caseStudies: [3, 4, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Jodhpur's industrial instrumentation needs with telemetry, data logging and energy metering, alongside our flow meters.",
      "Our meters use standard outputs, so they connect to the PLC and SCADA systems used in Jodhpur's plants.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Jodhpur site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Jodhpur?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Jodhpur and western Rajasthan." },
    { q: "Do you have an office in Jodhpur?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Jodhpur sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter should a dyeing unit use for effluent?", a: "A full-bore electromagnetic meter such as MF-PRO is the usual choice. For open channels, the AV5500 area-velocity meter works without a flume." },
    { q: "Which meter suits steam in a guar gum plant?", a: "A VFM vortex flow meter with temperature and pressure compensation is the usual choice for saturated or superheated steam." },
    { q: "Can borewell readings be sent remotely?", a: "Yes. MF-PRO is CGWA compliant and works with IOT Sense telemetry, so readings reach you without a site visit." },
    { q: "Do you supply meters for Jodhpur hotels?", a: "Yes. Robust™ ultrasonic meters suit hotel water distribution, and ultrasonic BTU meters measure chilled-water energy." },
    { q: "How long does delivery to Jodhpur take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
