// Text of /flow-calculator, shown by Components/common/PageCopy.jsx
export default `# Flow Rate Calculator for Pipe Velocity, Flow and Pipe Size

Use this flow calculator to find pipe flow velocity, volumetric flow rate or the pipe diameter a line needs. It works for round pipe and rectangular duct, accepts inner diameter in mm, inches or metres, and offers DN presets from DN15 to DN300. Gas users can enter operating pressure and temperature and convert to standard flow before the velocity is calculated.

**[Request sizing help](/contact)** through the enquiry form. Direct contact details are shared after you submit the form.

The notes below explain the inputs, show worked examples from the calculator formulas, and connect the result to a meter type.

## Three calculation modes

| Mode | You enter | You get |
|---|---|---|
| Calculate Velocity (v) | Flow rate and pipe or duct size | Velocity in m/s, ft/s and km/h, compared with the fluid band shown by the tool |
| Calculate Flow Rate (Q) | Pipe or duct size and a known velocity | Volumetric flow in m³/h, m³/s and L/s |
| Calculate Pipe Size (d) | Flow rate and a target velocity | Required inner diameter, the next standard DN up, and the velocity in that DN |

### Inputs that change the result

| Input | Options on the tool | What to check |
|---|---|---|
| Cross-section | Round pipe or rectangular duct | Use the bore the fluid actually sees |
| Inner diameter | mm, inches or metres | Enter internal diameter, not the nominal DN label, unless the preset basis has been confirmed for your pipe |
| DN presets | DN15, DN25, DN40, DN50, DN65, DN80, DN100, DN150, DN200, DN250, DN300 | A DN number is a nominal size. Wall thickness and schedule change the bore |
| Flow units | m³/h (Nm³/h), m³/s, L/min, L/s, CFM | Convert consistently before comparing results |
| Flow basis | Standard Flow, or Operating Data (Gas Law) | For compressed air or gas quoted at line pressure, use Operating Data |
| Profile factor (PF) | 0.739 (SS 20.2xx / 20.4xx / 20.5xx / HVAC 100), 0.804 (SS 20.6xx / 20.7xx), 1.000 (mean velocity, no profile correction), custom | Match PF to the immersion probe family, or use 1.000 for mean pipe velocity |

## Formulas used by the calculator

Cross-sectional area of a round pipe:

A = π × d² / 4

Velocity from flow, with the sensor profile factor:

v = Q / (A × PF)

Combined form shown on the page, with Q in m³/h and d in metres:

v = (4 × Q) / (3600 × π × d² × PF)

The default check on the tool is 400 m³/h, 100 mm and PF 0.739, which gives 19.1 m/s.

Ideal-gas conversion from operating flow to standard flow, using a standard reference of 20 °C and 1013.25 hPa:

Q_std = Q_op × [(1.01325 + p_over) / 1.01325] × [293.15 / (T + 273.15)]

p_over is gauge pressure in bar. T is gas temperature in °C. Reference conditions are not the same in every specification: some documents use 0 °C as "normal" and 20 °C as "standard". Use the reference stated on the meter datasheet or in the enquiry.

## Worked examples

### Water: velocity in a DN100 line

Inputs: Q = 50 m³/h, inner diameter d = 100 mm = 0.100 m, PF = 1.000.

- A = π × 0.100² / 4 = 0.007854 m²
- Q = 50 / 3600 = 0.013889 m³/s
- v = 0.013889 / 0.007854 = 1.77 m/s

1.77 m/s sits inside the water / glycol band shown by the calculator (1.5–3.0 m/s). If the real bore is smaller than 100 mm, velocity is higher than this result.

### Compressed air: operating flow converted to standard flow

Inputs: operating flow Q_op = 8 m³/h, gauge pressure 6 bar, temperature 30 °C, inner diameter 50 mm, PF = 1.000.

- Q_std = 8 × [(1.01325 + 6) / 1.01325] × [293.15 / (30 + 273.15)] = 53.55 m³/h at 20 °C and 1013.25 hPa
- A = π × 0.050² / 4 = 0.001963 m²
- Velocity calculated from the standard flow = (53.55 / 3600) / 0.001963 = 7.58 m/s
- Velocity calculated from the operating flow, without conversion = (8 / 3600) / 0.001963 = 1.13 m/s

The two velocities differ because one uses standard volume and the other uses volume at line conditions. The tool tip says Operating Data mode converts to standard flow before computing velocity. State which basis you used when you compare the result with a meter range.

### Steam: velocity check on an 80 mm bore

Inputs: Q = 600 m³/h, d = 80 mm = 0.080 m, PF = 1.000.

- A = π × 0.080² / 4 = 0.005027 m²
- Q = 600 / 3600 = 0.166667 m³/s
- v = 0.166667 / 0.005027 = 33.16 m/s

33.16 m/s falls inside the saturated steam band shown by the calculator (25–40 m/s). Steam volume depends on pressure and temperature, so use the volumetric flow at the operating condition of the line, not a mass flow copied from a boiler sheet without conversion.

### Default compressed-air check already on the tool

400 m³/h, 100 mm, PF 0.739:

- A = 0.007854 m²
- Q = 400 / 3600 = 0.11111 m³/s
- v = 0.11111 / (0.007854 × 0.739) = 19.14 m/s, displayed as 19.1 m/s

## Velocity bands shown by the calculator

These bands are the ranges printed on this calculator. They are not presented here as a piping-design code. A piping design velocity and a flow meter's measuring range are different limits. Confirm the basis before using a band to accept or reject a line.

| Fluid | Band shown on this calculator |
|---|---|
| Compressed air | 6–20 m/s (max 25 m/s) |
| Saturated steam | 25–40 m/s |
| Industrial water / glycol | 1.5–3.0 m/s |
| Natural gas / biogas | 10–25 m/s |

Published piping guidance can differ. Engineering ToolBox lists general water-service velocities of about 0.9–2.4 m/s, and cooling-water and process-water ranges that overlap the 1.5–3 m/s water band above. The same reference gives typical compressed-air pipe velocities of about 20–30 m/s, which is higher than the 6–20 m/s band on this tool. Use the calculator band as a first-pass velocity check, and confirm the allowable velocity window against the flow meter datasheet.

## Indicative flow at 2.0 m/s, using nominal DN as the bore

The table below assumes the DN number equals the inner diameter and PF = 1.000, at 2.0 m/s. It is a scan aid only. If the actual bore differs from DN, recalculate with the measured internal diameter.

| Nominal size used as bore | Flow at 2.0 m/s (m³/h) |
|---|---|
| DN15 | 1.27 |
| DN20 | 2.26 |
| DN25 | 3.53 |
| DN32 | 5.79 |
| DN40 | 9.05 |
| DN50 | 14.14 |
| DN65 | 23.89 |
| DN80 | 36.19 |
| DN100 | 56.55 |
| DN125 | 88.36 |
| DN150 | 127.23 |
| DN200 | 226.19 |
| DN250 | 353.43 |
| DN300 | 508.94 |

DN125 is included for reference. The calculator presets listed on the page run from DN15 to DN300 and do not include a DN125 preset.

## From a velocity result to a meter type

Use the fluid and the calculated velocity to shortlist a technology, then confirm size, range and installation on the product page.

| Fluid / duty | Meter family to review | Page |
|---|---|---|
| Compressed air | TRX ultrasonic air flow meter | [TRX ultrasonic air flow meter](/product-detail/detail14) |
| Compressed air or gas, immersion probe | Thermal mass gas flow sensor (SCHMIDT); profile factors on this calculator are tied to SCHMIDT sensor families | [Thermal mass gas flow sensor](/product-detail/detail15) |
| Steam, gas or liquid | Vortex flow meter | [VFM vortex flow meter](/product-detail/detail16) |
| Water, conductive liquids | Electromagnetic flow meter | [MF-PRO electromagnetic flow meter](/product-detail/detail7) |
| Water, inline ultrasonic | Inline ultrasonic water flow meter | [Robust inline ultrasonic water flow meter](/product-detail/detail2) |
| Gas | Ultrasonic gas flow meter | [Ultra-NXT ultrasonic gas flow meter](/product-detail/detail20) |
| Domestic water, DN15–DN50 | Ultrasonic water meter | [Ultrimis ultrasonic water meter](/product) |

For a site check of sizing, straight runs and installation position, see [flow meter services](/services). To view logged flow after the meter is installed, see [IOT Sense flow meter monitoring](/iotsense). The full range is on the [product page](/product).

## Frequently asked questions

### How do I calculate flow velocity in a pipe?

Divide volumetric flow rate by the cross-sectional area: v = Q / A. For a round pipe, A = π × d² / 4. Convert Q to m³/s and d to metres so the result is in m/s. If an immersion sensor applies a profile factor, use v = Q / (A × PF).

### What is the profile factor (PF)?

PF corrects for the velocity profile across the pipe when a probe measures velocity at one point rather than the mean velocity. This calculator offers 0.739 for SS 20.2xx, 20.4xx, 20.5xx and HVAC 100 probes, 0.804 for SS 20.6xx and 20.7xx sensors, 1.000 for mean velocity with no profile correction, and a custom value.

### What is the difference between standard and operating flow?

Operating flow is the volume flow at the pressure and temperature in the line. Standard flow restates that volume at a reference condition. This calculator uses 20 °C and 1013.25 hPa. For compressed air measured at line pressure, use Operating Data (Gas Law) so the conversion is applied before velocity is calculated.

### Should I enter the inner diameter or the nominal DN?

Enter the internal diameter of the pipe. DN is a nominal designation, and the bore changes with wall thickness. Check the selected DN preset against your actual pipe schedule bore before relying on the velocity result.

### How do I size a pipe for a given flow rate?

Use Calculate Pipe Size. Enter the flow and the velocity you want to stay within. The tool returns the required inner diameter, the next standard DN up, and the velocity in that DN.

## Request sizing help

Send the fluid, flow rate or velocity, pipe size or schedule, pressure and temperature, and the meter type you are considering. Use the [enquiry form](/contact). Direct contact details are shared after you submit the form.

**[Request a quote](/contact)**
`;
