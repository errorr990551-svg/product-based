// Texts for the photos in Components/common/ProductGallery.jsx, in the same order as
// the `images` list of each product page.
//   title   - label shown when the mouse rests on the photo
//   caption - line under the main photo; keep it under 45 characters so it fits on a phone
//   alt     - what the photo shows, for screen readers and Google Images
const photo = (title, caption, alt) => ({ title, caption, alt });

const productPhotos = {
  product: [
    photo("Ultrimis ultrasonic water meter, red ring", "Ultrimis with threaded ends, red ring", "Ultrimis ultrasonic water meter with black body, threaded ends, LCD display and red ring"),
    photo("Ultrimis ultrasonic water meter, blue ring", "Ultrimis with threaded ends, blue ring", "Ultrimis ultrasonic water meter with black body, threaded ends, LCD display and blue ring"),
    photo("Ultrimis ultrasonic water meter, flanged", "Ultrimis with brass body and flanges", "Ultrimis ultrasonic water meter with flanged brass body and LCD display"),
    photo("Ultrimis ultrasonic water meter, long brass body", "Ultrimis with long brass body", "Ultrimis ultrasonic water meter with long threaded brass body and LCD display"),
  ],
  detail2: [
    photo("ROBUST ultrasonic flow meter with water splash", "ROBUST inline meter with the lid open", "ROBUST inline ultrasonic water flow meter with open lid, digital display and steel flanges in a water splash"),
    photo("ROBUST ultrasonic flow meter, angled view", "Angled view: flanges and sensor cable", "ROBUST inline ultrasonic flow meter seen from an angle, showing the flange holes and open display lid"),
    photo("ROBUST ultrasonic flow meter, back view", "Back view with the lid closed", "Back of the ROBUST ultrasonic flow meter with blue lid closed and sensor cable on the steel body"),
    photo("ROBUST ultrasonic flow meter, front view", "Front view: DN80 model with display", "Front of a DN80 ROBUST ultrasonic flow meter with digital display and steel flanges"),
  ],
  detail3: [
    photo("UF-1500 flow converter", "UF-1500 converter with display and keypad", "Blue UF-1500 ultrasonic flow converter with display, keypad and cable glands"),
    photo("UF-1500 converter with insertion sensors", "Converter with a pair of insertion sensors", "UF-1500 ultrasonic flow converter with two insertion sensors and their cable"),
    photo("UF-1500 converter, insertion sensors and pipe", "Converter, sensors and pipe section", "UF-1500 insertion ultrasonic flow meter with converter, two sensors and a large blue pipe section"),
  ],
  detail4: [
    photo("UF-1500 clamp-on flow converter", "UF-1500 converter with display and keypad", "UF-1500 converter for clamp-on ultrasonic flow measurement, with display, keypad and cable glands"),
    photo("UF-1500 converter with clamp-on sensors", "Converter with two clamp-on sensors", "UF-1500 clamp-on ultrasonic flow meter with converter and two blue clamp-on sensors"),
    photo("UF-1500 clamp-on sensors on a pipe", "Two sensors clamped outside the pipe", "UF-1500 clamp-on ultrasonic flow meter with two sensors clamped to the outside of a pipe"),
  ],
  detail5: [
    photo("Portable clamp-on flow meter, yellow handset", "Yellow handset with keypad and display", "Yellow PF222/PF333 portable ultrasonic flow meter handset showing its main menu"),
    photo("Portable clamp-on flow meter, grey handset", "Grey handset showing a flow reading", "Grey PF222/PF333 portable ultrasonic flow meter handset showing a flow reading"),
    photo("Portable clamp-on flow meter, angled view", "Angled view of the handset", "PF222/PF333 portable clamp-on ultrasonic flow meter handset seen from an angle"),
    photo("Portable clamp-on flow meter kit", "Kit with sensors, cables and guide rails", "PF222/PF333 portable ultrasonic flow meter kit with handset, sensors, cables, chains, guide rails and charger"),
  ],
  detail6: [
    photo("AV5500 flow meter with area velocity sensor", "Display unit and area velocity sensor", "AV5500 area velocity flow meter with open clear cover, display and submerged sensor on a cable"),
    photo("Doppler flow meter display unit", "Display unit with the clear cover closed", "Wall-mounted Doppler flow meter display unit with closed clear cover"),
    photo("Mounting band for the area velocity sensor", "Steel band that holds the sensor in a pipe", "Stainless steel mounting band holding an area velocity sensor inside a pipe"),
  ],
  detail7: [
    photo("MF-PRO electromagnetic flow meter with water splash", "MF-PRO with converter on top", "Blue MF-PRO electromagnetic flow meter with converter on top and water splashing around the flanges"),
    photo("MF-PRO electromagnetic flow meter, angled view", "Angled view: lined bore and flange", "MF-PRO electromagnetic flow meter seen from an angle, showing the lined bore and blue flange"),
    photo("MF-PRO electromagnetic flow meter, side view", "Side view between the flanges", "Side of the MF-PRO electromagnetic flow meter with flanges, name plate and digital converter"),
  ],
  detail7b: [
    photo("MF-TER electromagnetic flow meter, grey body", "Grey body with flow direction arrow", "MF-TER electromagnetic flow meter with grey flanged body, lifting eyes and round blue display housing"),
    photo("MF-TER electromagnetic flow meter, front view", "Front view: round display and keys", "Front of the MF-TER electromagnetic flow meter with round blue display housing and white flanged body"),
    photo("MF-TER electromagnetic flow meter, angled view", "Angled view: lined bore and flange", "MF-TER electromagnetic flow meter seen from an angle, showing the lined bore and white flange"),
  ],
  detail8: [
    photo("VNS compact electromagnetic flow sensor", "VNS sensor with union connections", "VNS compact electromagnetic flow sensor with beige body and black union connections"),
    photo("VN compact electromagnetic flow sensor", "VN sensor with threaded ends", "VN compact electromagnetic flow sensor with black body, threaded ends and flow arrow"),
    photo("Compact electromagnetic flow sensor with display", "Sensor with built-in digital display", "Compact electromagnetic flow sensor with built-in digital display and setting keys"),
  ],
  detail9: [
    photo("Single-jet water meter with blue register", "Polished metal body with blue register", "Single-jet water meter with polished metal body and blue register in a water splash"),
    photo("Single-jet water meter, angled view", "Angled view of the end connections", "Single-jet water meter with polished metal body and blue register seen from an angle"),
    photo("Smart D+ single-jet water meter, dial view", "Smart D+ dial reading in cubic metres", "Dial of the Apator Smart D+ single-jet water meter with brass body and blue ring"),
    photo("Smart D+ single-jet water meter, side view", "Smart D+ side view with brass body", "Side of the Smart D+ single-jet water meter with threaded brass body and clear cover"),
  ],
  detail10: [
    photo("Woltmann water meter with water splash", "Flanged body with the dial lid open", "Dark blue flanged Woltmann turbine water meter with open dial lid in a water splash"),
    photo("Woltmann water meter with output cable", "Version with an output cable", "Blue flanged Woltmann turbine water meter with sealed register and output cable"),
    photo("Woltmann water meter, side view", "Side view of a size 50 meter", "Side of a grey flanged size 50 Woltmann turbine water meter with orange register"),
    photo("Woltmann water meter, register view", "Register seen from above", "Register and open lid of a grey Woltmann turbine water meter seen from above"),
  ],
  detail11: [
    photo("Contoil RPD oil flow meter with oil splash", "Flanged RPD meter with the lid open", "Red flanged RPD oil flow meter with open dial lid above an oil splash"),
    photo("RPD oil flow meter, top view", "Top view of the dial and flanges", "Red RPD oil flow meter seen from above, showing the dial and both flanges"),
    photo("RPD oil flow meter with electronic register", "Large body with electronic register", "Red flanged RPD oil flow meter with clear electronic register and cable gland"),
    photo("RPD oil flow meter, compact body", "Compact body with electronic register", "Compact red flanged RPD oil flow meter with open lid and clear electronic register"),
  ],
  detail12: [
    photo("Oval gear oil flow meter with oil splash", "Red flanged body with grey register", "Red flanged oval gear oil flow meter with grey register and oil splashing around it"),
    photo("Oval gear flow meter with dial", "Dial version with signal output box", "Oval gear oil flow meter with large round dial, counter and signal output box"),
    photo("Oval gear oil flow meter, angled view", "Angled view of the flange", "Red oval gear oil flow meter seen from an angle, showing the flange holes"),
  ],
  detail13: [
    photo("OF-Z micro stream sensor, red label", "OF05ZAT with red label, angled view", "OF-Z micro stream oval gear flow sensor with red label, threaded ends and signal wires"),
    photo("OF-Z micro stream sensor, front view", "OF05ZAT front view with flow arrow", "Front of the OF-Z micro stream flow sensor with red label and flow direction arrow"),
    photo("OF-Z micro stream sensor, blue label", "OF05ZAT with blue label", "OF-Z micro stream oval gear flow sensor with blue label, threaded ends and signal wires"),
  ],
  detail14: [
    photo("TRX ultrasonic air flow meter", "Threaded model with round display", "TRX ultrasonic air flow meter with round white display and grey threaded body"),
    photo("TRX ultrasonic air flow meter, flanged", "Large flanged model for bigger pipes", "Large flanged TRX ultrasonic air flow meter with steel body, sensors and round display"),
    photo("TRX ultrasonic air flow meter, angled view", "Angled view of the display and bore", "TRX ultrasonic air flow meter seen from an angle, showing the display and open bore"),
    photo("TRX ultrasonic air flow meter, side view", "Side view of the threaded body", "Side of the TRX ultrasonic air flow meter with grey threaded body"),
    photo("TRX ultrasonic air flow meter, end view", "End view through the threaded bore", "End of the TRX ultrasonic air flow meter, looking through the threaded bore"),
    photo("TRX ultrasonic air flow meter, back view", "Back view from an angle", "Back of the TRX ultrasonic air flow meter with threaded ends, seen from an angle"),
  ],
  detail16: [
    photo("VFM vortex flow meter with steam", "Flanged VFM with display on top", "VFM vortex flow meter with steel flanges and green display housing, steam flowing around it"),
    photo("VFM vortex flow meter, front view", "Front view: display and flanged body", "Front of the VFM vortex flow meter with digital display, stem and flanged steel body"),
    photo("VFM vortex flow meter, small line size", "Small line size with a long stem", "VFM vortex flow meter for small pipes with long stem, flow arrow and digital display"),
    photo("VFM vortex flow meter with remote display", "Remote display on a long cable", "VFM vortex flow meter with tapered flanged body and a separate display on a long cable"),
  ],
  detail17: [
    photo("Ultrasonic BTU meter, front view", "FAUN calculator on a flanged flow sensor", "Ultrasonic BTU meter with FAUN calculator mounted on a blue flanged flow sensor"),
    photo("Ultrasonic BTU meter, angled view", "Angled view of the flange", "Ultrasonic BTU meter with FAUN calculator seen from an angle, showing the blue flange"),
    photo("Ultrasonic BTU meter with separate calculator", "Flow sensor with separate calculator", "Blue flanged ultrasonic flow sensor with cable next to a separate FAUN BTU calculator"),
  ],
  detail18: [
    photo("IVF insertion vortex flow meter in a pipe", "Cutaway: sensor head inside the pipe", "Cutaway drawing of an IVF insertion vortex flow meter with its sensor head inside a pipe"),
    photo("IVF insertion vortex flow meter", "Display, stem, flange and sensor head", "IVF insertion vortex flow meter with green display housing, bolted flange and sensor head"),
  ],
  detail19: [
    photo("EQZ turbine gas meter, measuring head", "EQZ measuring head with counter", "EQZ turbine gas meter head with clear cover, seven-digit counter and yellow caution label"),
    photo("EQZ turbine gas meter with threaded adapter", "EQZ Q25, DN50, on a threaded adapter", "EQZ Q25 DN50 radial-blade turbine gas meter mounted on a threaded metal pipe adapter"),
    photo("Turbine gas meter with ELCOR volume converter", "Flanged model with ELCOR converter", "Turbine gas meter on a yellow flanged body with an ELCOR gas volume converter on top"),
    photo("ELCOR gas volume converter", "ELCOR converter with probe cable", "ELCOR gas volume converter with digital display, keypad and steel probe cable"),
  ],
  detail20: [
    photo("Ultra-NXT ultrasonic gas flow meter", "Flanged body with display and keypad", "Ultra-NXT ultrasonic gas flow meter with flanged steel body, digital display and keypad"),
    photo("Ultra-NXT ultrasonic gas flow meter, angled view", "Angled view with flow arrow", "Ultra-NXT ultrasonic gas flow meter seen from an angle, showing the flow arrow and flanges"),
  ],
  detail21: [
    photo("RPD gas meter, front view", "Meter body with flow direction arrow", "Rotary positive displacement gas meter with grey metal body, red flow arrow and counter at the side"),
    photo("RPD gas meter counter", "Close-up of the cubic metre counter", "Close-up of the RPD gas meter counter in cubic metres under a clear cover"),
    photo("Gas volume converter with cable connections", "Volume converter with cable connections", "White and blue gas volume converter with display, two rows of cable connections and a probe cable"),
    photo("ELCOR converter for the RPD gas meter", "ELCOR volume converter with probe", "ELCOR volume converter for the RPD gas meter, with base volume on the display and a steel probe cable"),
  ],
  detail22: [
    photo("UF-BioSonic biogas flow meter", "UF-BioSonic showing a live reading", "Blue UF-BioSonic ultrasonic biogas flow meter with a reading on its digital display"),
    photo("UF-BioSonic biogas flow meter, back view", "Back view with the data plate", "Back of the blue UF-BioSonic ultrasonic biogas flow meter with its data plate"),
    photo("UF-BioSonic biogas flow meter, top view", "Front view with cable connections", "UF-BioSonic ultrasonic biogas flow meter seen from above, showing the display and cable connections"),
  ],
  detail23: [
    photo("Conical shaped flow meter with steam", "Flanged meter with pressure transmitter", "Blue flanged conical shaped flow meter with pressure transmitter and valves, steam flowing around it"),
    photo("Conical shaped flow meter, angled view", "Angled view of the flange and bore", "Conical shaped flow meter seen from an angle, showing the blue flange, bore and transmitter"),
    photo("Cone of the conical shaped flow meter", "The steel cone fitted inside the pipe", "Polished steel cone that sits inside the conical shaped flow meter"),
  ],
  detail24: [
    photo("Metal tube rotameter with liquid splash", "Metal tube rotameter with dial in LPM", "Metal tube rotameter with blue dial housing and stainless steel flanges in a splash of liquid"),
    photo("Metal tube rotameter, front view", "Front view: dial, 2.6 to 26.6 LPM scale", "Front of a metal tube rotameter with blue dial, 2.6 to 26.6 LPM scale and stainless steel flanges"),
    photo("Metal tube rotameter, angled view", "Angled view of the flange and bore", "Metal tube rotameter seen from an angle, showing the stainless steel flange, bore and dial"),
    photo("Metal tube rotameter, side view", "Side view with flow direction arrow", "Side of a metal tube rotameter with flow direction arrow on the stainless steel tube"),
  ],
  detail25: [
    photo("Glass tube rotameter with liquid splash", "Glass tube rotameter with flanged ends", "Glass tube rotameter in an orange metal housing with flanged ends and a splash of liquid"),
    photo("Glass tube rotameter, front view", "Front view: glass tube and LPM scale", "Front of a glass tube rotameter with orange housing, LPM water scale and upward flow arrow"),
    photo("Acrylic rotameter, front view", "Panel model, 3 to 30 LPH, with valve", "Small panel-mounted acrylic rotameter with 3 to 30 LPH water scale and black control valve"),
    photo("Acrylic rotameter, side view", "Side view: clear body and tube fittings", "Side of an acrylic rotameter with clear body, control valve, tube fittings and flow arrow"),
  ],
  detail26: [
    photo("Fire pump test meter with dial gauge", "Red grooved-end body with dial gauge", "IOTAFLOW Fire Pump Test Meter on red grooved-end body with dial gauge and impulse hoses"),
    photo("Fire pump test meter, side view", "Side view with ball valves and hoses", "IOTAFLOW Fire Pump Test Meter side view with dial gauge, ball valves and high and low pressure tappings"),
    photo("Fire pump test meter, venturi body", "Front view of the venturi body", "IOTAFLOW Fire Pump Test Meter with differential pressure dial gauge on red carbon steel venturi body"),
    photo("Fire pump test meter dial", "Dial in m³/h and mmWC", "Fire pump test meter dial gauge reading flow (m3/h) and differential pressure (mmWC)"),
    photo("Fire pump test meter drawing", "Technical drawing: front and side view", "Fire pump test meter technical drawing - front and side view"),
  ],
};

export default productPhotos;
