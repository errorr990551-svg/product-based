// Text of /product-detail/detail22, shown by Components/common/PageCopy.jsx
// Figures: "108_UF- BioSonic series.pdf" and "Ultrasonic Biogas Flow Meter User Manual.pdf" in public/documents
export default `# UF-BioSonic Ultrasonic Biogas Flow Meter

The UF-BioSonic measures how much biogas your plant produces and how much methane (CH₄) is in it, with one meter. It works with ultrasound, has no moving parts and causes almost no pressure loss.

It is built for wet and corrosive biogas with high H₂S. There are nine sizes from DN32 to DN300, for flows from 1.3 to 3,200 m³/h.

**[Request a biogas meter quote](/contact)** through the enquiry form. Direct contact details are shared after you submit the form.

## Biogas flow meter sizes and flow ranges

| Pipe size | Minimum flow (m³/h) | Maximum flow (m³/h) | Connection |
|---|---|---|---|
| DN32 | 1.3 | 65 | 1¼ inch thread |
| DN50 | 3.2 | 160 | 2 inch thread |
| DN80 | 4.8 | 240 | Flange |
| DN100 | 8 | 400 | Flange |
| DN125 | 12 | 600 | Flange |
| DN150 | 16 | 800 | Flange |
| DN200 | 32 | 1,600 | Flange |
| DN250 | 48 | 2,400 | Flange |
| DN300 | 64 | 3,200 | Flange |

## Which size fits your biogas plant?

Plant reports often give biogas in m³ per day. Divide by 24 to get the average flow per hour.

| Biogas per day | Average flow | Size to check first |
|---|---|---|
| 500 m³ | 21 m³/h | DN32 |
| 2,000 m³ | 83 m³/h | DN50 |
| 5,000 m³ | 208 m³/h | DN100 |
| 12,000 m³ | 500 m³/h | DN125 |
| 24,000 m³ | 1,000 m³/h | DN200 |

The final size depends on your highest flow, because engines and flares do not run evenly all day. Send both values with your enquiry.

## Technical data

| Parameter | Value |
|---|---|
| Measuring principle | Ultrasonic transit time |
| Flow accuracy | ±1.5% |
| Methane (CH₄) range | 30% to 100% by volume |
| Methane accuracy | ±5% of full scale |
| Carbon dioxide (CO₂) | Below 70% by volume |
| Working pressure | 0 to 2 bar (200 kPa) |
| Working temperature | −10 °C to +40 °C |
| Humidity | Up to 99% |
| Display | Total volume, current flow, methane, gas temperature and gas pressure |
| Communication | RS485 with Modbus RTU |
| Power supply | 5 V DC through a safety barrier; lithium battery as backup |
| Explosion protection | Ex ib IIA T4 Gb |
| Protection | IP65 |

Temperature and pressure compensation is an option.

## Why ultrasonic for biogas?

| Problem in biogas lines | How the UF-BioSonic handles it |
|---|---|
| The gas is wet and contains H₂S | No moving parts that can stick or wear; made for corrosive gas |
| The methane share changes | Methane and flow are measured together |
| The digester pressure is very low | Almost no pressure loss in the meter |
| The gas flow goes up and down | Each size covers a flow range of 1:50 |

## How to install a biogas flow meter

| Point | Requirement |
|---|---|
| Straight pipe before the meter | 10 times the pipe size |
| Straight pipe after the meter | 5 times the pipe size |
| Position | Horizontal, with the display facing up |
| Condensed water | Drain valve before the straight pipe; the outlet may slope down by about 2° |
| Place in the process | Indoors, after water removal and desulphurisation |
| Maintenance | Shut-off valve before the meter and a bypass line |
| Gaskets | Must not stick out into the pipe |

## Applications

| Where | What the reading is used for |
|---|---|
| Sewage treatment plants | Gas yield of the digesters |
| Anaerobic digesters in industry | Biogas from effluent treatment |
| Landfill sites | Landfill gas for energy recovery |
| Biogas engines and CHP units | Fuel use and efficiency |
| Bio-methane plants | Gas quality before and after upgrading |
| Flares | Gas amount that is burnt off |
| Carbon credit projects | Gas volume and methane for project reports |

## Downloads

## Related pages

| Need | Page |
|---|---|
| Clean, dry biogas or natural gas | [GasPro RPD gas meter](/product-detail/detail21) |
| Natural gas with built-in correction | [Ultra-NXT ultrasonic gas meter](/product-detail/detail20) |
| Steam from a biogas boiler | [VFM vortex flow meter](/product-detail/detail16) |
| Effluent going to the digester | [MF-PRO electromagnetic flow meter](/product-detail/detail7) |
| Readings on your phone or PC | [IOT Sense monitoring](/iotsense) |
| Installation and maintenance contracts | [Services](/services) |

## Frequently asked questions

### Which flow meter is best for biogas?

Biogas is often wet, corrosive and at low pressure. An ultrasonic meter suits these conditions, because it has no moving parts and almost no pressure loss. The UF-BioSonic also shows the methane share.

### Does the meter measure methane?

Yes. It measures methane from 30% to 100% by volume, with an accuracy of ±5% of full scale. The value is shown next to the flow on the display.

### Can it measure wet biogas straight from the digester?

The meter is made for wet and corrosive biogas. The manual still advises to install it after water removal and desulphurisation, and to fit a drain valve before the meter.

### What happens when the methane content is below 30%?

The meter keeps showing the current flow, but it stops adding to the total volume. If the CO₂ content is above 70%, the display shows a CO₂ warning.

### How do I connect it to a PLC or SCADA?

Use the RS485 port with Modbus RTU. The register list is in the user manual. If your system needs a 4–20 mA signal, tell us in the enquiry.

### What details do you need for a quote?

Send the biogas amount per day, highest flow per hour, pipe size, pressure, temperature, and the expected methane and H₂S content.
`;
