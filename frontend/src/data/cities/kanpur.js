import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const kanpurSeoData = {
  city: "Kanpur",
  state: "Uttar Pradesh",
  metaTitle: "Flowmeter Manufacturer & Supplier in Kanpur | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Kanpur for Jajmau tanneries, Panki, Dada Nagar & Rania: effluent, water, steam & oil meters with NABL.",
  metaKeywords: "flowmeter manufacturer in kanpur, flowmeter supplier in kanpur, flow meter kanpur, tannery effluent flow meter jajmau, electromagnetic flow meter kanpur, panki flow meter, ganga effluent flow meter, UPPCB flow meter kanpur",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Kanpur", text: "Flow meters for Kanpur's tanneries, textile, fertiliser, power, food and engineering industries." },
    { heading: "Tannery Effluent Flow Meters for Jajmau and Unnao Leather Clusters", text: "Electromagnetic meters for chrome-bearing and high-solids effluent, with IOT Sense data logging." },
    { heading: "Water, Steam & Oil Metering for Panki, Dada Nagar and Rania Plants", text: "MF-PRO, vortex and Contoil® meters to control utility costs in Kanpur's heavy industry." },
  ]),

  featuresData: withIcons([
    { title: "25+ Years", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999 and supplies Kanpur's industrial belt." },
    { title: "Effluent Experts", description: "Meters chosen for Kanpur's toughest liquids, from tannery effluent to fertiliser plant process water." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is built for fast 7-day delivery of industrial flow meters." },
    { title: "PSU Approved", description: "An approved vendor for PSUs including NTPC, relevant to Kanpur's power and fertiliser sector." },
    { title: "NABL On-Site", description: "NABL (ISO/IEC 17025) on-site calibration for installed meters in Kanpur." },
    { title: "ZED Gold & ISO", description: "ZED Gold and ISO certified, with German technical collaboration." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Kanpur",
        paragraphs: [
          "Kanpur has been one of North India's great industrial cities since colonial times. Its tanneries in Jajmau and the nearby Unnao cluster make leather goods for the world, its textile mills gave the city its old nickname, and today Panki hosts power and fertiliser plants, Dada Nagar and Fazalganj host engineering and small manufacturing, and Rania and the Kanpur Dehat belt have grown into a large industrial corridor. Food processing, soaps, chemicals and defence production add further variety.",
          "IOTAFLOW is a flowmeter manufacturer with more than 25 years of experience. Our meters are manufactured at our New Delhi unit and supplied, installed and calibrated for Kanpur customers. Because we design and build the meters ourselves, we can match lining and electrode materials to Kanpur's hard-wearing applications, especially tannery and chemical effluent.",
        ],
        listTitle: "What we supply in Kanpur",
        listItems: [
          "MF-PRO electromagnetic meters for tannery effluent, CETP inlets and treated water",
          "AV5500 area-velocity meters for drains and open effluent channels",
          "VFM and IVF vortex meters for steam in textile, food and fertiliser plants",
          "Contoil® and oval gear meters for furnace oil and diesel",
          "UF-1500 insertion and clamp-on meters for large water mains",
          "TRX air flow meters for compressed air in engineering units",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration and AMC support.",
      },
      {
        title: "Flowmeter Supplier in Kanpur",
        paragraphs: [
          "As a flowmeter supplier in Kanpur, we work with tannery owners and CETP operators, textile and hosiery processors, fertiliser and power plant engineers in Panki, food and soap manufacturers, and contractors on the city's sewerage and water projects. Public-sector buyers here often look for PSU-approved suppliers, and IOTAFLOW is an approved vendor for PSUs including NTPC.",
          "IOTAFLOW has no warehouse in Kanpur, and we say so plainly. Meters are made to order in New Delhi and dispatched to your site, with a lean process designed for 7-day delivery. Our engineers visit for commissioning and calibration.",
        ],
      },
      {
        title: "Measuring Tannery Effluent in Jajmau",
        paragraphs: [
          "Jajmau's tanneries discharge effluent rich in chromium, salts and suspended solids to a common treatment plant before it can reach the Ganga. Regulators watch this cluster closely, and each unit's discharge volume matters for both compliance and CETP charges. A mechanical meter quickly clogs on such effluent, which is why a full-bore electromagnetic meter with a suitable liner is the standard choice.",
          "Where effluent runs in open channels, the AV5500 area-velocity meter measures both velocity and level without a flume. Logging all readings through IOT Sense gives a continuous record that can be shared with the CETP or pollution board.",
        ],
      },
      {
        title: "Calibration and Support in Kanpur",
        paragraphs: [
          "Power, fertiliser and food plants in Kanpur need calibrated instruments for efficiency tests and audits. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration so meters can be verified in place.",
          "Our engineers also advise on installation in harsh conditions, telemetry through IOT Sense, and integration through 4-20 mA, pulse or Modbus outputs. AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Kanpur's industry is spread across several distinct clusters. This table links each area to the flow measurement it typically needs.",
  industrialAreas: [
    { area: "Jajmau & Unnao leather cluster", industries: "Tanneries, leather finishing", need: "Tannery effluent, CETP inlet, open drains", meters: [M.mf, M.av] },
    { area: "Panki", industries: "Thermal power, fertilisers, industrial estate units", need: "Large-pipe raw and cooling water, steam, process water", meters: [M.insertion, M.vortex, M.mf] },
    { area: "Dada Nagar & Fazalganj", industries: "Engineering, small manufacturing, soaps, chemicals", need: "Utility water, furnace oil, compressed air", meters: [M.mf, M.contoil, M.trx] },
    { area: "Rania & Kanpur Dehat", industries: "Steel re-rolling, chemicals, food, textiles", need: "Cooling water, furnace oil, ETP outlet", meters: [M.mf, M.contoil, M.clamp] },
    { area: "City sewerage & water works", industries: "Sewage treatment, water supply", need: "STP inlet and outlet, trunk mains", meters: [M.mf, M.insertion, M.av] },
  ],

  compliance: {
    intro: "Kanpur sits on the Ganga, so effluent here is watched more closely than almost anywhere in India. These are the key metering points.",
    items: [
      cgwaItem("Kanpur"),
      { title: "UPPCB consent conditions", text: "The Uttar Pradesh Pollution Control Board's consents set limits on effluent volume and quality. A flow meter on each unit's discharge line provides the volume record." },
      { title: "Ganga basin online monitoring", text: "Grossly polluting industries in the Ganga basin, including tanneries, are required to install online monitoring of their effluent. Continuous flow data logged through IOT Sense supports this." },
      { title: "CETP volume accounting", text: "Tanneries sending effluent to a common treatment plant are often charged by volume. A reliable meter on the outlet protects the unit from disputes." },
    ],
  },

  caseStudies: [1, 3, 4],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Kanpur's industrial instrumentation needs with telemetry, data logging and energy metering, as well as flow meters.",
      "Standard outputs let our meters connect to the PLC, DCS or SCADA systems already used in Kanpur's plants.",
    ],
    highlight: "Share your effluent or utility details through the enquiry form, and our engineers will recommend the right flow meter for your Kanpur unit.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer for Kanpur?", a: "IOTAFLOW manufactures industrial flow meters in New Delhi and supplies, installs and calibrates them for customers in Kanpur, Unnao and Kanpur Dehat." },
    { q: "Do you have an office in Kanpur?", a: "Our head office and factory are in New Delhi. Meters are dispatched to Kanpur sites and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter is best for tannery effluent?", a: "A full-bore electromagnetic meter such as MF-PRO, with a liner suited to the effluent, is the usual choice. It has no moving parts to clog." },
    { q: "Can effluent in an open drain be measured?", a: "Yes. The AV5500 area-velocity meter records flow in open channels and part-filled pipes without building a flume." },
    { q: "Do Ganga basin industries need online flow monitoring?", a: "Grossly polluting industries in the Ganga basin are required to install online monitoring of effluent. Our meters log data through IOT Sense for this purpose. Check your own consent conditions for details." },
    { q: "Which meter should be used for furnace oil?", a: "A positive displacement meter such as Contoil® or an oval gear meter is recommended for furnace oil and diesel." },
    { q: "How long does delivery to Kanpur take?", a: "IOTAFLOW's lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline in your quotation." },
    { q: "Can you calibrate meters on site in Kanpur?", a: "Yes, IOTAFLOW offers NABL (ISO/IEC 17025) on-site calibration for flow meters." },
  ],
};
