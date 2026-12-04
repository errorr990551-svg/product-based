import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const thaneSeoData = {
  city: "Thane",
  state: "Maharashtra",
  metaTitle: "Flowmeter Manufacturer & Supplier in Thane | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Thane for Wagle Estate, TTC MIDC, Dombivli & Bhiwandi: chemical electromagnetic, BTU & flameproof meters with NABL.",
  metaKeywords: "flowmeter manufacturer in thane, flowmeter supplier in thane, flow meter thane, electromagnetic flow meter thane, dombivli MIDC flow meter, TTC MIDC flow meter, bhiwandi flow meter, flameproof flow meter thane",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Thane", text: "Flow meters for Thane's chemical, pharma, dyeing, engineering and commercial users, from Wagle Estate to Ambernath and Bhiwandi." },
    { heading: "Flameproof & Chemical-Duty Flow Meters for Dombivli and TTC MIDC", text: "MF-TER flameproof electromagnetic meters and corrosion-resistant linings for solvents, acids and effluent." },
    { heading: "BTU and Water Meters for Thane's Commercial Towers and Townships", text: "Chilled water energy, domestic water and fire pump test meters for high-rise buildings." },
  ]),

  featuresData: withIcons([
    { title: "Flow Experts Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies customers across Thane district." },
    { title: "Chemical-Ready Designs", description: "Liners, electrodes and flameproof transmitters selected for the solvents and effluents of Thane's chemical belt." },
    { title: "7-Day Delivery", description: "Lean manufacturing built for fast 7-day delivery of industrial flow meters to Thane sites." },
    { title: "NABL Calibration", description: "On-site NABL (ISO/IEC 17025) calibration for chemical, pharma and commercial meters in Thane." },
    { title: "Engineering Help", description: "Sizing, hazardous-area selection, installation guidance and AMC from our engineers." },
    { title: "ZED Gold & ISO", description: "Certified quality backed by German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Thane",
        paragraphs: [
          "Thane district is one of Maharashtra's oldest industrial belts. Wagle Estate and the Thane–Belapur (TTC) MIDC corridor host engineering, chemical and pharmaceutical plants. Dombivli MIDC is known for speciality chemicals and dyes, Ambernath and Badlapur for chemical and pharma units, and Bhiwandi for powerloom textiles and India's largest cluster of logistics warehouses. Thane city itself has grown into a dense hub of commercial towers and townships.",
          "IOTAFLOW is a flowmeter manufacturer that has built industrial flow meters since 1999. Our meters are made at our New Delhi unit and supplied, installed and calibrated for Thane customers. As the manufacturer, we choose linings, electrodes and transmitter types to suit Thane's chemical and hazardous-area applications, rather than offering a one-size-fits-all product.",
        ],
        listTitle: "What we supply in Thane",
        listItems: [
          "MF-PRO electromagnetic meters with linings suited to acids, alkalis and effluent",
          "MF-TER flameproof electromagnetic meters (Ex d IIC T6) for solvent and hazardous areas",
          "VFM vortex meters for process steam in chemical and dyeing units",
          "Ultrasonic BTU meters and Robust™ water meters for commercial towers",
          "Fire Pump Test Meters for NFPA 20/25 testing in warehouses and high-rises",
          "TRX air flow meters for compressed air in engineering plants",
        ],
        closingParagraph: "All supplied meters can be backed by NABL on-site calibration and AMC.",
      },
      {
        title: "Flowmeter Supplier in Thane",
        paragraphs: [
          "As a flowmeter supplier in Thane, we work with chemical plant engineers in Dombivli and Ambernath, pharma utility teams in TTC MIDC, facility managers in Thane's office towers, and warehouse operators in Bhiwandi who need certified fire pump testing. For Mumbai-based head offices with Thane plants, our Mumbai page also covers city-wide supply.",
          "IOTAFLOW has no warehouse in Thane, and we keep that clear. Meters are made to order in New Delhi and dispatched to your Thane site, with a lean process designed for 7-day delivery. Our engineers visit for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Thane's Chemical and Dyeing Units",
        paragraphs: [
          "Speciality chemical and dye plants handle corrosive liquids and flammable solvents. An electromagnetic meter is a natural choice, because it has no moving parts, but the liner and electrode materials must suit the chemical, and the transmitter must be flameproof where solvent vapours may be present. The MF-TER, with its Ex d IIC T6 flameproof transmitter and ±0.2% accuracy, is designed for these zones.",
          "Chemical clusters in Thane district have been under close watch for effluent quality and accidents. Accurate measurement of raw materials, steam and treated effluent helps a unit control its process, meet consent conditions and show regulators that it knows what goes in and out of the plant.",
        ],
      },
      {
        title: "Calibration and Support in Thane",
        paragraphs: [
          "Pharma and chemical units need calibrated instruments for GMP, safety and pollution audits. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so installed meters can be verified in place.",
          "Our engineers advise on hazardous-area classification, earthing, straight-pipe runs and outputs (4-20 mA, pulse, Modbus) for your DCS or BMS, and AMC plans keep meters in service.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Thane district covers very different users, from chemical plants to warehouses and office towers. Here is how flow measurement needs vary across the main areas.",
  industrialAreas: [
    { area: "Wagle Estate & TTC MIDC", industries: "Engineering, pharmaceuticals, chemicals, IT", need: "Process and purified water, steam, compressed air", meters: [M.mf, M.vortex, M.trx] },
    { area: "Dombivli MIDC", industries: "Speciality chemicals, dyes, intermediates", need: "Corrosive liquids, solvents in flameproof zones, effluent", meters: [M.mfter, M.mf] },
    { area: "Ambernath & Badlapur", industries: "Chemicals, pharmaceuticals, engineering", need: "Process water, steam, ETP outlet", meters: [M.mf, M.vortex, M.av] },
    { area: "Bhiwandi", industries: "Powerloom textiles, logistics warehouses", need: "Dyeing water and steam, fire pump testing", meters: [M.mf, M.vortex, M.fire] },
    { area: "Thane city towers & townships", industries: "Offices, malls, hospitals, housing", need: "Chilled water energy, domestic water, STP flow", meters: [M.btu, M.robust, M.mf] },
  ],

  compliance: {
    intro: "Thane's chemical belt is one of the most closely regulated in Maharashtra. These are the flow metering points units typically need to cover.",
    items: [
      cgwaItem("Thane"),
      { title: "MPCB consent and CETP discharge", text: "Many Thane units send effluent to a common effluent treatment plant (CETP) or discharge treated water under a Maharashtra Pollution Control Board consent. Metering the discharge line gives the volume records MPCB and the CETP expect." },
      { title: "Hazardous-area instrumentation", text: "Areas with flammable solvent vapour need instruments certified for that zone. The MF-TER flameproof electromagnetic meter carries an Ex d IIC T6 transmitter." },
      { title: "Fire safety in warehouses and high-rises", text: "Fire pump performance tests to NFPA 20/25 need a reliable flow measurement. The UL complied IOTAFLOW Fire Pump Test Meter covers DN100–DN250." },
    ],
  },

  caseStudies: [5, 2, 6],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Thane's industrial instrumentation needs with telemetry, energy metering and data logging, as well as flow meters. IOT Sense collects readings from many meters onto one dashboard.",
      "Standard outputs make it easy to connect our meters to the DCS, PLC or building management systems already used in Thane.",
    ],
    highlight: "Send your fluid, pipe size and hazardous-area details through the enquiry form and we will recommend the right flow meter for your Thane plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Thane?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Thane, Dombivli, Ambernath, Bhiwandi and the rest of the district." },
    { q: "Do you have an office in Thane?", a: "Our head office and manufacturing unit are in New Delhi. Meters are dispatched to Thane sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter is suitable for solvents in a Dombivli chemical plant?", a: "For conductive liquids in flameproof zones, the MF-TER flameproof electromagnetic meter with an Ex d IIC T6 transmitter is designed for this duty. Share the liquid details so we can confirm liner and electrode materials." },
    { q: "Can you supply BTU meters for Thane office towers?", a: "Yes. IOTAFLOW's ultrasonic BTU meter measures chilled-water energy for HVAC billing and energy audits in commercial buildings." },
    { q: "Do Bhiwandi warehouses need fire pump test meters?", a: "Fire pumps are tested to standards such as NFPA 20/25. The IOTAFLOW Fire Pump Test Meter (UL complied, DN100–DN250) is made for those flow tests." },
    { q: "What meter should be used on a CETP discharge line?", a: "A full-bore electromagnetic meter such as MF-PRO is widely used for effluent, because it does not obstruct flow and has no moving parts." },
    { q: "Do you also serve Mumbai?", a: "Yes. See our Mumbai page for city-wide supply. Thane customers are supplied the same way, by dispatch from our New Delhi unit." },
    { q: "Can you calibrate meters on site in Thane?", a: "Yes, IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
