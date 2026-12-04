import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const dehradunSeoData = {
  city: "Dehradun",
  state: "Uttarakhand",
  metaTitle: "Flowmeter Manufacturer & Supplier in Dehradun | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Dehradun for Selaqui SIDCUL pharma, Langha Road, hotels & institutions: water, steam, BTU & borewell meters with NABL.",
  metaKeywords: "flowmeter manufacturer in dehradun, flowmeter supplier in dehradun, flow meter dehradun, flow meter uttarakhand, selaqui flow meter, pharma flow meter dehradun, borewell flow meter dehradun, BTU meter dehradun",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Dehradun", text: "Flow meters for Dehradun's Selaqui pharma cluster, Langha Road industries, hotels, schools and institutions." },
    { heading: "Purified Water, Steam & Effluent Meters for Selaqui Pharma Plants", text: "MF-PRO and vortex meters with documented NABL calibration for GMP audits." },
    { heading: "Water & Energy Metering for Dehradun Hotels, Campuses and Hospitals", text: "Robust™ water meters, BTU meters and CGWA-compliant borewell meters." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies Dehradun and Uttarakhand." },
    { title: "Pharma-Ready", description: "Meters and NABL calibration records that suit GMP audits in Selaqui's pharma plants." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters at Dehradun plants and campuses." },
    { title: "Full Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Dehradun",
        paragraphs: [
          "Dehradun is the capital of Uttarakhand, known for its schools, research institutes and defence establishments as much as for industry. Its main industrial base is the SIDCUL Integrated Industrial Estate at Selaqui, which hosts pharmaceutical, FMCG, packaging and electronics plants. Langha Road, Patel Nagar and Mohabbewala add engineering and light manufacturing, and the city's hotels, hospitals and large residential campuses are significant users of water and energy.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are manufactured at our New Delhi unit and supplied, installed and calibrated for Dehradun customers. Because we make our own meters, we can match each Dehradun application with the right type, whether a Selaqui plant's purified-water loop or a school campus borewell.",
        ],
        listTitle: "What we supply in Dehradun",
        listItems: [
          "MF-PRO electromagnetic meters for purified water, process water, borewells and ETP",
          "VFM vortex meters for steam in pharma and FMCG plants",
          "Robust™ ultrasonic meters for campus, hotel and hospital water distribution",
          "Ultrasonic BTU meters for hospitals, hotels and institutional buildings",
          "TRX air flow meters for compressed air",
          "Contoil® meters for diesel in boilers and DG sets",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Dehradun",
        paragraphs: [
          "As a flowmeter supplier in Dehradun, we work with pharma and FMCG plants in Selaqui, engineering units on Langha Road and in Patel Nagar, hotel and hospital engineering teams, and the estate offices of schools, universities and research campuses. For the larger SIIDCUL estate in the plains, see our Haridwar page.",
          "IOTAFLOW does not have a Dehradun office. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Pharma Plants and Campuses",
        paragraphs: [
          "Pharma plants in Selaqui need reliable measurement on purified water, steam and utilities, and auditors expect calibration certificates for every critical instrument. Electromagnetic meters suit purified water and effluent, vortex meters measure steam per block, and NABL on-site calibration keeps the records up to date without stopping production.",
          "Dehradun's schools, institutes and campuses often draw their own groundwater and run central kitchens, hostels and laundries. Metering each borewell and building shows where water is used and lost, and BTU meters on chilled-water systems in hospitals and hotels show cooling energy per building. Our hotel water and BTU case study shows the method.",
        ],
      },
      {
        title: "Calibration and Support in Dehradun",
        paragraphs: [
          "IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place for GMP, ISO and energy audits.",
          "Our engineers integrate meters with PLC, SCADA or BMS through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Dehradun's flow measurement needs come from its pharma estate and its many institutions. This table links each area to the right meters.",
  industrialAreas: [
    { area: "SIDCUL Selaqui", industries: "Pharma, FMCG, packaging, electronics", need: "Purified water, steam, compressed air, ETP outlet", meters: [M.mf, M.vortex, M.trx] },
    { area: "Langha Road", industries: "Engineering, food, light manufacturing", need: "Process water, borewell metering", meters: [M.mf, M.robust] },
    { area: "Patel Nagar & Mohabbewala", industries: "Engineering, printing, workshops", need: "Utility water, compressed air, diesel", meters: [M.robust, M.trx, M.contoil] },
    { area: "Schools, institutes & campuses", industries: "Education, research, defence establishments", need: "Borewell water, building water, STP outlet", meters: [M.mf, M.robust] },
    { area: "Hotels & hospitals", industries: "Hospitality, healthcare", need: "Domestic water, chilled water energy, fire pump tests", meters: [M.robust, M.btu, M.fire] },
  ],

  compliance: {
    intro: "Dehradun users typically need flow records for these requirements.",
    items: [
      cgwaItem("Dehradun"),
      { title: "UEPPCB consent conditions", text: "The Uttarakhand Environment Protection and Pollution Control Board's consents generally require records of effluent discharged. Electromagnetic meters on ETP and STP outlets provide them." },
      { title: "GMP calibration records", text: "Pharma auditors expect calibration certificates for critical instruments. NABL on-site calibration provides them without removing meters." },
    ],
  },

  caseStudies: [5, 3, 2],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Dehradun's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC, SCADA and BMS systems used in Dehradun's plants and campuses.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Dehradun site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Dehradun?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Dehradun and across Uttarakhand." },
    { q: "Do you have an office in Dehradun?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Dehradun sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter suits purified water in a Selaqui pharma plant?", a: "A full-bore electromagnetic meter such as MF-PRO measures purified water without moving parts. NABL on-site calibration supports GMP records." },
    { q: "Which meter measures steam in a pharma plant?", a: "A VFM vortex flow meter with temperature and pressure compensation is the usual choice for saturated or superheated steam." },
    { q: "Do schools and campuses need borewell meters?", a: "Users drawing groundwater under a CGWA NOC must fit a digital flow meter on each borewell. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "Can hospitals in Dehradun meter chilled-water energy?", a: "Yes. An ultrasonic BTU meter measures chilled-water energy per building." },
    { q: "How long does delivery to Dehradun take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
