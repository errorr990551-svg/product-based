import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const kolkataSeoData = {
  city: "Kolkata",
  state: "West Bengal",
  metaTitle: "Flowmeter Manufacturer & Supplier in Kolkata | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Kolkata for Howrah, Haldia, Dankuni & Kalyani industry: electromagnetic, steam, gas, oil & BTU meters with NABL.",
  metaKeywords: "flowmeter manufacturer in kolkata, flowmeter supplier in kolkata, flow meter kolkata, electromagnetic flow meter kolkata, howrah flow meter, haldia flow meter, steam flow meter kolkata, BTU meter salt lake",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Kolkata", text: "Flow meters for Kolkata's engineering, jute, chemical, power, port and commercial sectors, from Howrah to Haldia and Kalyani." },
    { heading: "Steam, Oil & Gas Flow Meters for Haldia and Howrah Industry", text: "Vortex, Contoil® and gas meters for petrochemical, foundry and process plants in the Hooghly belt." },
    { heading: "BTU and Water Meters for Salt Lake Sector V and New Town Buildings", text: "Ultrasonic BTU, domestic water and fire pump test meters for IT parks and commercial towers." },
  ]),

  featuresData: withIcons([
    { title: "25+ Years", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers across Kolkata and West Bengal." },
    { title: "Heavy-Duty Range", description: "Meters for river water, steam, furnace oil and petrochemicals, matched to the Hooghly belt's demanding plants." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC, useful for Kolkata's public-sector and port buyers." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for installed meters in Kolkata plants." },
    { title: "ZED Gold & ISO", description: "Certified quality with German technical collaboration behind our designs." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Kolkata",
        paragraphs: [
          "Kolkata is the industrial and commercial capital of eastern India. Both banks of the Hooghly are lined with factories: Howrah's foundries and engineering works, jute mills that have run for more than a century, the Dankuni and Kalyani industrial areas, power stations such as Budge Budge, and the petrochemical, refinery and port complex at Haldia. Salt Lake Sector V and New Town add one of India's largest IT and commercial districts.",
          "IOTAFLOW is a flowmeter manufacturer that has built industrial flow meters since 1999. Our meters are manufactured at our New Delhi unit and supplied, installed and calibrated for Kolkata customers. As the manufacturer, we can match each meter to the very different duties found around Kolkata, from river water intakes to furnace oil and steam.",
        ],
        listTitle: "Flow meters we supply in Kolkata",
        listItems: [
          "MF-PRO electromagnetic meters for river water, process water and effluent",
          "UF-1500 insertion and clamp-on meters for large intake and distribution mains",
          "VFM and IVF vortex meters for steam in jute, chemical and food plants",
          "Contoil® and oval gear meters for furnace oil, LDO and lube oil",
          "EQZ and GasPro RPD meters for natural gas and city gas",
          "MF-TER flameproof meters for Haldia's hazardous areas",
          "Ultrasonic BTU meters for Sector V and New Town buildings",
        ],
        closingParagraph: "Every meter can be backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Kolkata",
        paragraphs: [
          "As a flowmeter supplier in Kolkata, we work with engineering firms in Howrah, jute mills along the river, chemical and petrochemical units in Haldia, food and FMCG plants in Dankuni, power and port operators, and facility managers in the city's IT parks and malls. Kolkata is also home to many EPC contractors and consultants who specify instruments for projects across eastern India.",
          "IOTAFLOW does not run a Kolkata warehouse, and we are open about it. Meters are made to order in New Delhi and dispatched to your site, with a lean process built for 7-day delivery. Our engineers visit for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Kolkata's Jute, Foundry and Process Industry",
        paragraphs: [
          "Jute mills use steam for softening and finishing and large amounts of water for processing. A vortex meter on the steam header and electromagnetic meters on water lines show how much each section uses, which is the basis for any energy-saving plan in an older mill.",
          "Howrah's foundries and forging shops burn furnace oil or gas. A Contoil® oil meter, whose accuracy does not depend on temperature or viscosity, gives a true reading of fuel used per heat. At Haldia, refineries and petrochemical plants need flameproof instruments, and the MF-TER electromagnetic meter with its Ex d IIC T6 transmitter is designed for those zones.",
        ],
      },
      {
        title: "Calibration and Support in Kolkata",
        paragraphs: [
          "Power, port and petrochemical customers need calibrated instruments for efficiency tests and audits. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers help with large-pipe insertion meters, open-channel measurement, hazardous-area selection and integration through 4-20 mA, pulse or Modbus outputs. AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Industry around Kolkata stretches along the Hooghly from Kalyani to Haldia. This table links the main areas to their typical flow measurement needs.",
  industrialAreas: [
    { area: "Howrah (Liluah, Belur, Bally)", industries: "Foundries, forging, engineering, rolling mills", need: "Furnace oil and gas, cooling water, compressed air", meters: [M.contoil, M.eqz, M.mf] },
    { area: "Haldia", industries: "Refinery, petrochemicals, chemicals, port", need: "Hazardous-area liquids, steam, effluent", meters: [M.mfter, M.vortex, M.mf] },
    { area: "Hooghly jute belt", industries: "Jute mills, textiles", need: "Steam for processing, river water intake", meters: [M.vortex, M.ivf, M.insertion] },
    { area: "Dankuni & Kalyani", industries: "Food, FMCG, pharmaceuticals, engineering", need: "Process water, steam, ETP outlet", meters: [M.mf, M.vortex, M.robust] },
    { area: "Budge Budge & riverside power", industries: "Thermal power, oil terminals", need: "Large-pipe river and cooling water, fuel oil", meters: [M.insertion, M.contoil] },
    { area: "Salt Lake Sector V & New Town", industries: "IT parks, offices, hospitals, malls", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
  ],

  compliance: {
    intro: "Kolkata-area plants usually need flow records for these authorities and audits.",
    items: [
      cgwaItem("Kolkata"),
      { title: "WBPCB consent conditions", text: "The West Bengal Pollution Control Board's consents typically limit water use and effluent discharge. Electromagnetic meters on the ETP outlet, logged through IOT Sense, keep those records ready." },
      { title: "Ganga basin discharge", text: "Industries discharging into the Hooghly, part of the Ganga basin, face close monitoring of effluent. Measuring treated-effluent flow continuously is a basic part of showing compliance." },
      { title: "Hazardous areas at Haldia", text: "Refinery and petrochemical zones need certified instruments. The MF-TER flameproof electromagnetic meter carries an Ex d IIC T6 transmitter." },
    ],
  },

  caseStudies: [1, 3, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW also supports Kolkata's industrial instrumentation needs with telemetry, data logging and energy metering. IOT Sense brings readings from many meters onto a single dashboard.",
      "Standard outputs let our meters connect to the DCS, PLC and SCADA systems in Kolkata's plants without special interfaces.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and we will recommend the right meter for your Kolkata site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Kolkata?", a: "IOTAFLOW manufactures industrial flow meters at its New Delhi unit and supplies, installs and calibrates them for customers in Kolkata, Howrah, Haldia and across West Bengal." },
    { q: "Do you have an office in Kolkata?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Kolkata sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter suits steam in a jute mill?", a: "A VFM inline vortex meter with temperature and pressure compensation is the usual choice. On large steam headers, the IVF insertion vortex meter is more economical." },
    { q: "What meter should a Howrah foundry use for furnace oil?", a: "A positive displacement meter such as Contoil® is recommended. Its accuracy does not depend on the oil's temperature or viscosity." },
    { q: "Do you supply flameproof flow meters for Haldia?", a: "Yes. The MF-TER flameproof electromagnetic meter, with an Ex d IIC T6 transmitter and ±0.2% accuracy, is designed for hazardous areas." },
    { q: "Can you measure water on a large river intake pipe?", a: "Yes. Insertion ultrasonic meters such as the UF-1500 Insertion are economical for large pipes, because they do not require cutting the main." },
    { q: "Do you supply BTU meters for Salt Lake Sector V?", a: "Yes. IOTAFLOW's ultrasonic BTU meter measures chilled-water energy for HVAC billing and energy audits." },
    { q: "How quickly can a meter be delivered to Kolkata?", a: "IOTAFLOW's lean manufacturing unit is built for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site in Kolkata?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
