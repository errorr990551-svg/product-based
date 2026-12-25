import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../ProductDetailCustom.css";

// for pdf icon
import { FaRegFilePdf } from "react-icons/fa6";



import img1 from "../../images/OGM (1).webp";
import img2 from "../../images/OGM (2).webp";
import img3 from "../../images/OGM (3).webp";



import related1 from "../../images/d11a.webp";
import related2 from "../../images/d13a.webp";
import related3 from "../../images/d24a.webp";
import related4 from "../../images/d25a.webp";



//icons to be added
import arrowIcon from "../../images/Arrow icon png.webp";
import NFCsymbol from "../../images/NFC.webp";
import Exproofimg from "../../images/Ex proof.webp";
import IBRimg from "../../images/IBR.webp";
import LoraWANimg from "../../images/Lora wan.webp";
import mbusimg from "../../images/m bus.webp";
import AMR from "../../images/AMR Ready.webp";
import battery from "../../images/Battery operated symbol.webp";
import datalogger from "../../images/built-in data logger..webp";
import ce from "../../images/CE.webp";
import CGWA from "../../images/CGWA Compliant symbol.webp";
import EAC from "../../images/EAC TR TS Compliance.webp";
import Ethernet from "../../images/Ethernet.webp";
import GOST from "../../images/GOST-R Certified symbol.webp";
import HART from "../../images/HART Enabled symbol.webp";
import MID from "../../images/MID Certified.webp";
import Wsonic from "../../images/W Sonic technology.webp";
import iot from "../../images/IOT Ready.webp";
import rohs from "../../images/Rohs compliant.webp";
import deg360 from "../../images/360 Deg Rotatable.webp";
import batteryip66 from "../../images/Battery + IP66 rating.webp";
import ccs from "../../images/CCS Type Approval.webp";
import coldhot from "../../images/Cold + Hot Water.webp";
import dnvgl from "../../images/DNV-GL Type Approval.webp";
import highpt from "../../images/High Pressure & Temperature Capability.webp";
import iacs from "../../images/IACS E10 Compliance.webp";
import inttemp from "../../images/Integrated temp measurement.webp";
import ip66 from "../../images/IP66 Protection.webp";
import iso from "../../images/ISO 17025 Accredited Calibration.webp";
import legalcom from "../../images/Legal & Commercial Use (fiscal approval).webp";
import lsg from "../../images/Liquids • Steam • Gas.webp";
import marine from "../../images/Marine Class Approved.webp";
import nooil from "../../images/No Oil Level Maintenance Required.webp";
import oiml from "../../images/OIML R49.webp";
import pipewprobe from "../../images/Pipe with probe (Insertion symbol).webp";
import propler from "../../images/Propler Icon.webp";
import pulse from "../../images/Pulse & Analog Output.webp";
import realtime from "../../images/Real-Time Display.webp";
import short from "../../images/Short pipe arrows.webp";
import tempsens from "../../images/Temperature Sensor.webp";
import therm from "../../images/Thermometer + gauge.webp";
import water from "../../images/Water meter (N).webp";
import wireless from "../../images/Wireless & Comm module.webp";










import "bootstrap/dist/css/bootstrap.min.css";
import Breadcrumbs from "../Breadcrumbs";
import EnquiryButton from "../common/EnquiryButton";

function ProductDetail() {
  const images = [img1, img2, img3];
  const ROTATE_MS = 2000;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mainImage, setMainImage] = useState(images[0]);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState("Description");
  const [downloadFiles, setDownloadFiles] = useState({
    catalogue: [
      {
        title: '114_Oval Gear Flow Meter- Catalogue',
        path: '/documents/114_Oval Gear Flow Meter.pdf',
        size: 'Loading...' // Initial state for size
      }
    ],
    manual: [
      {
        title: 'OVAL GEAR FLOW METER- Manual',
        path: '/documents/OVAL GEAR FLOW METER.pdf',
        size: 'Loading...'
      }
      
    ]
  });

  // Helper function to format bytes into KB/MB/GB
  const formatBytes = (bytes, decimals = 2) => {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  };

  useEffect(() => {
    const fetchAllFileSizes = async () => {
      // Create a new state object to avoid direct mutation
      const newDownloadFiles = JSON.parse(JSON.stringify(downloadFiles));
      
      // A function to fetch and update the size for a single file
      const fetchSize = async (file) => {
        try {
          const response = await fetch(file.path, { method: "HEAD" });
          if (response.ok) {
            const size = response.headers.get('content-length');
            file.size = size ? formatBytes(size) : 'N/A';
          } else {
            file.size = 'N/A';
          }
        } catch (error) {
          console.error(`Failed to fetch size for ${file.path}:`, error);
          file.size = 'N/A';
        }
      };

      // Create an array of all fetch promises
      const promises = [
        ...newDownloadFiles.catalogue.map(fetchSize),
        ...newDownloadFiles.manual.map(fetchSize)
      ];

      // Wait for all fetches to complete
      await Promise.all(promises);

      // Update the state once with all the new sizes
      setDownloadFiles(newDownloadFiles);
    };

    fetchAllFileSizes();
  }, []); // Empty dependency array to run only once


  const tabContentRef = useRef(null);
  const imgWrapperRef = useRef(null);

  useEffect(() => {
    if (tabContentRef.current) {
      tabContentRef.current.classList.remove("fade-in");
      void tabContentRef.current.offsetWidth;
      tabContentRef.current.classList.add("fade-in");
    }
  }, [activeTab]);

  useEffect(() => {
    if (imgWrapperRef.current) {
      imgWrapperRef.current.classList.remove("img-fade-in");
      void imgWrapperRef.current.offsetWidth;
      imgWrapperRef.current.classList.add("img-fade-in");
    }
  }, [mainImage]);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % images.length;
        setMainImage(images[next]);
        return next;
      });
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [isPaused, images, ROTATE_MS]);

  const handleThumbClick = (img, idx) => {
    setMainImage(img);
    setCurrentIndex(idx);
  };

  const relatedProducts = [
    { img: related1, title: "Contoil / RPD Flow Meter", link: "/product-detail/detail11" },
    { img: related2, title: "OFZ Micro Stream Flow Sensor", link: "/product-detail/detail13" },
    { img: related3, title: "Metal Tube Rotameter", link: "/product-detail/detail24" },
    { img: related4, title: "Acrylic / Glass Tube Rotameter", link: "/product-detail/detail25" },
  ];

  return (
    <div className="text-dark">
      {/* <Breadcrumbs/> */}
      <div className="container py-5">
        <div className="row">
          {/* LEFT: images */}
          <div className="col-lg-6 d-flex flex-column align-items-center m">
            <div
              className="border mb-2 p-2 rounded shadow-sm position-relative overflow-hidden main-image-wrapper"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div ref={imgWrapperRef} className="img-canvas img-fade-in">
                <img src={mainImage} alt="Oval Gear Oil Flow Meter (OGM)" className="main-image mt-2" fetchPriority="high" />
              </div>
            </div>

            <div className="d-flex gap-2 gap-md-3 flex-wrap justify-content-center mt-3">
              {images.map((img, i) => (
                <div key={i} className="d-flex flex-column align-items-center mb-2">
                  <img
                    src={img}
                    alt={`Oval Gear Oil Flow Meter (OGM) – view ${i + 1}`}
                    onClick={() => handleThumbClick(img, i)}
                    className="img-thumbnail"
                    style={{
                      width: "50px",
                      height: "50px",
                      maxWidth: "60px",
                      maxHeight: "60px",
                      cursor: "pointer",
                      objectFit: "cover",
                      border: mainImage === img ? "2px solid #000" : "1px solid #ddd",
                      borderRadius: "0px",
                    }}
                  />
                  <div
                    style={{
                      height: "3px",
                      width: "60%",
                      backgroundColor: mainImage === img ? "#ffcc00" : "transparent",
                      marginTop: "3px",
                      borderRadius: "2px",
                    }}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: copy */}
         <div className="col-lg-6 product-detail-right">
            <p className="text-muted">    <p className="text-muted">Positive Displacement Oil Meters</p></p>
            <h1 className="tw-text-3xl tw-font-semibold">Oval Gear Oil Flow Meter (OGM)</h1>
            
            {/* Reverted to original Bootstrap-style list with your Icon class */}
            <ul className="list-unstyled mt-3">
              <li className="mb-2 list-item-with-icon"> {/* Added a helper class for consistent styling */}
                <span> 
                  <img 
                    src={arrowIcon} 
                    alt="" 
                    className="Icon" // Your original class name
                  /> 
                </span>
Oval Gear Flow Meter – For Oil, Solvents, Alcohols, Chemicals & Viscous Liquids.</li>
              <li className="mb-2 list-item-with-icon"> {/* Added a helper class for consistent styling */}
                <span> 
                  <img 
                    src={arrowIcon} 
                    alt="" 
                    className="Icon" // Your original class name
                  /> 
                </span>
Built for tough environments with multiple material and output options.</li>
<li className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-mt-2"> 
                <span>
                  <img
                    src={tempsens}
                    alt="tempsens"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                 <span>
                  <img
                    src={realtime}
                    alt="realtime"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                <span>
                  <img
                    src={pulse}
                    alt="pulse"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={ip66}
                    alt="ip66"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={highpt}
                    alt="highpt"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={legalcom}
                    alt="legalcom"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={marine}
                    alt="marine"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={dnvgl}
                    alt="dnvgl"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={ccs}
                    alt="ccs"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={iso}
                    alt="iso"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={iacs}
                    alt="iacs"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                                 



              </li>

            </ul>
            
            <EnquiryButton/>
          </div>
        </div>
          {/* Sticky tabs */}
        <div className="container sticky-top bg-white shadow-sm" style={{ top: "0px", zIndex: 1020 }}>
        <ul className="nav nav-tabs border-0 justify-content-center flex-wrap">
          {["Description", "Features", "Technical data", "Downloads"].map((tab) => (
            <li className="nav-item" key={tab}>
              <button
                className={`nav-link ${activeTab === tab ? "active-tab" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </div>
      </div>

    
      

      {/* Tab content */}
      <div className="container">
        <div ref={tabContentRef} className="p-4 border shadow-sm bg-white fade-in">
          <div hidden={activeTab !== "Description"}><div className="row">
              <div className="col-md-6">
<p> The <b>IOTAFLOW Oval Gear Flow Meter</b> is a high-precision <b>positive displacement flow meter</b> engineered for the accurate measurement of <b>viscous, non-conductive, flammable, and high-value liquids</b>, including <b>solvents, alcohols, oils, and chemicals</b>. Built with dual oval gear rotors, the meter provides <b>direct volumetric flow measurement</b>, unaffected by changes in fluid conductivity, temperature, or pulsation. Manufactured by <b>IOTAFLOW Systems Pvt. Ltd.</b>, this robust flow meter is ideal for <b>batching, dosing, transfer, and process control</b> across a wide range of industrial applications. With available sizes from <b>DN10 to DN200</b>, it offers repeatable accuracy of up to <b>±0.2%</b>, supports a wide viscosity range up to <b>5,000 cP</b>, and handles pressures up to <b>6.4 MPa</b>. </p>
<p>The meter is supplied with flanged connections to <b>PN16–PN64</b> or <b>ANSI Class 150/300</b>. Match the meter's flange rating to your pipeline's pressure and temperature; this <a href="https://remaxforge.com/blogs/flange-pressure-class-guide/" target="_blank" rel="noopener">flange pressure class guide</a> explains how to choose the right class.</p>

          {/* Responsive Decorative Separator Line */}
          <div style={{
            height: '4px',
            width: '100%',
            maxWidth: '700px',
            background: 'linear-gradient(to right, #eaff00, #ffcc00)',
            margin: '2rem auto'
          }} />
          <p><b>Applications </b></p>
<ul> <li>The IOTAFLOW Oval Gear Flow Meter is ideal for <b>high-accuracy measurement of viscous, non-conductive, flammable, and high-value fluids</b>, including those used in:</li> <ul> <li><b>Oil metering</b> – diesel, heavy oil, light oil, lubrication systems</li> <li><b>Solvent and alcohol measurement</b> in pharmaceutical, distilleries, and chemical industries</li> <li><b>Paints, adhesives, and resins</b> in packaging and industrial coating</li> <li><b>Chemical dosing and batching</b> systems</li> <li><b>DEF/AdBlue</b> and non-conductive fluid applications</li> <li><b>Food-grade viscous liquid metering</b></li> <li><b>Heat transfer and hydraulic fluids</b> in OEM machinery and skids</li> <li><b>Explosion-prone or Ex-proof zones</b> needing positive displacement metering</li> </ul> </ul>

                      </div>
                    </div></div>

                  <div hidden={activeTab !== "Features"}><div className="row">
                      {/* Left Column */}
                      <div className="col-md-6 column-separator">
                        <ul className="list-unstyled feature-list-spaced">
                      


  <li>Positive displacement <strong>oval gear technology</strong> – unaffected by fluid conductivity</li>
  <li><strong>Direct volumetric measurement</strong> – no flow conditioning or straight pipe required</li>
  <li>Accuracy levels up to <strong>±0.2%</strong> with high repeatability</li>
  <li>Wide <strong>viscosity range compatibility</strong>: 2 to 5,000 cP (including heavy oil, resin, adhesives)</li>
  <li>Flow rate range from <strong>0.04 to 340 m³/h</strong> (size-dependent)</li>
  <li>Suitable for <strong>temperature ranges from -20°C to +280°C</strong></li>
  <li>Pressure handling up to <strong>6.4 MPa</strong> (64 bar)</li>
</ul>




                      </div>
                      {/* Right Column */}
                      <div className="col-md-6">
                        <ul className="list-unstyled feature-list-spaced">
  <li><strong>Material options</strong>: Cast Iron, Cast Steel, SS304, SS316</li>
  <li>Sizes available from <strong>DN10 to DN200</strong></li>
  <li>Compatible with <strong>pulse output, 4–20 mA, RS485, and batching controllers</strong></li>
  <li>Optional display units: <strong>Mechanical, Digital Totalizer, Rate + Total, MCU Controller</strong></li>
  <li>Enclosure ratings: <strong>IP65, IP67, IP68, with NEMA 4X and Ex-Proof options</strong></li>
  <li>Complies with <strong>CGWA guidelines</strong> for groundwater flow reporting</li>
  <li>Flanged connections as per <strong>PN16, PN25, PN40, PN64</strong> or <strong>ANSI #150/300</strong> standards</li>
</ul>
                      </div>
                    </div></div>

          <div hidden={activeTab !== "Technical data"}><table className="tech-specs-table">
<thead>
    <tr>
      <th><b>Parameter</b></th>
      <th>Specification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Pipe Size Range</b></td>
      <td>DN10 to DN200</td>
    </tr>
    <tr>
      <td><b>Application Type</b></td>
      <td>High temperature and high viscosity fluid measurement</td>
    </tr>
    <tr>
      <td><b>Accuracy</b></td>
      <td>±0.5% (standard) or ±0.2% (high-precision option)</td>
    </tr>
    <tr>
      <td><b>Viscosity Handling</b></td>
      <td>Up to 5,000 cP (centipoise)</td>
    </tr>
    <tr>
      <td><b>Flow Range</b></td>
      <td>0.04 to 340 m³/h (18 to 37,396 GPM)</td>
    </tr>
    <tr>
      <td><b>Working Temperature Range</b></td>
      <td>-20°C to +280°C</td>
    </tr>
    <tr>
      <td><b>Material Options</b></td>
      <td>Cast Iron, Cast Steel, SS304, SS316 (based on application)</td>
    </tr>
    <tr>
      <td><b>Display / Control Options</b></td>
      <td>LCD Totalizer, Local Transmitter, MCU-based Flow Controller</td>
    </tr>
    <tr>
      <td><b>Output Signals</b></td>
      <td>Pulse, 4–20 mA, RS485 Modbus (optional)</td>
    </tr>
    <tr>
      <td><b>Mounting Orientation</b></td>
      <td>Horizontal or vertical; no upstream/downstream pipe length required</td>
    </tr>
    <tr>
      <td><b>Enclosure Protection</b></td>
      <td>IP65, IP67, IP68; Flameproof/Ex-Proof options available</td>
    </tr>
  </tbody>
</table></div>      

          <div hidden={activeTab !== "Downloads"}><div className="row">
              {/* Catalogue Column */}
              <div className="col-md-6">
                <h2 className="download-heading h4">Catalogue</h2>
                {downloadFiles.catalogue.map((file, index) => (
                  <a key={`catalogue-${index}`} href={file.path} download className="download-item">
                    <FaRegFilePdf className="pdf-icon-fa" />
                    <div className="download-info">
                      <span className="download-title">{file.title}</span>
                      <span className="download-size">(PDF) {file.size}</span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Manual Column */}
              <div className="col-md-6">
                <h2 className="download-heading h4">Manual</h2>
                {downloadFiles.manual.map((file, index) => (
                  <a key={`manual-${index}`} href={file.path} download className="download-item">
                    <FaRegFilePdf className="pdf-icon-fa" />
                    <div className="download-info">
                      <span className="download-title">{file.title}</span>
                      <span className="download-size">(PDF) {file.size}</span>
                    </div>
                  </a>
                ))}
    </div>
  </div></div>
        </div>
      </div>

      {/* Related Products */}
      <div style={{ backgroundColor: "#f6f8fc" }} className="py-5">
        <div className="container">
          <h2 className="h5 fw-semibold text-center mb-4">YOU MAY ALSO BE INTERESTED IN</h2>
          <div className="row justify-content-center">
            {relatedProducts.map((product, idx) => (
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 mb-4 text-center" key={idx}>
                <Link to={product.link} className="text-decoration-none text-dark">
                  <div
                    className="p-3 shadow-sm d-flex align-items-center justify-content-center mx-auto hover-scale"
                    style={{
                      backgroundColor: "#fff",
                      width: "100%",
                      maxWidth: "180px",
                      aspectRatio: "1/1",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                    }}
                  >
                    <img
                      src={product.img}
                      alt={product.title}
                      loading="lazy"
                      decoding="async"
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                  <p className="fw-semibold mt-2" style={{ fontSize: "14px" }}>{product.title}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Styles */}
      <style >{`
        .fade-in {
          animation: fadeIn 0.2s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .main-image-wrapper {
          width: 100%;
          max-width: 400px;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
        }



        .main-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .img-canvas { width: 100%; height: 100%; }
        .img-fade-in { opacity: 0; transition: opacity 0.4s ease; }
        .img-fade-in { opacity: 1; }

        .nav-tabs .nav-link {
          color: black;
          border: none;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          background-color: white;
          white-space: nowrap;      /* Add this line */
          padding: 1rem 1.2rem;     /* Add this line */
        }
          .sticky-top .nav-tabs .nav-item {
          flex-grow: 0;
        }

        .nav-tabs .nav-link:hover { background-color: #ffcc00; color: black; }
        .nav-tabs .nav-link.active-tab { border-bottom: 3px solid #ffcc00; color: black; background-color: white; }

        .hover-scale { transition: transform 0.3s ease; }
        .hover-scale:hover { transform: scale(1.05); }

        .btn-enquiry {
          position: relative;
          overflow: hidden;
          background-color:  #ffcc00;
          
          padding: 8px 20px;
            color:black;
          cursor: pointer;
        }

      

        .btn-enquiry::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: black;
          
          transform: translateX(-100%);
          z-index: 1;
        }

        .btn-enquiry:hover::before { animation: slideInLeft 0.4s ease forwards; }
        .btn-enquiry:not(:hover)::before { animation: slideOutRight 0.4s ease forwards; }

        @keyframes slideInLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes slideOutRight { from { transform: translateX(0); } to { transform: translateX(100%); } }

        .btn-enquiry span { position: relative; z-index: 2; transition: color 0.4s ease; }
        .btn-enquiry:hover span { color: white; }
        
        /* CSS for the image (Icon class) */
        .list-item-with-icon { /* Helper class to manage flex display for the list item */
          display: flex;
          align-items: center; /* Vertically aligns icon and text */
        }

        /* Specific styles for your .Icon class */
        .Icon {
          width: 2rem !important;
          height: 2rem !important;
          margin-right: 0.75rem; /* Adds space between the icon and the text */
          /*
            IMPORTANT: The 'color' property below will only work if arrowIcon
            is an SVG that uses 'fill="currentColor"' or 'stroke="currentColor"'.
            For PNG/JPG, you need to use CSS 'filter' or edit the image directly.
          */
          color: #ffcc00; 
        }

        .feature-list-spaced li {
          margin-bottom: 1rem; /* Adjust this value to increase or decrease spacing */
        }

        .column-separator {
          border-right: 2.5px solid #ffcc00; /* Yellow theme color */
          padding-right: 1rem; /* Adds some space between the text and the line */
        }

        .tech-specs-table {
          width: 100%;
          border-collapse: collapse; /* Removes double borders */
          margin-top: 1rem;
        }

        .tech-specs-table td {
          padding: 1rem 0.75rem; /* Adds vertical and horizontal spacing inside cells */
          border-bottom: 1px solid #eee; /* Light gray line between rows */
        }

        /* Style for the left column (the bolded titles) */
        .tech-specs-table td:first-child {
          border-right: 2px solid #ffcc00; /* Yellow vertical line */
          padding-right: 1rem; /* Extra space next to the yellow line */
          width: 35%; /* Gives the first column a consistent width */
        }

        .download-heading {
          font-size: 1.5rem;
          font-weight: 600;
          border-bottom: 1px solid #eee;
          padding-bottom: 0.5rem;
          margin-bottom: 1rem;
        }

        .download-item {
          display: flex;
          align-items: center;
          text-decoration: none;
          color: inherit;
          margin-bottom: 1rem;
          padding: 0.5rem;
          border-radius: 4px;
          transition: background-color 0.2s ease-in-out;
        }

        .download-item:hover {
          background-color: #f8f9fa; /* A light background color on hover */
        }

        .pdf-icon {
          background-color: #ffcc00; /* Yellow theme color */
          color: #fff;
          font-weight: bold;
          font-size: 0.8rem;
          padding: 0.8rem 0.6rem;
          border-radius: 4px;
          margin-right: 1rem;
          text-align: center;
        }

        .download-info {
          display: flex;
          flex-direction: column;
        }

        .download-title {
          font-weight: 600;
        }

        .download-size {
          font-size: 0.9rem;
          color: #6c757d; /* Muted text color */
        }

        .pdf-icon-fa {
          color: #ffcc00; /* Yellow theme color */
          font-size: 2.5rem; /* Adjust size as needed */
          margin-right: 1rem;
        }

        @media (max-width: 991px) {
          .main-image-wrapper { height: auto; max-width: 100%; }
          .nav-tabs .nav-link { font-size: 14px; padding: 0.5rem 0.75rem; }
        }
        @media (max-width: 767px) {
          .nav-tabs { flex-wrap: wrap; justify-content: flex-start;}
        }
      `}</style>
    </div>
  );
}

export default ProductDetail;