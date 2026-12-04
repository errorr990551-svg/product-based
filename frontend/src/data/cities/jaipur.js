import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const jaipurSeoData = {
  city: "Jaipur",
  state: "Rajasthan",
  metaTitle: "Flowmeter Manufacturer & Supplier in Jaipur | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Jaipur for Sitapura, VKIA, Sanganer textile printing & Mahindra World City: water, steam & BTU meters with NABL.",
  metaKeywords: "flowmeter manufacturer in jaipur, flowmeter supplier in jaipur, flow meter jaipur, electromagnetic flow meter jaipur, sitapura flow meter, sanganer textile flow meter, borewell flow meter jaipur, BTU meter jaipur hotel",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Jaipur", text: "Flow meters for Jaipur's engineering, textile printing, gems, food, IT and hospitality sectors." },
    { heading: "Water and Effluent Meters for Sanganer and Bagru Textile Printing Units", text: "Measure printing and washing water and CETP discharge with MF-PRO meters and IOT Sense." },
    { heading: "Borewell & BTU Metering for Jaipur Hotels, Hospitals and Campuses", text: "CGWA-compliant borewell meters and BTU meters for a water-scarce city." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers across Jaipur and Rajasthan." },
    { title: "Water-Scarcity Focus", description: "In a desert-state capital, we help Jaipur users measure and save every litre of groundwater." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL Calibration", description: "On-site NABL (ISO/IEC 17025) calibration for meters at Jaipur plants, hotels and utilities." },
    { title: "Engineering Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, and an approved vendor for PSUs including NTPC." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Jaipur",
        paragraphs: [
          "Jaipur, the capital of Rajasthan, combines heritage tourism with a broad industrial base. Sitapura Industrial Area and its SEZ host engineering, gems and jewellery, and electronics units. Vishwakarma Industrial Area (VKIA) is one of the state's largest estates, with engineering, food and chemical plants. Sanganer and Bagru are famous for hand-block and screen textile printing, Mahindra World City adds IT and manufacturing campuses, and hundreds of hotels and hospitals serve visitors and residents.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. We manufacture our meters at our New Delhi unit and supply, install and calibrate them for Jaipur customers. Building our own meters lets us select the right sensor and materials for Jaipur's applications, from textile effluent to hotel chilled-water systems.",
        ],
        listTitle: "Our flow meters for Jaipur",
        listItems: [
          "MF-PRO electromagnetic meters for borewells, process water and textile effluent",
          "Robust™ ultrasonic meters for hotel, campus and township water distribution",
          "Ultrasonic BTU meters for hotels, hospitals and IT buildings",
          "VFM vortex meters for steam in textile processing and food plants",
          "TRX air flow meters for compressed air in engineering units",
          "AV5500 area-velocity meters for drains and CETP channels",
        ],
        closingParagraph: "NABL on-site calibration and AMC options come with every meter.",
      },
      {
        title: "Flowmeter Supplier in Jaipur",
        paragraphs: [
          "As a flowmeter supplier in Jaipur, we work with engineering and food plants in VKIA and Sitapura, textile printers in Sanganer and Bagru, IT and manufacturing campuses in Mahindra World City, and hotel and hospital engineering teams who must manage scarce water and high cooling loads.",
          "IOTAFLOW does not have a Jaipur branch office. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Jaipur's road connection to Delhi makes dispatch and engineer visits straightforward.",
        ],
      },
      {
        title: "Water Measurement in a Desert-State Capital",
        paragraphs: [
          "Rajasthan is India's largest state but has only a small share of its water resources, and much of Jaipur's groundwater is classed as over-exploited. Industries, hotels and institutions that run borewells are expected to meter them, and many have to show that they are recycling treated water. Knowing exactly how much each borewell supplies is the starting point for any water-saving plan.",
          "Textile printing in Sanganer and Bagru uses large volumes of water for washing fabric, and its effluent has long been a concern. Metering fresh water per batch and treated effluent sent to the common treatment plant helps units cut water use and stay within their consent conditions.",
        ],
      },
      {
        title: "Calibration and Support in Jaipur",
        paragraphs: [
          "Engineering exporters, food plants and hotels need calibrated meters for audits and certifications. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers integrate meters with BMS, SCADA or PLC through 4-20 mA, pulse or Modbus outputs, add IOT Sense telemetry where required, and offer AMC plans.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Jaipur's industrial estates and hospitality sector each have distinct flow measurement needs. This table links them to the right meters.",
  industrialAreas: [
    { area: "Vishwakarma Industrial Area (VKIA)", industries: "Engineering, food, chemicals, bearings", need: "Process water, compressed air, ETP outlet", meters: [M.mf, M.trx] },
    { area: "Sitapura Industrial Area & SEZ", industries: "Gems and jewellery, engineering, electronics", need: "Borewell metering, compressed air, RO water", meters: [M.mf, M.trx, M.robust] },
    { area: "Sanganer & Bagru", industries: "Textile printing and dyeing", need: "Washing water, steam, CETP discharge", meters: [M.mf, M.vortex, M.av] },
    { area: "Mahindra World City", industries: "IT campuses, manufacturing", need: "Chilled water energy, STP flow, fire pump tests", meters: [M.btu, M.mf, M.fire] },
    { area: "Hotels & hospitals", industries: "Hospitality, healthcare", need: "Borewell and domestic water, chilled water energy", meters: [M.robust, M.btu] },
  ],

  compliance: {
    intro: "Water rules weigh heavily on Jaipur users. These are the key flow metering points.",
    items: [
      cgwaItem("Jaipur"),
      { title: "RSPCB consent conditions", text: "The Rajasthan State Pollution Control Board's consents generally require records of effluent discharged. Electromagnetic meters on ETP outlets and CETP connections, logged through IOT Sense, keep them ready." },
      { title: "Over-exploited groundwater blocks", text: "Much of Jaipur district is classed as over-exploited for groundwater, so new abstraction is closely controlled and existing users are expected to meter what they draw." },
      { title: "Hotel water and energy audits", text: "Hotels track water and cooling energy per guest-night. Robust™ water meters and ultrasonic BTU meters provide the data." },
    ],
  },

  caseStudies: [5, 3, 6],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Jaipur's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC, SCADA and BMS systems used in Jaipur's plants and hotels.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Jaipur site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Jaipur?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Jaipur and across Rajasthan." },
    { q: "Do you have an office in Jaipur?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Jaipur sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter suits textile printing effluent in Sanganer?", a: "A full-bore electromagnetic meter such as MF-PRO is the usual choice for effluent. For open channels to a CETP, the AV5500 area-velocity meter works without a flume." },
    { q: "Do Jaipur hotels need borewell meters?", a: "Users drawing groundwater under a CGWA NOC must fit a digital flow meter on each borewell. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "Which meter measures chilled-water energy in a hotel?", a: "An ultrasonic BTU meter measures chilled-water energy. Our hotel water and BTU case study shows how it is used." },
    { q: "What meter should a VKIA engineering unit use for compressed air?", a: "The TRX ultrasonic air flow meter measures compressed air per header for leak detection and energy audits." },
    { q: "How long does delivery to Jaipur take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site in Jaipur?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
