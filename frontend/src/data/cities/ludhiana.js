import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const ludhianaSeoData = {
  city: "Ludhiana",
  state: "Punjab",
  metaTitle: "Flowmeter Manufacturer & Supplier in Ludhiana | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Ludhiana for hosiery, dyeing, bicycle, auto parts & Focal Point units: effluent, steam, gas & air meters with NABL.",
  metaKeywords: "flowmeter manufacturer in ludhiana, flowmeter supplier in ludhiana, flow meter ludhiana, dyeing effluent flow meter ludhiana, electromagnetic flow meter ludhiana, focal point ludhiana flow meter, steam flow meter ludhiana, PPCB flow meter",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Ludhiana", text: "Flow meters for Ludhiana's hosiery, dyeing, bicycle, auto parts, forging and food industries." },
    { heading: "Dyeing Effluent Flow Meters for Ludhiana CETP Clusters", text: "MF-PRO meters with IOT Sense logging for units connected to Tajpur Road, Bahadurke and Focal Point CETPs." },
    { heading: "Steam, Gas & Compressed Air Metering for Ludhiana Engineering Units", text: "Vortex, gas and TRX meters that show utility cost per piece." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies Punjab's industrial capital, Ludhiana." },
    { title: "Effluent Know-How", description: "Meters chosen for dyeing effluent and process water, where clogging and corrosion defeat ordinary meters." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for installed meters in Ludhiana." },
    { title: "Full Support", description: "Sizing, installation guidance, commissioning and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Ludhiana",
        paragraphs: [
          "Ludhiana is Punjab's industrial capital and one of India's great MSME cities. It makes a large share of India's woollen hosiery and knitwear, a large share of its bicycles and bicycle parts, and huge volumes of auto components, sewing machine parts, hand tools, forgings and fasteners. Its dyeing houses colour yarn and fabric for the whole knitwear trade, and food, dairy and agro-processing units serve Punjab's farms. Most of this activity is concentrated in the Focal Points, the industrial areas along Tajpur Road and Bahadurke Road, and the Dhandari and Giaspura belts.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are manufactured at our New Delhi unit and supplied, installed and calibrated for Ludhiana customers. Building our own meters means we can choose liners and electrodes that survive dyeing effluent and select the right type for each engineering or food application.",
        ],
        listTitle: "What we supply in Ludhiana",
        listItems: [
          "MF-PRO electromagnetic meters for dyeing water, effluent and CETP connections",
          "VFM and IVF vortex meters for steam in dyeing and food units",
          "EQZ and GasPro RPD meters for PNG and LPG in forging and heat treatment",
          "TRX ultrasonic air meters for compressed air in engineering units",
          "Contoil® meters for furnace oil and diesel",
          "UF-1500 clamp-on meters for checking flow without cutting pipes",
        ],
        closingParagraph: "Every meter can be backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Ludhiana",
        paragraphs: [
          "As a flowmeter supplier in Ludhiana, we work with dyeing houses that must account for water and effluent, hosiery and knitwear processors, bicycle and auto parts makers managing compressed air and furnace fuel, forging and fastener units, and dairy and food processors handling steam and process water.",
          "IOTAFLOW does not have a Ludhiana branch. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Dyeing Effluent and the Buddha Nullah",
        paragraphs: [
          "Ludhiana's dyeing units send their effluent to common effluent treatment plants, such as those serving the Tajpur Road, Bahadurke Road and Focal Point clusters. Pollution of the Buddha Nullah, which flows into the Sutlej, has made this one of the most watched industrial issues in Punjab, and units are expected to show how much effluent they produce.",
          "Dyeing effluent is hot, coloured and often contains salts and fibres that clog mechanical meters. A full-bore electromagnetic meter with a suitable liner is the reliable choice, and logging its totals through IOT Sense gives a daily record for the CETP and the Punjab Pollution Control Board. Metering fresh water per batch also shows dyers where they can save water and steam.",
        ],
      },
      {
        title: "Calibration and Support in Ludhiana",
        paragraphs: [
          "Exporters of knitwear, bicycles and auto parts face buyer and ISO audits where calibration records are checked. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "We also integrate meters with PLC or SCADA through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Ludhiana's industrial belts each have their own specialities. This table links them to the flow measurement they typically need.",
  industrialAreas: [
    { area: "Focal Point (Phases I–VIII)", industries: "Auto parts, bicycles, fasteners, engineering", need: "Compressed air, furnace gas and oil, cooling water", meters: [M.trx, M.rpd, M.contoil] },
    { area: "Tajpur Road & Bahadurke Road", industries: "Dyeing houses, hosiery processing", need: "Dyeing water, steam, effluent to CETP", meters: [M.mf, M.vortex] },
    { area: "Giaspura & Dhandari", industries: "Forging, hand tools, machine parts", need: "Furnace fuel, quench oil, compressed air", meters: [M.eqz, M.oval, M.trx] },
    { area: "Dairy & agro-processing", industries: "Milk, food, rice and grain processing", need: "Process water, steam, CIP flow", meters: [M.mf, M.vortex] },
    { area: "City STPs & drains", industries: "Sewage treatment, drainage", need: "STP outlet, open-channel discharge", meters: [M.mf, M.av] },
  ],

  compliance: {
    intro: "Effluent is under very close watch in Ludhiana. These are the key flow metering points.",
    items: [
      cgwaItem("Ludhiana"),
      { title: "PPCB consent and CETP discharge", text: "The Punjab Pollution Control Board's consents generally require records of effluent discharged. A meter on each dyeing unit's line to the CETP provides the volume record." },
      { title: "Groundwater in Punjab", text: "Punjab's groundwater has been falling for decades, and many blocks are classed as over-exploited. Metering borewells is the first step to proving water savings." },
    ],
  },

  caseStudies: [1, 6, 3],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Ludhiana's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC and SCADA systems used in Ludhiana's units.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Ludhiana unit.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Ludhiana?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Ludhiana and across Punjab." },
    { q: "Do you have an office in Ludhiana?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Ludhiana sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter is best for dyeing effluent?", a: "A full-bore electromagnetic meter such as MF-PRO, with a liner suited to hot, coloured effluent, is the reliable choice. It has no moving parts to clog." },
    { q: "Which meter suits steam in a dyeing house?", a: "A VFM vortex meter with temperature and pressure compensation is the usual choice. On large headers, the IVF insertion vortex meter is more economical." },
    { q: "How can a forging unit measure gas consumption?", a: "A GasPro RPD rotary gas meter (DN25–DN200, MID certified) or an EQZ turbine gas meter on each furnace shows gas use per heat." },
    { q: "Can you measure compressed air in a bicycle parts plant?", a: "Yes. The TRX ultrasonic air flow meter measures compressed air per header for leak detection and energy audits." },
    { q: "How long does delivery to Ludhiana take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
