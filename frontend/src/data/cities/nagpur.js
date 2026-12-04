import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const nagpurSeoData = {
  city: "Nagpur",
  state: "Maharashtra",
  metaTitle: "Flowmeter Manufacturer & Supplier in Nagpur | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Nagpur for Butibori, Hingna, MIHAN & power plants: electromagnetic, vortex & open-channel meters with NABL.",
  metaKeywords: "flowmeter manufacturer in nagpur, flowmeter supplier in nagpur, flow meter nagpur, electromagnetic flow meter nagpur, butibori flow meter, power plant flow meter nagpur, ultrasonic flow meter vidarbha, MIHAN BTU meter",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Nagpur", text: "Industrial flow meters for Nagpur's power plants, Butibori and Hingna MIDC units, MIHAN SEZ and municipal water projects." },
    { heading: "Cooling Water & Raw Water Flow Meters for Vidarbha Power Plants", text: "Insertion ultrasonic and electromagnetic meters for large-diameter raw water, cooling water and ash slurry lines." },
    { heading: "CGWA & MPCB Compliant Flow Metering for Butibori and Hingna Industries", text: "MF-PRO meters with IOT Sense telemetry for borewells, ETP and STP outlets across Nagpur district." },
  ]),

  featuresData: withIcons([
    { title: "25+ Years in Flow", description: "IOTAFLOW has built industrial flow meters in New Delhi since 1999 and supplies them to central India's industrial hub, Nagpur." },
    { title: "Large-Pipe Experience", description: "From DN25 process lines to the large raw-water mains of thermal power stations, we size each Nagpur meter to its real duty." },
    { title: "Fast Dispatch", description: "Lean manufacturing built for 7-day delivery of industrial flow meters keeps Nagpur projects and annual overhauls on schedule." },
    { title: "PSU Approved", description: "IOTAFLOW is an approved vendor for PSUs including NTPC, which matters for Nagpur's power-sector buyers." },
    { title: "On-Site NABL", description: "NABL (ISO/IEC 17025) on-site calibration verifies installed meters in Nagpur without removing them from service." },
    { title: "ZED Gold & ISO", description: "Our ZED Gold and ISO certifications reflect a quality system that tenders in Vidarbha increasingly ask for." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Nagpur",
        paragraphs: [
          "Nagpur sits at the centre of India and at the heart of Vidarbha's industry. Thermal power stations at Koradi, Khaperkheda and Mouda, the Butibori and Hingna MIDC estates, the MIHAN multi-modal hub and SEZ, and a fast-growing city water and metro network all move very large volumes of water. Many plants here also handle steam, ash slurry, fuel oil and coal-washery water, which are hard on ordinary meters.",
          "IOTAFLOW is a flowmeter manufacturer that has designed and built industrial flow meters since 1999. Our meters are made at our New Delhi manufacturing unit and supplied, installed and calibrated for Nagpur customers. Because we are the manufacturer, we can match lining, electrodes and sensor type to Nagpur's demanding applications, such as abrasive ash water or wide temperature swings in summer.",
        ],
        listTitle: "What we supply to Nagpur plants",
        listItems: [
          "UF-1500 insertion and clamp-on ultrasonic meters for large raw-water and cooling-water pipes",
          "MF-PRO electromagnetic meters for process water, slurry, ETP and STP lines",
          "AV5500 area-velocity meters for open channels, drains and ash-water channels",
          "VFM and IVF vortex meters for steam in captive power and process plants",
          "Contoil® oil meters for LDO, HSD and furnace oil",
          "Ultrasonic BTU meters for MIHAN's commercial and IT buildings",
        ],
        closingParagraph: "All meters come with installation guidance, commissioning support, NABL on-site calibration and AMC options.",
      },
      {
        title: "Flowmeter Supplier in Nagpur",
        paragraphs: [
          "As a flowmeter supplier in Nagpur, we serve power utilities, steel and ferro-alloy units, food and beverage plants in Butibori, pharmaceutical and engineering units in Hingna, and contractors working on urban water supply. Buyers often need meters that meet PSU specifications, which is why our status as an approved vendor for PSUs such as NTPC is useful in Nagpur.",
          "IOTAFLOW does not run a Nagpur branch office, and we keep that clear. Your meter is manufactured to order in New Delhi and dispatched to site, with our lean process built for 7-day delivery. Nagpur's road and rail links to the rest of India make dispatch straightforward, and our engineers travel for commissioning and calibration.",
        ],
      },
      {
        title: "Flow Measurement for Power and Heavy Industry in Vidarbha",
        paragraphs: [
          "Thermal power stations draw raw water from reservoirs and rivers through pipes that can be well over a metre in diameter. Cutting such pipes to fit an inline meter is costly, so an insertion or clamp-on ultrasonic meter is usually the practical choice. Our 4-track ultrasonic case study for municipal water shows how multi-path meters keep accuracy on very large mains.",
          "Cooling-tower make-up, DM plant output and boiler feed water are best measured with full-bore electromagnetic meters. Ash-handling water and coal-yard run-off often flow in open channels, where the AV5500 area-velocity meter measures both velocity and level without building a flume. Steel and ferro-alloy units also need furnace cooling-water monitoring, which is the subject of our steel plant cooling case study.",
        ],
      },
      {
        title: "Calibration and Service for Nagpur Customers",
        paragraphs: [
          "Power plants and large process units must keep instruments calibrated for efficiency testing and statutory audits. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration, so meters on critical lines can be verified in place.",
          "Our engineers also help Nagpur customers with retrofits: replacing old mechanical meters, adding telemetry through IOT Sense, and connecting meters to plant DCS or SCADA using 4-20 mA, pulse or Modbus outputs. AMC plans keep meters checked through the year.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Nagpur's industry ranges from giant power stations to small engineering units. Here are the main industrial areas around Nagpur and the flow meters they usually need.",
  industrialAreas: [
    { area: "Butibori MIDC", industries: "Textiles, steel, power, food processing, chemicals", need: "Raw water intake, ETP outlet, steam, process water", meters: [M.mf, M.vortex, M.insertion] },
    { area: "Hingna MIDC", industries: "Engineering, auto components, pharmaceuticals, food", need: "Process water, compressed air, borewell metering", meters: [M.mf, M.trx, M.robust] },
    { area: "MIHAN & SEZ", industries: "Aviation MRO, IT, logistics, commercial buildings", need: "Chilled water energy (BTU), domestic water, fire pump tests", meters: [M.btu, M.robust, M.fire] },
    { area: "Koradi, Khaperkheda & Mouda power belt", industries: "Thermal power generation", need: "Large-pipe raw and cooling water, ash water channels, fuel oil", meters: [M.insertion, M.av, M.contoil] },
    { area: "Kalmeshwar & Umred Road", industries: "Steel, ferro-alloys, minerals, cement", need: "Furnace cooling water, slurry, open-channel discharge", meters: [M.mf, M.av, M.clamp] },
    { area: "Nagpur city water & STPs", industries: "Municipal water supply and sewage treatment", need: "Bulk water metering on trunk mains, STP inlet and outlet", meters: [M.insertion, M.mf, M.av] },
  ],

  compliance: {
    intro: "Industrial units in Nagpur district typically have to show water and effluent volumes to more than one authority. Here is what to plan for.",
    items: [
      cgwaItem("Nagpur"),
      { title: "MPCB consent conditions", text: "The Maharashtra Pollution Control Board's consent orders usually cap water use and effluent discharge. Flow meters at the ETP inlet and treated-water outlet give the records MPCB inspectors ask for." },
      { title: "Power plant water audits", text: "Thermal power stations are expected to cut specific water consumption, so make-up water, cooling water and ash water all need to be metered. Insertion ultrasonic and AV5500 meters handle the large pipes and channels involved." },
      { title: "Open channel discharge", text: "Where treated water or storm water leaves a site through a drain, an AV5500 area-velocity meter can record the discharge continuously without building a flume or weir." },
    ],
  },

  caseStudies: [1, 3, 4],

  instrumentation: {
    paragraphs: [
      "IOTAFLOW supports Nagpur's industrial instrumentation needs beyond flow meters, with telemetry, data logging and energy metering. Plants can bring every flow reading onto a single IOT Sense dashboard for daily reports.",
      "Standard outputs let our meters connect to the DCS and SCADA systems already used in Nagpur's power and process industries, so integration stays simple.",
    ],
    highlight: "Planning a flow metering project in Nagpur? Send your pipe size, fluid and flow range through the enquiry form and we will recommend the right meter.",
  },

  faqs: [
    { q: "Are you a flowmeter manufacturer serving Nagpur?", a: "Yes. IOTAFLOW manufactures industrial flow meters at its New Delhi unit and supplies, installs and calibrates them for customers in Nagpur and across Vidarbha." },
    { q: "Do you have an office in Nagpur?", a: "Our head office and factory are in New Delhi. Meters for Nagpur are made to order and dispatched to your site, and our engineers visit for commissioning and NABL on-site calibration." },
    { q: "Which flow meter suits a large raw-water pipe at a power plant?", a: "For very large pipes, an insertion ultrasonic meter such as the UF-1500 Insertion is usually the most economical, because the pipe does not need to be cut. Multi-path (4-track) ultrasonic meters improve accuracy on large mains." },
    { q: "Can you measure flow in an open ash-water channel?", a: "Yes. The AV5500 area-velocity flow meter measures velocity and water level together, so it records flow in open channels and part-filled pipes without a flume." },
    { q: "Is IOTAFLOW an approved vendor for power PSUs?", a: "IOTAFLOW is an approved vendor for PSUs including NTPC. Please share your tender specification so we can confirm the exact model that meets it." },
    { q: "What flow meter should a Butibori unit use for its ETP outlet?", a: "A full-bore electromagnetic meter such as MF-PRO is widely used for treated effluent. It has no moving parts and does not obstruct the flow. Check your MPCB consent order for any specific requirements." },
    { q: "How quickly can a meter reach Nagpur?", a: "Our lean manufacturing unit is designed for fast 7-day delivery of industrial flow meters. We confirm the timeline for your model when we send the quotation." },
    { q: "Do you calibrate flow meters on site in Nagpur?", a: "Yes. We provide NABL (ISO/IEC 17025) on-site calibration, so installed meters can be verified without removing them from the line." },
  ],
};
