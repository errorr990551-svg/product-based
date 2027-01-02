import { withIcons, withImages, productImg, M } from "./_kit";

export const delhiSeoData = {
  city: "Delhi",
  state: "Delhi",
  metaTitle: "Flow Meter Manufacturer in Delhi NCR, Mayapuri | IOTAFLOW",
  metaDescription: "Flow meters made at our Mayapuri unit in New Delhi for water, PNG, steam, air and oil. Supply, installation and on-site calibration across Delhi NCR.",
  metaKeywords: "flow meter manufacturer in delhi, flow meter manufacturer in delhi ncr, flow meter supplier in delhi, water flow meter delhi, PNG gas flow meter delhi, flow meter mayapuri, flow meter calibration delhi",

  slides: withImages([
    { heading: "Flow Meter Manufacturer in Delhi NCR", text: "Flow meters for water, gas, steam, air and oil, made at our unit in Mayapuri, New Delhi." },
    { heading: "PNG Gas Meters for Factories in Delhi", text: "Measure the gas use of each boiler, furnace and oven with RPD and turbine gas meters." },
    { heading: "Water and Waste Water Flow Meters for Delhi", text: "Electromagnetic and ultrasonic meters for plants, buildings and large supply lines." },
  ]),

  featuresData: withIcons([
    { title: "Made in Mayapuri", description: "Our office and manufacturing unit are at C-2/13, Mayapuri Industrial Area Phase-II, New Delhi 110064." },
    { title: "Since 1999", description: "More than 25 years of experience with industrial flow measurement, under the leadership of Mr. Pankaj Malik." },
    { title: "Short Delivery Routes", description: "Standard models usually reach sites in Delhi NCR within 3 to 7 working days." },
    { title: "Approved in Delhi", description: "Approvals from Delhi Jal Board, Delhi Metro and Delhi Milk Scheme are shown on our Approvals page." },
    { title: "Engineers Close By", description: "Site surveys, commissioning and calibration by our own team, without long travel." },
    { title: "Service Contracts", description: "Yearly maintenance contracts with checks of the meter, wiring and data transfer." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flow Meters Made in Delhi",
        paragraphs: [
          "IOTAFLOW Systems is a flow meter manufacturer in Delhi. We design, build and test industrial flow meters in the Mayapuri Industrial Area in West Delhi and supply them to factories, utilities, hospitals, hotels and housing projects across the NCR.",
          "You deal directly with the manufacturer. Our engineers check the liquid or gas, pipe size, flow range, pressure and temperature before they recommend a meter. If the pipe position is difficult, they can look at it on site.",
        ],
        listTitle: "What customers in Delhi NCR measure",
        listItems: [
          "Process water, borewell water and effluent with electromagnetic meters",
          "PNG for boilers, ovens and furnaces with RPD or turbine gas meters",
          "Chilled water energy in offices, malls and hospitals with BTU meters",
          "Compressed air with ultrasonic or thermal mass meters",
          "Steam with vortex flow meters",
          "Diesel for generators and oil in process lines with Contoil and oval gear meters",
          "Large water lines with clamp-on or insertion ultrasonic meters",
        ],
        closingParagraph: "We also supply models from partner brands, for example Micronics portable meters and Apator water meters.",
      },
      {
        title: "Gas Meters for PNG in Delhi's Industrial Areas",
        paragraphs: [
          "Factories in Delhi have moved from coal and oil to piped natural gas. The main gas meter shows only the total on your bill. A separate meter on each boiler, furnace or oven shows where the gas is used and which machine needs attention.",
          "GasPro RPD gas meters cover DN25 to DN200 and suit small flows and burners that start and stop. EQZ turbine gas meters cover DN40 to DN100 and suit steady flow. Both can send pulses to a PLC or data logger.",
        ],
      },
      {
        title: "Water Meters for Plants, Buildings and Public Supply",
        paragraphs: [
          "Delhi Jal Board approved our flow meters for water supply and sewage networks in December 2019. A municipal water authority in Delhi uses our 4-track insertion ultrasonic meter with level measurement, because its pipes do not always run full.",
          "For factories and buildings, MF-PRO electromagnetic meters measure process water, effluent and recycled water. Robust ultrasonic meters have no moving parts and run on a battery, so they fit risers, pump rooms and garden lines without a power supply.",
        ],
      },
      {
        title: "Calibration and Service Across Delhi NCR",
        paragraphs: [
          "Our engineers calibrate liquid, air and gas flow meters on site. Meters can also come to our test benches in New Delhi. The type of certificate and its traceability are agreed for each order, so tell us what your auditor or authority asks for.",
          "We cover Delhi, Noida, Greater Noida, Ghaziabad, Faridabad and Gurugram, for our own meters and for installation, commissioning and maintenance contracts.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Every industrial area in Delhi has its own mix of trades. This table shows typical measuring points and the meters that suit them.",
  industrialAreas: [
    { area: "Mayapuri & Naraina", industries: "Metal works, auto parts, engineering, printing", need: "PNG per furnace, cooling water, compressed air", meters: [M.rpd, M.mf, M.trx] },
    { area: "Okhla Industrial Area", industries: "Garments, packaging, printing, food, electronics", need: "Washing water, steam, compressed air", meters: [M.mf, M.vortex, M.trx] },
    { area: "Wazirpur", industries: "Stainless steel rolling and finishing", need: "PNG for annealing, rinse water, effluent", meters: [M.eqz, M.rpd, M.mf] },
    { area: "Bawana & Narela", industries: "Plastics, footwear, engineering, food", need: "Piped water, effluent, PNG", meters: [M.mf, M.robust, M.rpd] },
    { area: "Patparganj & Jhilmil", industries: "Printing, cables, electronics, packaging", need: "Compressed air, cooling water", meters: [M.trx, M.schmidt, M.mf] },
    { area: "Offices, hotels, malls and hospitals", industries: "Commercial buildings", need: "Chilled water energy, domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
    { area: "Water and sewage plants", industries: "Public water supply and sewage treatment", need: "Large pipes, sludge lines, biogas", meters: [M.insertion, M.clamp, M.bio] },
  ],

  compliance: {
    intro: "Rules for water and fuel in Delhi differ from other states. Plan these measuring points early.",
    items: [
      { title: "Borewells need permission from Delhi Jal Board", text: "In most of Delhi, Delhi Jal Board is the authority for groundwater permission. NDMC and Delhi Cantonment have their own. The permission letter states whether a meter or online data is needed, so send us a copy with your enquiry." },
      { title: "Effluent reports to DPCC", text: "The consent from the Delhi Pollution Control Committee can ask for water and effluent records. An electromagnetic meter at the inlet and outlet of the treatment plant gives daily totals." },
      { title: "Approved fuels", text: "Industry in Delhi may burn only approved clean fuels, and PNG is the usual choice. Gas meters on each machine show the use per product and help to plan the daily gas quantity." },
      { title: "Calibration records", text: "Auditors often ask for the last calibration date. Note the due date of every meter and book the on-site visit early." },
    ],
  },

  caseStudies: [3, 2, 5],

  nearby: [
    { name: "Noida", link: "/noida" },
    { name: "Ghaziabad", link: "/ghaziabad" },
    { name: "Faridabad", link: "/faridabad" },
    { name: "Gurugram", link: "/gurugram" },
  ],

  instrumentation: {
    paragraphs: [
      "Besides flow meters, we supply data loggers, telemetry units, remote displays, strainers and flange kits from New Delhi. They are useful when a meter sits in a pit or on a roof and nobody wants to climb there for the reading.",
      "IOT Sense shows the readings of several sites on one screen. Meters from our range connect to your PLC, SCADA or building system by pulse, 4-20 mA or Modbus.",
    ],
    highlight: "Send the fluid, pipe size, flow range and site address through the enquiry form. Our engineers in Mayapuri reply with a suitable meter and a quotation.",
  },

  faqs: [
    { q: "Where is IOTAFLOW in Delhi?", a: "Our office and manufacturing unit are at C-2/13, Mayapuri Industrial Area Phase-II, New Delhi 110064. Please send an enquiry before you visit, so that the right engineer has time for you." },
    { q: "Is IOTAFLOW a manufacturer or a dealer?", a: "IOTAFLOW is a manufacturer. We make electromagnetic, ultrasonic, vortex and other industrial flow meters in New Delhi. Some models, such as Micronics portable meters and Apator water meters, come from partner brands." },
    { q: "How long does delivery take in Delhi NCR?", a: "Standard models are usually delivered within 3 to 7 working days. Special sizes or materials can take longer. The date is stated in your quotation." },
    { q: "Do you calibrate flow meters on site in Delhi NCR?", a: "Yes. We calibrate liquid, air and gas flow meters on site in Delhi, Noida, Ghaziabad, Faridabad and Gurugram. Certificate type and traceability are agreed for each order." },
    { q: "Which flow meter is suitable for PNG?", a: "For small or changing flow, use a GasPro RPD gas meter, DN25 to DN200. For steady flow, use an EQZ turbine gas meter, DN40 to DN100. Send the gas pressure and the burner load for the right size." },
    { q: "Do I need a flow meter for a borewell in Delhi?", a: "Check your permission letter. In most of Delhi the permission comes from Delhi Jal Board, and the letter lists the conditions. If a meter is required, we can suggest a model that fits them." },
    { q: "Which authorities in Delhi have approved IOTAFLOW?", a: "Our Approvals page shows letters from Delhi Jal Board, Delhi Metro and Delhi Milk Scheme, and from other bodies such as UP Jal Nigam, NTPC and BHEL." },
    { q: "Which flow meter suits steam or hot liquids?", a: "For steam, a vortex flow meter is the usual choice. For hot water, ultrasonic or electromagnetic meters are possible. Send the temperature and pressure, because both limit the choice." },
  ],
};
