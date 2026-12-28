// Text of /product, shown by Components/common/PageCopy.jsx
export default `# Ultrimis Ultrasonic Water Meter DN15–DN50

The Ultrimis ultrasonic water meter from Apator Powogaz covers DN15 to DN50 for domestic and commercial water metering. It uses patented W-Sonic Technology and has no moving parts. IOTAFLOW Systems Pvt. Ltd. supplies it in India as an authorized channel partner of Apator Powogaz.

**[Request an Ultrimis quote](/contact)** through the enquiry form. Direct contact details are shared after you submit the form.

## Model range from the Ultrimis catalogue

Technical values below are taken from the Apator Ultrimis ultrasonic water meter catalogue.

| Model | DN | Q3 permanent flow (m³/h) | Q4 overload flow (m³/h) | Q2 transitional flow (l/h) | Q1 minimum flow (l/h) | Starting flow (l/h) |
|---|---|---|---|---|---|---|
| UL2,5 | 15 | 2.5 | 3.125 | 16 | 10 | 0.75 |
| UL4 | 20 | 4 | 5 | 25.6 | 16 | 1.2 |
| UL6,3 | 25 | 6.3 | 7.875 | 40.32 | 25.2 | 1.89 |
| UL10 | 32 | 10 | 12.5 | 64 | 40 | 3 |
| UL16 | 40 | 16 | 20 | 102.4 | 64 | 4.8 |
| UL25 | 50 | 25 | 31.25 | 160 | 100 | 12 |

The product page summarises the range as Q1 from 0.75 l/h to Q4 up to 31.25 m³/h, model dependent. In the catalogue, 0.75 l/h is the DN15 starting flow. The DN15 minimum flow Q1 is 10 l/h.

## R ratio: standard and optional

R is the ratio Q3/Q1. A higher R means the meter can measure a smaller flow relative to Q3.

| DN | Standard R | Also available |
|---|---|---|
| DN15–DN40 | R250 | R400 and R800 |
| DN50 | R250 | R400 and R500 |

The catalogue states "R250 in standard". Specify the R ratio required for the size, because the optional ratios are not the same on every DN.

## Accuracy

The error limits on the product page match accuracy class 2 of OIML R 49.

| Flow zone | Maximum permissible error |
|---|---|
| Q2 ≤ Q ≤ Q4, cold water T ≤ 30 °C | ±2% |
| Q2 ≤ Q ≤ Q4, water T > 30 °C | ±3% |
| Q1 ≤ Q < Q2 | ±5% |

Q2/Q1 = 1.6 and Q4/Q3 = 1.25, as defined for water meters under OIML R 49 and shown in the catalogue table.

## Technical data

| Parameter | Value |
|---|---|
| Pipe sizes | DN15 to DN50 |
| Temperature classes | T30, T50, T70 (maximum 70 °C). Catalogue table: T30, T50, T70 on the smaller sizes; T30, T50 on the larger sizes |
| Pressure rating | MAP16 (16 bar maximum) |
| Reverse flow | Supported; bi-directional measurement |
| Protection | IP68 |
| Power | Integrated lithium battery, up to 16 years, depending on configuration and conditions |
| Body | Brass or composite, per catalogue |
| Flow profile sensitivity | U0, D0, per catalogue |
| Communications | NFC, Wireless M-Bus (OMS), LoRaWAN |
| Installation | Any orientation; no upstream or downstream straight pipe sections required |

Tamper and status logging listed on the page covers backflow, zero flow, battery status and unauthorized access.

## Installation

The catalogue allows installation in any orientation and states that upstream and downstream straight sections are not required. That helps in meter chambers and retrofit positions where a straight run is not available. Confirm the laying length for the DN and version, because the catalogue lists more than one length for several sizes.

## Remote reading

| Interface | Role stated for Ultrimis |
|---|---|
| NFC | Mobile diagnostics and local reading |
| Wireless M-Bus (OMS) | Walk-by, drive-by and stationary AMR reading |
| LoRaWAN | Remote reading over LoRaWAN |

For meter data brought into a monitoring platform, see [IOT Sense](/iotsense). Telemetry gateways are listed under [accessories](/accessories).

## Manufacturer Certifications and Approvals

These are manufacturer certifications shown on the IOTAFLOW product page and supported by the linked catalogue. They are not a statement of an Indian approval.

| Listed item |
|---|
| CE |
| WRAS |
| DVGW |
| KIWA |
| WELMEC |
| OIML R49 |
| EN ISO 4064 |
| MID (Directive 2014/32/EU) |
| RED (Directive 2014/53/EU) |

The catalogue also cites EC type-test certificate TCM 142/16-5405 for the manufacturer.

## Where Ultrimis is used

| Application | Typical Metering Use |
|---|---|
| Apartments, group housing and residential complexes | Domestic water metering |
| Offices, malls, hotels and hospitals | Commercial building water billing |
| Smart city AMR/AMI | Remote meter reading networks |
| Replacement of mechanical meters | Woltman and multijet meters in existing buildings |
| Cold and hot water | Utility pipelines, within the temperature class |
| Leakage monitoring | Consumption and leakage checks |
| Municipal supply and urban development | Supply metering projects |

## Other water meters in the range

| Requirement | Page |
|---|---|
| Mechanical single-jet alternative | [Smart D+ single-jet water meter](/product-detail/detail9) |
| Larger Woltmann turbine meters | [Woltmann turbine water meter](/product-detail/detail10) |
| Inline ultrasonic water meter | [Robust inline ultrasonic water flow meter](/product-detail/detail2) |
| Electromagnetic meter used on water lines | [MF-PRO electromagnetic flow meter](/product-detail/detail7) |
| Municipal ultrasonic metering example | [Municipal water case study](/case-studies/3) |
| Installation and calibration | [Services](/services) |

## Downloads

Download the product brochures and datasheets for the Ultrimis ultrasonic water meter:

- Ultrimis Ultrasonic Water Meter catalogue
- Ultrimis Ultrasonic Water Meter manual

## Frequently asked questions

### Which sizes does the Ultrimis ultrasonic water meter cover?

DN15, DN20, DN25, DN32, DN40 and DN50, models UL2,5 to UL25.

### What is the standard R ratio?

R250 is standard. R400 and R800 are available for DN15–DN40. R400 and R500 are available for DN50.

### Does it need straight pipe lengths?

No. The catalogue states that upstream and downstream straight sections are not required, and that the meter can be installed in any orientation.

### How long does the battery last?

Up to 16 years, depending on configuration and environmental conditions.

### Which remote-reading options are available?

NFC, Wireless M-Bus (OMS) and LoRaWAN.

## Request a quote

Send the DN, required R ratio, hot or cold water, connection preference, and the reading method (NFC, WM-Bus or LoRaWAN). Use the [enquiry form](/contact). Direct contact details are shared after you submit the form.

**[Request a quote](/contact)**
`;
