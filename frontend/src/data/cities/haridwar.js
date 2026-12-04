import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const haridwarSeoData = {
  city: "Haridwar",
  state: "Uttarakhand",
  metaTitle: "Flowmeter Manufacturer & Supplier in Haridwar | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Haridwar for SIIDCUL FMCG, pharma, auto & BHEL-area units: effluent, steam, air & borewell meters with NABL.",
  metaKeywords: "flowmeter manufacturer in haridwar, flowmeter supplier in haridwar, flow meter haridwar, siidcul haridwar flow meter, electromagnetic flow meter haridwar, FMCG plant flow meter, pharma flow meter haridwar, effluent flow meter uttarakhand",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Haridwar", text: "Flow meters for SIIDCUL Haridwar's FMCG, pharma, auto and engineering plants, and for the BHEL Ranipur belt." },
    { heading: "Effluent Meters for Plants in the Ganga Basin", text: "MF-PRO meters with IOT Sense logging to record every litre discharged." },
    { heading: "Steam, Air & Process Water Metering for FMCG and Pharma Lines", text: "Vortex, TRX and electromagnetic meters that show utility cost per batch." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies Haridwar's industrial estates." },
    { title: "Effluent Focus", description: "Meters and logging for plants that discharge in the Ganga basin, where effluent is closely watched." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for meters at Haridwar plants." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Haridwar",
        paragraphs: [
          "Haridwar is famous as a pilgrimage city on the Ganga, but it is also Uttarakhand's biggest industrial centre. The SIIDCUL Integrated Industrial Estate at Roshnabad hosts large FMCG, personal care, pharma, auto and two-wheeler, and electrical plants. The BHEL Ranipur complex and its ancillary units make heavy electrical equipment, and Bahadrabad and the surrounding belts add food, paper and engineering units. Ashrams, hotels and dharamshalas serving millions of pilgrims add a large water demand.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are manufactured at our New Delhi unit and supplied, installed and calibrated for Haridwar customers. Because we make our own meters, we can select the right type for each Haridwar plant, from an FMCG plant's process water to an auto plant's compressed air.",
        ],
        listTitle: "What we supply in Haridwar",
        listItems: [
          "MF-PRO electromagnetic meters for process water, borewells, ETP and STP",
          "VFM and IVF vortex meters for steam in FMCG, pharma and food plants",
          "TRX ultrasonic air meters for compressed air in auto and electrical plants",
          "SCHMIDT thermal mass meters for process gases",
          "AV5500 area-velocity meters for drains and open-channel discharge",
          "Robust™ ultrasonic meters for ashram, hotel and township water",
        ],
        closingParagraph: "NABL on-site calibration and AMC are available for every meter.",
      },
      {
        title: "Flowmeter Supplier in Haridwar",
        paragraphs: [
          "As a flowmeter supplier in Haridwar, we work with FMCG and personal care plants, pharma units, auto and two-wheeler plants and their vendors, BHEL ancillary units, food and paper mills, and the facility teams of hotels and ashrams. For the pharma cluster at Selaqui, see our Dehradun page.",
          "IOTAFLOW does not have a Haridwar office. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Haridwar's road link to Delhi makes dispatch and engineer visits straightforward.",
        ],
      },
      {
        title: "Effluent Metering in the Ganga Basin",
        paragraphs: [
          "Industries in Haridwar sit in the Ganga basin, where cleaning up the river is a national priority. Plants are expected to treat their effluent and to show how much they discharge, and many are also asked to reuse treated water. A full-bore electromagnetic meter on the ETP outlet, with totals logged through IOT Sense, gives a continuous record for the pollution board and for internal water-saving targets.",
          "FMCG and pharma plants in SIIDCUL also gain from metering inside the plant. Measuring water and steam per production line shows utility cost per batch, and metering compressed air in auto plants finds leaks that waste power. Our municipal water case study shows how logged flow data supports reporting.",
        ],
      },
      {
        title: "Calibration and Support in Haridwar",
        paragraphs: [
          "FMCG, pharma and auto plants face customer, GMP and ISO audits where calibration is checked. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers integrate meters with PLC or SCADA through 4-20 mA, pulse or Modbus outputs, and AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Haridwar's industrial estates and pilgrim facilities each have their own flow measurement needs. This table links them to the right meters.",
  industrialAreas: [
    { area: "SIIDCUL IIE Roshnabad", industries: "FMCG, personal care, pharma, auto, electrical", need: "Process water, steam, compressed air, ETP outlet", meters: [M.mf, M.vortex, M.trx] },
    { area: "BHEL Ranipur & ancillaries", industries: "Heavy electrical equipment, fabrication", need: "Cooling water, compressed air, process gases", meters: [M.mf, M.trx, M.schmidt] },
    { area: "Bahadrabad & Bhagwanpur", industries: "Food, paper, engineering", need: "Steam, process water, effluent", meters: [M.ivf, M.mf, M.av] },
    { area: "Ashrams, hotels & dharamshalas", industries: "Hospitality, pilgrim services", need: "Borewell and domestic water, kitchen steam", meters: [M.robust, M.mf, M.vortex] },
    { area: "City water & STPs", industries: "Water supply, sewage treatment", need: "STP inlet and outlet, drain discharge", meters: [M.mf, M.av] },
  ],

  compliance: {
    intro: "Effluent is under close watch in the Ganga basin. These are the key flow metering points for Haridwar plants.",
    items: [
      cgwaItem("Haridwar"),
      { title: "UEPPCB consent conditions", text: "The Uttarakhand Environment Protection and Pollution Control Board's consents generally require records of effluent discharged. Electromagnetic meters on ETP outlets, logged through IOT Sense, provide them." },
      { title: "Water reuse targets", text: "Plants asked to reuse treated water need to meter both fresh water and recycled water to prove the share reused." },
    ],
  },

  caseStudies: [3, 1, 5],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Haridwar's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC and SCADA systems used in Haridwar's plants.",
    ],
    highlight: "Share your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Haridwar plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Haridwar?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Haridwar and across Uttarakhand." },
    { q: "Do you have an office in Haridwar?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Haridwar sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which meter should a SIIDCUL plant use on its ETP outlet?", a: "A full-bore electromagnetic meter such as MF-PRO, with IOT Sense logging, gives a continuous record of effluent discharged." },
    { q: "Which meter measures steam in an FMCG plant?", a: "A VFM vortex meter with temperature and pressure compensation is the usual choice. On large headers, the IVF insertion vortex meter is more economical." },
    { q: "Can you measure compressed air in an auto plant?", a: "Yes. The TRX ultrasonic air flow meter measures compressed air per header for leak detection and energy audits." },
    { q: "Do you supply meters for ashrams and hotels?", a: "Yes. Robust™ ultrasonic meters suit domestic water distribution, and MF-PRO is CGWA compliant for borewells." },
    { q: "How long does delivery to Haridwar take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
