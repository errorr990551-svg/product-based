import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const maduraiSeoData = {
  city: "Madurai",
  state: "Tamil Nadu",
  metaTitle: "Flowmeter Manufacturer & Supplier in Madurai | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Madurai for Kappalur, K. Pudur, food, rubber & textile units: electromagnetic, ultrasonic & BTU meters with NABL.",
  metaKeywords: "flowmeter manufacturer in madurai, flowmeter supplier in madurai, flow meter madurai, electromagnetic flow meter madurai, kappalur SIDCO flow meter, ultrasonic water meter madurai, BTU meter madurai, borewell flow meter madurai",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Madurai", text: "Flow meters for Madurai's food, rubber, textile, engineering and hospital sectors, and for water projects across southern Tamil Nadu." },
    { heading: "Water & Effluent Flow Meters for Kappalur and K. Pudur SIDCO Units", text: "MF-PRO electromagnetic meters for process water, borewells and ETP outlets." },
    { heading: "Bulk Water Metering for Madurai's Supply Schemes and Townships", text: "Insertion and clamp-on ultrasonic meters for large mains, with IOT Sense telemetry." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has designed and manufactured flow meters in New Delhi since 1999 and supplies southern Tamil Nadu, including Madurai." },
    { title: "Water-First Approach", description: "In a city that depends on the Vaigai and on groundwater, we help users measure every source and every litre." },
    { title: "7-Day Delivery", description: "Lean manufacturing built for fast 7-day delivery of industrial flow meters to Madurai sites." },
    { title: "NABL Calibration", description: "On-site NABL (ISO/IEC 17025) calibration for meters at Madurai plants, hospitals and utilities." },
    { title: "Support That Stays", description: "Sizing, installation guidance, commissioning and AMC from our engineering team." },
    { title: "Certified Maker", description: "ZED Gold and ISO certified, and an approved vendor for PSUs including NTPC." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Madurai",
        paragraphs: [
          "Madurai is the commercial heart of southern Tamil Nadu. Its industry is spread across the Kappalur and K. Pudur SIDCO estates, the ELCOT IT SEZ, and many units in food processing, rubber products, textiles, granite and engineering along the Dindigul, Virudhunagar and Tuticorin roads. The city is also a major centre for hospitals and education, and its temples and tourism draw huge crowds, all of which places heavy demands on water supply.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. We manufacture our meters at our New Delhi unit and supply, install and calibrate them for Madurai customers. As the manufacturer, we can select the right meter for each Madurai user, whether it is a food plant's clean water line or a municipal trunk main.",
        ],
        listTitle: "Flow meters we supply in Madurai",
        listItems: [
          "MF-PRO electromagnetic meters for process water, borewells and effluent",
          "Robust™ inline ultrasonic meters for clean water distribution",
          "UF-1500 insertion and clamp-on meters for large or running water mains",
          "VFM vortex meters for steam in food, rubber and textile processing",
          "Ultrasonic BTU meters for hospitals, IT SEZ and commercial buildings",
          "Contoil® meters for diesel used in DG sets and boilers",
        ],
        closingParagraph: "NABL on-site calibration and AMC support are available for every meter we supply.",
      },
      {
        title: "Flowmeter Supplier in Madurai",
        paragraphs: [
          "As a flowmeter supplier in Madurai, we support food and edible-oil processors, rubber goods makers, textile units, hospitals managing large chilled-water and domestic-water systems, and contractors working on water supply and sewerage schemes in the city and nearby towns.",
          "IOTAFLOW does not have a Madurai branch. Meters are manufactured to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Water Measurement in a Water-Stressed City",
        paragraphs: [
          "Madurai relies on the Vaigai river, reservoir releases and groundwater, and dry years put all three under pressure. For industries, hospitals and large campuses, the first step to saving water is knowing how much each borewell, tanker connection and municipal line supplies, and how much each building or process uses.",
          "Electromagnetic and ultrasonic meters with a totaliser make this simple. When the readings are logged through IOT Sense, a facility manager can see daily use, spot leaks overnight and show water savings to management and regulators.",
        ],
      },
      {
        title: "Calibration and Service for Madurai Customers",
        paragraphs: [
          "Food and pharma units, hospitals and utilities increasingly need calibration records for their meters. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration, so meters can be checked without removing them from service.",
          "We also help with integration to PLC, SCADA or BMS through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters verified through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Madurai's industry and institutions are spread around the city. This table links each area to its typical flow measurement needs.",
  industrialAreas: [
    { area: "Kappalur SIDCO", industries: "Engineering, food processing, rubber, plastics", need: "Process water, steam, compressed air", meters: [M.mf, M.vortex, M.trx] },
    { area: "K. Pudur SIDCO", industries: "Small engineering, food and consumer goods", need: "Borewell metering, ETP outlet", meters: [M.mf, M.robust] },
    { area: "ELCOT IT SEZ & commercial areas", industries: "IT campuses, offices, malls", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
    { area: "Hospitals & medical colleges", industries: "Healthcare", need: "Chilled water energy, domestic and RO water, STP flow", meters: [M.btu, M.robust, M.mf] },
    { area: "City water & sewerage schemes", industries: "Municipal supply and sewage treatment", need: "Trunk-main metering, STP inlet and outlet, open channels", meters: [M.insertion, M.mf, M.av] },
  ],

  compliance: {
    intro: "Industries and large campuses in Madurai typically need to cover these flow metering requirements.",
    items: [
      cgwaItem("Madurai"),
      { title: "TNPCB consent conditions", text: "Tamil Nadu Pollution Control Board consents generally set limits on water use and effluent. Metering the ETP or STP outlet keeps the records inspectors ask for." },
      { title: "Hospital and campus water audits", text: "Large hospitals and campuses are expected to manage water carefully. Sub-metering each building and the STP outlet shows where water goes and supports reuse plans." },
    ],
  },

  caseStudies: [3, 5, 2],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Madurai's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Standard outputs mean our meters connect easily to the PLC, SCADA or building management systems already used in Madurai.",
    ],
    highlight: "Tell us your fluid, pipe size and flow range through the enquiry form, and we will recommend the right meter for your Madurai site.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Madurai?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Madurai and across southern Tamil Nadu." },
    { q: "Do you have an office in Madurai?", a: "Our head office and manufacturing unit are in New Delhi. Meters are dispatched to Madurai sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter is best for a hospital's water system?", a: "For domestic and RO water, a Robust™ ultrasonic or MF-PRO electromagnetic meter works well. For chilled-water energy, use an ultrasonic BTU meter." },
    { q: "How can water be metered on a large municipal main?", a: "An insertion ultrasonic meter such as the UF-1500 Insertion is economical on large pipes, because the pipe does not need to be cut. Multi-path (4-track) designs improve accuracy." },
    { q: "Do you supply borewell flow meters in Madurai?", a: "Yes. The MF-PRO electromagnetic meter is CGWA compliant and can send data through IOT Sense telemetry." },
    { q: "Which meter suits steam in a rubber or food plant?", a: "A VFM vortex flow meter with temperature and pressure compensation is the usual choice for saturated or superheated steam." },
    { q: "How quickly can a meter reach Madurai?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site in Madurai?", a: "Yes, we offer NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
