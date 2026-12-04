import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const ghaziabadSeoData = {
  city: "Ghaziabad",
  state: "Uttar Pradesh",
  metaTitle: "Flowmeter Manufacturer & Supplier in Ghaziabad | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Ghaziabad for Sahibabad, Loni, Meerut Road & Bulandshahr Road units: electromagnetic, oil, gas & air meters with NABL.",
  metaKeywords: "flowmeter manufacturer in ghaziabad, flowmeter supplier in ghaziabad, flow meter ghaziabad, sahibabad flow meter, electromagnetic flow meter ghaziabad, oil flow meter ghaziabad, gas flow meter ghaziabad, ETP flow meter ghaziabad",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Ghaziabad", text: "Flow meters for Ghaziabad's steel, engineering, chemical, food and packaging industries, close to our New Delhi manufacturing unit." },
    { heading: "Furnace Oil, Gas & Cooling Water Meters for Ghaziabad Steel and Forging Units", text: "Contoil®, gas and electromagnetic meters that show fuel and water use per tonne." },
    { heading: "ETP & Borewell Flow Meters for Sahibabad, Loni and Meerut Road Industry", text: "CGWA-compliant MF-PRO meters with IOT Sense telemetry for UPPCB and CGWA records." },
  ]),

  featuresData: withIcons([
    { title: "Close to Our Factory", description: "Ghaziabad borders Delhi, where IOTAFLOW has manufactured industrial flow meters since 1999." },
    { title: "Heavy-Industry Know-How", description: "Meters chosen for Ghaziabad's steel, forging and chemical plants, where fuel and water costs are high." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for installed meters in Ghaziabad." },
    { title: "Service & AMC", description: "Installation guidance, commissioning and AMC from our engineers, who can reach Ghaziabad sites quickly." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Ghaziabad",
        paragraphs: [
          "Ghaziabad is one of the oldest industrial towns of the National Capital Region. Sahibabad's Site IV and the industrial areas along Meerut Road, Bulandshahr Road and in Loni host steel re-rolling and forging units, engineering and electrical works, chemical and paint makers, food processors and packaging plants. Kavi Nagar and the surrounding areas add many small and medium units, and the city's fast-growing townships rely heavily on groundwater.",
          "IOTAFLOW is a flowmeter manufacturer that has built industrial flow meters in New Delhi since 1999. Ghaziabad sits right on Delhi's border, so it is one of the easiest places for us to supply, install and calibrate meters. We design and build our meters ourselves, which lets us pick the right type and materials for each Ghaziabad application.",
        ],
        listTitle: "What we supply in Ghaziabad",
        listItems: [
          "Contoil® and oval gear meters for furnace oil and diesel in re-rolling mills and forges",
          "EQZ and GasPro RPD meters for PNG and natural gas furnaces",
          "MF-PRO electromagnetic meters for cooling water, borewells and ETP outlets",
          "MF-TER flameproof meters for solvent and paint plants",
          "TRX air flow meters for compressed air",
          "Robust™ ultrasonic meters for township water distribution",
        ],
        closingParagraph: "NABL on-site calibration and AMC support are available for every meter.",
      },
      {
        title: "Flowmeter Supplier in Ghaziabad",
        paragraphs: [
          "As a flowmeter supplier in Ghaziabad, we work with steel and forging plants that want to control fuel cost per tonne, chemical and paint units handling solvents, food and packaging plants managing water and steam, and housing societies and builders who must meter borewells and STPs.",
          "IOTAFLOW's head office and factory are in New Delhi, not in Ghaziabad, but the distance is small. Meters are made to order and dispatched to your site, with a lean process designed for 7-day delivery, and our engineers can visit Ghaziabad sites quickly.",
        ],
      },
      {
        title: "Fuel and Water Metering for Steel and Forging Units",
        paragraphs: [
          "Re-rolling mills and forging shops are among the biggest fuel users in Ghaziabad. A furnace that burns too much oil or gas eats directly into margins, yet many units only know their total monthly fuel bill. Fitting a Contoil® meter on each oil line, or a gas meter on each furnace, shows fuel use per heat or per shift so burner problems can be fixed quickly.",
          "The same plants use large volumes of cooling water for furnaces and rolling stands. A full-bore electromagnetic meter on the cooling circuit, as in our steel plant cooling case study, helps prevent overheating and shows how much make-up water is lost.",
        ],
      },
      {
        title: "Calibration and Support in Ghaziabad",
        paragraphs: [
          "Engineering and chemical units in Ghaziabad face customer and ISO audits where calibration records are checked. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "We also integrate meters with PLC or SCADA through 4-20 mA, pulse or Modbus outputs, and add IOT Sense telemetry where regulators ask for it. AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Ghaziabad's industrial areas each have their own mix of industries. This table links them to the flow measurement they typically need.",
  industrialAreas: [
    { area: "Sahibabad Site IV", industries: "Engineering, electrical, food, packaging", need: "Process water, compressed air, ETP outlet", meters: [M.mf, M.trx] },
    { area: "Meerut Road industrial area", industries: "Steel re-rolling, forging, chemicals", need: "Furnace oil and gas, cooling water", meters: [M.contoil, M.eqz, M.mf] },
    { area: "Bulandshahr Road industrial area", industries: "Engineering, paints, plastics", need: "Solvents in flameproof areas, process water", meters: [M.mfter, M.mf] },
    { area: "Loni", industries: "Small manufacturing, metal works, food", need: "Borewell metering, furnace oil", meters: [M.mf, M.oval] },
    { area: "Townships (Indirapuram, Raj Nagar Extension)", industries: "Housing societies, malls, hospitals", need: "Borewell and municipal water, STP flow, fire pump tests", meters: [M.robust, M.mf, M.fire] },
  ],

  compliance: {
    intro: "Ghaziabad units and societies usually need flow records for these requirements.",
    items: [
      cgwaItem("Ghaziabad"),
      { title: "UPPCB consent conditions", text: "The Uttar Pradesh Pollution Control Board's consents set limits on effluent discharge. Electromagnetic meters on ETP and STP outlets, logged through IOT Sense, keep the records ready." },
      { title: "NCR air-quality fuel rules", text: "Industries in the NCR have been pushed towards approved cleaner fuels such as PNG. Gas meters on each furnace document consumption after the switch." },
    ],
  },

  caseStudies: [1, 6, 3],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Ghaziabad's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Our meters use standard outputs, so they connect to the PLC and SCADA systems used in Ghaziabad's plants.",
    ],
    highlight: "Tell us your fluid, pipe size and flow range through the enquiry form, and our engineers will recommend the right meter for your Ghaziabad plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer near Ghaziabad?", a: "Yes. IOTAFLOW manufactures flow meters in New Delhi, right next to Ghaziabad, and supplies, installs and calibrates them for Ghaziabad customers." },
    { q: "Do you have an office in Ghaziabad?", a: "Our head office and factory are in New Delhi. Our engineers visit Ghaziabad sites for commissioning and NABL on-site calibration." },
    { q: "Which meter should a re-rolling mill use for furnace oil?", a: "A Contoil® positive displacement meter is recommended. Its accuracy does not depend on the oil's temperature or viscosity." },
    { q: "How do I measure PNG used by a furnace?", a: "An EQZ turbine gas meter or a GasPro RPD rotary gas meter on each furnace line shows gas use per heat. GasPro RPD covers DN25–DN200 and is MID certified." },
    { q: "Do you supply flameproof meters for paint and solvent units?", a: "Yes. The MF-TER flameproof electromagnetic meter has an Ex d IIC T6 transmitter for hazardous areas." },
    { q: "Do housing societies in Ghaziabad need borewell meters?", a: "Users drawing groundwater under a CGWA NOC must fit a digital flow meter on each borewell. MF-PRO is CGWA compliant and supports IOT Sense telemetry." },
    { q: "How fast can you deliver to Ghaziabad?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters, and Ghaziabad is close to our factory." },
    { q: "Can you calibrate meters on site?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
