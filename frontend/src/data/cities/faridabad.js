import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const faridabadSeoData = {
  city: "Faridabad",
  state: "Haryana",
  metaTitle: "Flowmeter Manufacturer & Supplier in Faridabad | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Faridabad for auto parts, tractor, forging & IMT units: electromagnetic, oil, gas & compressed-air meters with NABL.",
  metaKeywords: "flowmeter manufacturer in faridabad, flowmeter supplier in faridabad, flow meter faridabad, electromagnetic flow meter faridabad, forging gas flow meter faridabad, compressed air flow meter faridabad, IMT faridabad flow meter, ballabgarh flow meter",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Faridabad", text: "Flow meters for Faridabad's auto parts, tractor, forging, electrical and engineering industries, next door to our New Delhi unit." },
    { heading: "Gas, Oil & Cooling Water Meters for Faridabad Forging and Heat-Treatment Shops", text: "Measure fuel per tonne and protect furnaces with GasPro RPD, Contoil® and MF-PRO meters." },
    { heading: "Compressed Air Metering for Faridabad Auto Component Plants", text: "TRX and SCHMIDT meters that expose leaks and cut compressor power." },
  ]),

  featuresData: withIcons([
    { title: "Our Neighbourhood", description: "IOTAFLOW manufactures in New Delhi, so Faridabad's industrial sectors are among the closest we serve." },
    { title: "Since 1999", description: "More than 25 years of designing and manufacturing industrial flow meters." },
    { title: "7-Day Delivery", description: "Lean manufacturing built for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters in Faridabad plants." },
    { title: "Hands-On Support", description: "Sizing, installation guidance, commissioning and AMC from engineers who can reach Faridabad quickly." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Faridabad",
        paragraphs: [
          "Faridabad is Haryana's oldest large industrial city and one of North India's biggest engineering clusters. Its numbered industrial sectors, especially Sectors 24, 25 and 27, along with the NIT area, Ballabgarh and IMT Faridabad, host thousands of units making auto components, tractors and farm equipment, forgings and castings, electrical goods, rubber products and machinery. Many supply the car and two-wheeler plants of the NCR.",
          "IOTAFLOW is a flowmeter manufacturer that has built industrial flow meters in New Delhi since 1999. Faridabad borders South Delhi, so it is one of the easiest places for us to supply, install and calibrate meters. We design and build our meters ourselves, which means each Faridabad meter is chosen for its real fluid, size and duty.",
        ],
        listTitle: "What we supply in Faridabad",
        listItems: [
          "GasPro RPD and EQZ meters for PNG and natural gas in forging and heat treatment",
          "Contoil® and oval gear meters for furnace oil, diesel and quench oil",
          "MF-PRO electromagnetic meters for cooling water, borewells and ETP outlets",
          "TRX ultrasonic air and SCHMIDT thermal mass meters for compressed air",
          "UF-1500 clamp-on meters for checking flow on running lines",
          "Fire Pump Test Meters for NFPA 20/25 tests in factories",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration and AMC support.",
      },
      {
        title: "Flowmeter Supplier in Faridabad",
        paragraphs: [
          "As a flowmeter supplier in Faridabad, we work with forging and heat-treatment shops tracking fuel per tonne, auto component makers cutting compressed air waste, tractor and machinery plants managing paint-shop utilities, and electrical and rubber units needing reliable cooling and process water measurement.",
          "IOTAFLOW's head office and factory are in New Delhi, a short distance from Faridabad. Meters are made to order and dispatched with a lean process built for 7-day delivery, and our engineers can visit Faridabad sites quickly for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Forging, Heat Treatment and Auto Parts",
        paragraphs: [
          "Forging furnaces and heat-treatment lines are the biggest energy users in many Faridabad units. Since NCR industries moved to cleaner fuels such as PNG, a gas meter on each furnace is the simplest way to track fuel per tonne of forgings and spot burners that need tuning. A GasPro RPD meter covers DN25–DN200 and is MID certified.",
          "Auto component plants also run large air compressors, and leaks can waste a big share of their power. A TRX meter on each header shows consumption per line and per shift. Cooling water for furnaces, induction heaters and machine tools is best measured with a full-bore electromagnetic meter, as in our steel plant cooling case study.",
        ],
      },
      {
        title: "Calibration and Support in Faridabad",
        paragraphs: [
          "Faridabad's auto suppliers work to IATF 16949 and customer audits where calibration records are checked. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers integrate meters with PLC or SCADA through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Faridabad's industrial sectors share an engineering focus but differ in detail. This table links each area to its typical flow measurement needs.",
  industrialAreas: [
    { area: "Sectors 24, 25 & 27", industries: "Auto components, forging, electrical, rubber", need: "Furnace gas and oil, compressed air, cooling water", meters: [M.rpd, M.contoil, M.trx] },
    { area: "NIT industrial area", industries: "Small engineering, machining, fabrication", need: "Compressed air, utility water", meters: [M.trx, M.mf] },
    { area: "Ballabgarh & Sector 58–59", industries: "Tractors, farm equipment, castings", need: "Paint-shop water and gas, foundry fuel, ETP outlet", meters: [M.mf, M.eqz, M.contoil] },
    { area: "IMT Faridabad", industries: "New auto, electronics and engineering plants", need: "Borewell metering, STP flow, fire pump tests", meters: [M.mf, M.fire] },
    { area: "Faridabad hospitals & commercial", industries: "Healthcare, malls, housing", need: "Chilled water energy, domestic water", meters: [M.btu, M.robust] },
  ],

  compliance: {
    intro: "Faridabad units usually need flow records for these requirements.",
    items: [
      cgwaItem("Faridabad"),
      { title: "HSPCB consent conditions", text: "The Haryana State Pollution Control Board's consents generally require records of effluent discharged. Electromagnetic meters on ETP outlets, logged through IOT Sense, keep them ready." },
      { title: "NCR cleaner-fuel rules", text: "NCR industries have been moved towards approved fuels such as PNG. Gas meters on each furnace document consumption and support energy audits." },
    ],
  },

  caseStudies: [1, 6, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Faridabad's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC and SCADA systems used in Faridabad's plants.",
    ],
    highlight: "Tell us your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Faridabad plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer near Faridabad?", a: "Yes. IOTAFLOW manufactures flow meters in New Delhi, next to Faridabad, and supplies, installs and calibrates them for Faridabad customers." },
    { q: "Do you have an office in Faridabad?", a: "Our head office and factory are in New Delhi. Our engineers visit Faridabad sites for commissioning and NABL on-site calibration." },
    { q: "Which meter measures PNG used by a forging furnace?", a: "A GasPro RPD rotary gas meter (DN25–DN200, MID certified) or an EQZ turbine gas meter on each furnace line shows gas use per heat." },
    { q: "Which meter suits quench oil or furnace oil?", a: "A positive displacement meter such as Contoil® or an oval gear meter is recommended for oils." },
    { q: "How can an auto parts plant cut compressed air waste?", a: "Fit a TRX ultrasonic air meter or SCHMIDT thermal mass meter on each header to find leaks and track use per line." },
    { q: "Do you supply CGWA-compliant borewell meters?", a: "Yes. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "How fast can you deliver to Faridabad?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters, and Faridabad is close to our factory." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
