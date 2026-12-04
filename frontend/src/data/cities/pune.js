import { withIcons, withImages, productImg, cgwaItem, M } from "./_kit";

export const puneSeoData = {
  city: "Pune",
  state: "Maharashtra",
  metaTitle: "Flowmeter Manufacturer & Supplier in Pune | IOTAFLOW",
  metaDescription: "Flowmeter manufacturer & supplier in Pune for Chakan, Pimpri-Chinchwad & Ranjangaon plants: electromagnetic, vortex, air & BTU meters with NABL.",
  metaKeywords: "flowmeter manufacturer in pune, flowmeter supplier in pune, flow meter pune, electromagnetic flow meter pune, vortex steam flow meter pune, compressed air flow meter chakan, flow meter supplier pimpri chinchwad, MPCB ETP flow meter pune",

  slides: withImages([
    { heading: "Flowmeter Manufacturer & Supplier in Pune", text: "Electromagnetic, ultrasonic, vortex and gas flow meters for Pune's auto, engineering, chemical and IT industries, with NABL on-site calibration." },
    { heading: "Compressed Air & Steam Flow Meters for Chakan and Pimpri-Chinchwad Auto Plants", text: "Measure air leaks and steam consumption on paint shops, press lines and utilities to cut energy cost per vehicle." },
    { heading: "ETP, STP & Borewell Flow Meters for MPCB and CGWA Compliance in Pune", text: "CGWA-compliant MF-PRO meters with IOT Sense telemetry for Kurkumbh, Ranjangaon and Talegaon units." },
  ]),

  featuresData: withIcons([
    { title: "Since 1999", description: "IOTAFLOW has manufactured industrial flow meters in New Delhi since 1999, with German technical collaboration, and supplies them to plants across Pune district." },
    { title: "Sized for Your Line", description: "Each meter for a Pune plant is selected for its actual fluid, pipe size and flow range, from small coolant lines to large raw-water mains." },
    { title: "7-Day Delivery", description: "Our lean manufacturing unit is built for fast 7-day delivery of industrial flow meters, so Pune projects and shutdown jobs are not held up." },
    { title: "NABL Calibration", description: "NABL (ISO/IEC 17025) on-site calibration lets Pune plants keep audit records for meters without removing them from the line." },
    { title: "Engineering Support", description: "Our engineers help Pune customers with sizing, installation guidance, commissioning and annual maintenance contracts (AMC)." },
    { title: "ZED Gold & ISO", description: "IOTAFLOW is ZED Gold and ISO certified, and an approved vendor for PSUs such as NTPC." },
  ]),

  seoContent: [{
    image: productImg,
    sections: [
      {
        title: "Flowmeter Manufacturer in Pune",
        paragraphs: [
          "Pune is one of India's largest manufacturing regions. Car, two-wheeler and truck plants in Chakan and Pimpri-Chinchwad, engineering and forging units in Bhosari, chemical plants in Kurkumbh and the growing Ranjangaon and Talegaon MIDC estates all use water, steam, compressed air, gas and oil every hour of the day. Each of those utilities needs to be measured if a plant wants to control cost, prove compliance and keep its process stable.",
          "IOTAFLOW is a flowmeter manufacturer that has been designing and building industrial flow meters since 1999. Our meters are manufactured at our unit in New Delhi and then supplied, installed and calibrated for customers in Pune. Because we make the meters ourselves rather than trading them, we can choose the lining, electrode material, flange rating and output for each Pune application, and we can support the meter for its whole life.",
        ],
        listTitle: "Flow meters we manufacture for Pune industries",
        listItems: [
          "MF-PRO electromagnetic flow meters for raw water, process water, ETP and STP lines",
          "Robust™ inline and UF-1500 clamp-on ultrasonic flow meters for clean water",
          "VFM and IVF vortex flow meters for saturated and superheated steam",
          "TRX ultrasonic air flow meters and SCHMIDT thermal mass meters for compressed air",
          "EQZ turbine and GasPro RPD meters for natural gas and PNG",
          "Contoil® and oval gear meters for diesel, furnace oil and lube oil",
          "Ultrasonic BTU meters for chilled water in Hinjewadi and Kharadi IT campuses",
        ],
        closingParagraph: "Every meter is backed by NABL on-site calibration, installation guidance and AMC support, so a Pune plant gets one accountable partner from selection to recalibration.",
      },
      {
        title: "Flowmeter Supplier in Pune",
        paragraphs: [
          "As a flowmeter supplier in Pune, we work with plant engineers, utility managers, EPC contractors and consultants. A typical enquiry from Pune is a new paint shop or press line in Chakan that needs compressed air and chilled water metering, a Kurkumbh chemical unit that must show treated effluent volumes to the Maharashtra Pollution Control Board (MPCB), or a housing society or IT park that has to measure borewell and tanker water.",
          "We do not hold stock in a Pune warehouse, and we say so openly. Instead, meters are made to order in New Delhi and dispatched to your site, with our lean manufacturing process designed for 7-day delivery of industrial flow meters. Before dispatch we confirm the meter size against your actual flow rate, so the meter arrives ready to install.",
        ],
      },
      {
        title: "Flow Measurement for Pune's Auto and Engineering Belt",
        paragraphs: [
          "Automobile plants are heavy users of compressed air. Air leaks in a large plant are often a big share of compressor power, and they cannot be fixed until they are measured. A TRX air flow meter on each header shows consumption per shop and per shift, so leaks and idle-time waste become visible. Paint shops and pre-treatment lines also use hot water and steam, where a VFM vortex meter gives temperature- and pressure-compensated steam readings for energy accounting.",
          "Forging, heat-treatment and foundry units in Bhosari and Chakan use natural gas or PNG for furnaces. A turbine or rotary gas meter on each furnace lets the plant compare gas use per tonne of output and spot burners that are running inefficiently. Cooling towers and DM water plants in the same units are best measured with full-bore electromagnetic meters, which have no moving parts to wear out.",
        ],
      },
      {
        title: "Calibration, Installation and AMC Support in Pune",
        paragraphs: [
          "Pune plants run IATF 16949, ISO 14001 and ISO 50001 systems, and auditors expect measuring instruments to have valid calibration records. IOTAFLOW provides NABL (ISO/IEC 17025) on-site calibration, so a meter can be verified in place, without a long shutdown or sending it away.",
          "For new projects, our engineers advise on straight-pipe runs, earthing for electromagnetic meters, and the right output for your PLC or SCADA, whether 4-20 mA, pulse or Modbus. An annual maintenance contract then keeps meters checked and recalibrated on schedule.",
        ],
      },
    ],
  }],

  industrialAreasIntro: "Pune's industry is spread across several MIDC estates, each with its own mix of processes. This table shows the main industrial areas in and around Pune, the flow measurement they usually need, and the IOTAFLOW meter that fits.",
  industrialAreas: [
    { area: "Chakan MIDC", industries: "Car, truck and two-wheeler plants, auto components", need: "Compressed air per shop, paint-shop hot water and steam, cooling water", meters: [M.trx, M.vortex, M.mf] },
    { area: "Pimpri-Chinchwad & Bhosari", industries: "Engineering, forging, auto parts, machine tools", need: "Furnace gas, coolant and process water, compressed air", meters: [M.eqz, M.mf, M.trx] },
    { area: "Ranjangaon MIDC", industries: "Automotive, consumer goods, food and beverages", need: "Process water, CIP water, ETP outlet flow", meters: [M.mf, M.robust] },
    { area: "Talegaon & Chakan Phase IV", industries: "Auto, electronics, logistics parks", need: "Borewell abstraction under CGWA NOC, STP flow", meters: [M.mf, M.clamp] },
    { area: "Kurkumbh MIDC", industries: "Chemicals, pharmaceuticals, bulk drugs", need: "Solvent and effluent flow, steam, flameproof areas", meters: [M.mfter, M.mf, M.vortex] },
    { area: "Hinjewadi & Kharadi IT parks", industries: "IT campuses, data centres, commercial towers", need: "Chilled water energy (BTU), domestic water, fire pump testing", meters: [M.btu, M.robust, M.fire] },
  ],

  compliance: {
    intro: "Most Pune plants answer to more than one regulator. These are the flow metering rules a Pune unit usually has to meet.",
    items: [
      cgwaItem("Pune"),
      { title: "MPCB consent to operate", text: "The Maharashtra Pollution Control Board's consent orders commonly set limits on water use and effluent discharge, so plants need reliable flow records at the ETP inlet and outlet. A full-bore MF-PRO electromagnetic meter suits effluent, and its data can be logged through IOT Sense." },
      { title: "Energy audits and ISO 50001", text: "Pune's large manufacturers report energy per unit of output. Metering compressed air, steam and gas per shop is the base of any energy audit, and TRX, VFM and EQZ meters give those readings." },
      { title: "Fire safety tests in IT and commercial buildings", text: "Fire pumps in IT parks and towers are tested to NFPA 20/25. The UL complied IOTAFLOW Fire Pump Test Meter (DN100–DN250) measures pump flow during those tests." },
    ],
  },

  caseStudies: [6, 1, 5],

  instrumentation: {
    paragraphs: [
      "Beyond flow meters, IOTAFLOW supports Pune's industrial instrumentation needs with data loggers, IOT Sense telemetry and energy metering. Plants that are moving to Industry 4.0 can bring flow, totaliser and alarm data from every meter onto one dashboard.",
      "Our meters offer standard outputs, so they connect to the PLCs, DCS and SCADA systems already used in Pune's auto and process plants. That keeps integration simple for your maintenance and automation teams.",
    ],
    highlight: "Tell us your fluid, pipe size and flow range through the enquiry form, and our engineers will suggest the right flow meter for your Pune plant.",
  },

  faqs: [
    { q: "Is IOTAFLOW a flowmeter manufacturer in Pune?", a: "IOTAFLOW manufactures its flow meters at its own unit in New Delhi and supplies, installs and calibrates them for customers in Pune and across Maharashtra. You deal directly with the manufacturer, not a trader." },
    { q: "Do you have an office or warehouse in Pune?", a: "Our head office and manufacturing unit are in New Delhi. Meters for Pune are made to order and dispatched to your site, and our service engineers visit for installation guidance, commissioning and NABL on-site calibration." },
    { q: "How fast can I get a flow meter delivered in Pune?", a: "IOTAFLOW runs a lean manufacturing unit designed for fast 7-day delivery of industrial flow meters. Share your requirement through the enquiry form and we will confirm the timeline for your exact model and size." },
    { q: "Which flow meter is best for compressed air in a Chakan auto plant?", a: "For compressed air leak detection and energy audits we suggest the TRX ultrasonic air flow meter, or a SCHMIDT thermal mass flow meter where you want mass flow directly. Both are suited to measuring consumption per shop or per header." },
    { q: "Which meter should a Pune plant use for steam?", a: "A VFM inline vortex flow meter with temperature and pressure compensation is the usual choice for saturated or superheated steam. On large steam mains, the IVF insertion vortex meter is more economical." },
    { q: "What flow meter does MPCB accept for ETP discharge?", a: "MPCB consent orders generally ask for a reliable flow meter at the effluent outlet. A full-bore electromagnetic meter such as MF-PRO is widely used for treated effluent. Always check the exact wording of your own consent order." },
    { q: "Do Pune units need a flow meter on borewells?", a: "Units that draw groundwater under a CGWA No Objection Certificate must fit a digital flow meter on each borewell, and many NOCs also ask for telemetry. MF-PRO is CGWA compliant and works with IOT Sense for data transfer." },
    { q: "Can you calibrate my existing flow meters in Pune?", a: "Yes. IOTAFLOW offers NABL (ISO/IEC 17025) on-site flow meter calibration, so meters can be verified in place for IATF, ISO and audit records." },
    { q: "Can I measure flow without cutting the pipe?", a: "Yes. The UF-1500 clamp-on ultrasonic flow meter mounts outside the pipe, so it can be installed on a running line in a Pune plant without cutting or shutdown." },
  ],
};
