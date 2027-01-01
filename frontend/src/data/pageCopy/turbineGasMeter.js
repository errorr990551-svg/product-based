// Text of /product-detail/detail19, shown by Components/common/PageCopy.jsx
// Figures: "123_GWF Gas Meter.pdf" and "Radial Blade Turbine Gas Meter TRZ Manual.pdf" in public/documents
export default `# EQZ Turbine Gas Meter for Natural Gas and Industrial Gases

The EQZ is a radial-blade turbine gas meter by ELGAS. It measures the volume of clean, dry gases such as natural gas, propane, butane, nitrogen, air and inert gases in pipes from DN40 to DN100.

There are 13 models for flows from 3 to 650 m³/h. Pulse outputs send the gas volume to SCADA, AMR or a data logger, and an ELCOR volume converter can be added.

**[Request a gas meter quote](/contact)** through the enquiry form. Direct contact details are shared after you submit the form.

## Which model: EQZ, EQZK or TRZ?

| Model | Use it for |
|---|---|
| EQZ | Internal measurement: gas use of a plant, a building or a single machine |
| EQZK | Internal measurement of sewer gas |
| TRZ | Custody transfer, where the meter must be verified for billing between supplier and customer |

This page is about the EQZ and EQZK. If the reading is used to bill a customer, tell us in the enquiry so the TRZ is quoted instead.

## Natural gas flow meter sizes and flow ranges

| Pipe size | Model | Minimum flow (m³/h) | Maximum flow (m³/h) | HF pulses at maximum flow (Hz, approx.) |
|---|---|---|---|---|
| DN40 or DN50 | Q16 | 3 | 25 | 350 |
| DN40 or DN50 | Q25 | 4 | 40 | 550 |
| DN40 or DN50 | Q40 | 5 | 65 | 850 |
| DN40 or DN50 | Q65 | 6 | 100 | 1,300 |
| DN50 | Q100 | 10 | 160 | 1,300 |
| DN80 | Q65 | 10 | 100 | 200 |
| DN80 | Q100 | 12 | 160 | 320 |
| DN80 | Q160 | 15 | 250 | 500 |
| DN80 | Q250 | 20 | 400 | 800 |
| DN100 | Q100 | 13 | 160 | 280 |
| DN100 | Q160 | 15 | 250 | 440 |
| DN100 | Q250 | 20 | 400 | 380 |
| DN100 | Q400 | 25 | 650 | 610 |

The flow is in m³/h at the pressure in your pipe, not at standard conditions. Send the gas pressure and temperature with your enquiry so the size is chosen correctly.

## Technical data

| Parameter | Value |
|---|---|
| Measuring principle | Radial-blade turbine |
| Gases | Clean, dry natural gas, town gas, propane, butane, nitrogen, air and inert gases |
| Accuracy from 0.2 Qmax to Qmax | ±1.5% |
| Accuracy below 0.2 Qmax | ±2% |
| Design pressure | 6 bar with flanges, 4 bar with threads |
| Maximum operating pressure | 4 bar, as stated in the manual |
| Gas temperature | −10 °C to +60 °C |
| Ambient temperature | −10 °C to +60 °C |
| Connection | Flanged or threaded monopipe adapter |
| Protection | IP65, UV-resistant |
| Explosion protection | Ex II -/2G IIB T4, certificate FTZÚ 15 ATEX 0172X |
| Bearings | Permanently lubricated, no oil needed |

## Pulse outputs for SCADA and AMR

| Output | Pulse value | Use |
|---|---|---|
| LF (reed contact) | 1 pulse per m³ | Data logger, AMR or volume converter |
| Second LF (option) | 1 pulse per m³ | Can be fitted later without breaking the meter seal |
| MF (Namur sensor, option) | 1 pulse per 0.01 m³ | Finer reading of consumption |
| HF (option) | See the flow table | Live flow rate in SCADA |

To send the readings to a server, add a [4G telemetry gateway or data logger](/accessories) or connect the meter to [IOT Sense](/iotsense).

## ELCOR gas volume converter

A turbine gas meter counts the gas at the pressure and temperature in the pipe. The ELCOR converter measures both and calculates the volume at base conditions.

| Item | ELCOR | ELCORplus |
|---|---|---|
| Channels | One | One or two, with more inputs and outputs |
| Protection | IP66 | IP66 |
| Working temperature | −25 °C to +70 °C | −25 °C to +70 °C |
| Battery life in defined conditions | Up to 11 years | Up to 18 years |
| Serial connection | RS232 or RS485 | 2 x RS232 or RS485 |
| Modem options | 2G, 3G or 4G | 2G, 3G or 4G |
| Approvals | MID and ATEX | MID and ATEX |

The MID approval is for the ELCOR converter. The EQZ itself is for internal measurement.

## Where it is used

- **Factories:** natural gas use in steel plants, refineries and chemical plants
- **Power plants and captive power:** fuel gas measurement
- **Commercial buildings:** internal gas use of malls, hospitals and shared sites
- **Gas networks:** monitoring of stations and branches
- **Laboratories and test benches:** gas flow tests

## Installation rules from the manual

- Keep regulators, valves and fittings at least 2 x DN away from the meter inlet.
- Follow the flow arrow on the adapter. Never run the meter in reverse.
- Clean the pipe before you fit the meter. A filter before the meter is recommended.
- The gas must be dry and free of dust. Particles must not be larger than 5 microns.
- The best position is horizontal with the counter on top. Vertical is possible; upside down is not.
- Open valves slowly and take at least one minute to reach operating pressure.
- Outdoors, protect the meter from direct weather.

## Downloads

## Related gas flow meters

| Need | Page |
|---|---|
| Rotary gas meter, DN15 to DN200 | [GasPro RPD gas meter](/product-detail/detail21) |
| No moving parts, natural gas and fuel gases | [Ultra-NXT ultrasonic gas meter](/product-detail/detail20) |
| Biogas and wet gas | [UF-BioSonic biogas flow meter](/product-detail/detail22) |
| Coke-oven gas and coal bed methane | [Conical flow meter](/product-detail/detail23) |
| Steam and process gases | [Vortex flow meter](/product-detail/detail16) |
| Compressed air and nitrogen | [SCHMIDT thermal mass flow sensor](/product-detail/detail15) |

## Frequently asked questions

### What is a turbine gas meter?

Gas flows through the meter and turns a small turbine wheel. The number of turns shows how much gas has passed. The counter shows the total in m³, and pulse outputs send it to other systems.

### Can I use the EQZ for natural gas billing?

The EQZ is made for internal measurement, such as the gas use of a department or machine. For billing between a supplier and a customer, ask for the TRZ, which is the model for verification.

### Which size do I need for natural gas?

Choose by flow, not by pipe size alone. For example, 100 m³/h can be measured by a DN50 Q100 or a DN80 Q100. Send the lowest and highest flow, pressure and temperature so we can confirm the size.

### How much straight pipe does the meter need?

The manual asks for at least 2 x DN between any regulator, valve or fitting and the meter inlet. For a DN80 meter that is 160 mm.

### Does a turbine gas meter measure in Nm³?

The counter shows m³ at the pressure and temperature in the pipe. Add an ELCOR converter if you need the volume at base conditions.
`;
