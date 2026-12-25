import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../ProductDetailCustom.css";

// for pdf icon
import { FaRegFilePdf } from "react-icons/fa6";



import img1 from "../../images/d13a.webp";
import img2 from "../../images/d13b.webp";
import img3 from "../../images/d13c.webp";

import related1 from "../../images/d12a.webp";
import related2 from "../../images/d11a.webp";
import related3 from "../../images/d25a.webp";
import related4 from "../../images/p5a.webp";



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
        title: 'Microstream Flowsensor- Catalogue',
        path: '/documents/Microstream Flowsensor.pdf',
        size: 'Loading...' // Initial state for size
      }
    ],
    manual: [
      {
        title: 'Micro Stream Flow Sensor OFZ Series User- Manual',
        path: '/documents/Micro Stream Flow Sensor OFZ Series User Manual.pdf',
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
    { img: related1, title: "Oval Gear Oil Flow Meter", link: "/product-detail/detail12" },
    { img: related2, title: "Contoil / RPD Flow Meter", link: "/product-detail/detail11" },
    { img: related3, title: "Acrylic / Glass Tube Rotameter", link: "/product-detail/detail25" },
    // { img: related4, title: "Clamp-ON (Portable) ULTRASONIC PF 222/333", link: "/product-detail/detail5" },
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
                <img src={mainImage} alt="OFZ Micro Stream Flow Sensor" className="main-image mt-2" fetchPriority="high" />
              </div>
            </div>

            <div className="d-flex gap-2 gap-md-3 flex-wrap justify-content-center mt-3">
              {images.map((img, i) => (
                <div key={i} className="d-flex flex-column align-items-center mb-2">
                  <img
                    src={img}
                    alt={`OFZ Micro Stream Flow Sensor – view ${i + 1}`}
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
            <p className="text-muted">Ultrasonic Flow Meter</p>
            <h1 className="tw-text-3xl tw-font-semibold">OFZ Micro Stream Flow Sensor</h1>
            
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
OF-Z Microstream Flow Sensor – Oval Gear Sensor for Oil & AdBlue | Aichi Tokei Japan.</li>
              <li className="mb-2 list-item-with-icon"> {/* Added a helper class for consistent styling */}
                <span> 
                  <img 
                    src={arrowIcon} 
                    alt="" 
                    className="Icon" // Your original class name
                  /> 
                </span>
AdBlue & oil flow sensor for Indian OEMs. Aichi OF-Z sensor by IOTAFLOW.</li>
              <li className="mb-2 list-item-with-icon"> {/* Added a helper class for consistent styling */}
                <span> 
                  <img 
                    src={arrowIcon} 
                    alt="" 
                    className="Icon" // Your original class name
                  /> 
                </span>
0.5–200 L/h range, ±0.5% accuracy, compact, easy to install.</li>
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
<p>
The <b>OF-Z Microstream Flow Sensor</b> from <b>Aichi Tokei Denki, Japan</b> is a compact, high-precision <b>oval gear flow sensor</b> designed for <b>low flow rate measurement</b> of viscous fluids such as <b>AdBlue, kerosene, heavy oil, and lubricants</b>.<br/>
It is ideal for applications requiring <b>excellent repeatability</b>, precise control, and reliable fluid dispensing in <b>industrial and automotive</b> environments.<br/>
<br/>
Built using Aichi’s micro-flow technology, the OF-Z delivers <b>accurate volumetric measurement</b> without being affected by fluid viscosity or pulsation.<br/>
Its simple mechanical structure ensures <b>long-term stability and easy installation</b>, even in narrow or confined spaces.<br/>
<br/>
As a channel partner in India, <b>IOTAFLOW Systems</b> brings this advanced Japanese technology to OEMs, industrial users, and process control engineers in India.<br/>
<br/>
</p>


          {/* Responsive Decorative Separator Line */}
          <div style={{
            height: '4px',
            width: '100%',
            maxWidth: '700px',
            background: 'linear-gradient(to right, #eaff00, #ffcc00)',
            margin: '2rem auto'
          }} />
<p>
<p><b>Applications</b><br/></p>
The <b>OF-Z Microstream Flow Sensor</b> is purpose-built for <b>microfluidic and precision liquid metering applications</b> across several industrial sectors.<br/>
Its strength lies in handling <b>viscous and low-viscosity fluids at very low flow rates</b>, making it perfect for:<br/>
<br/>
<b>AdBlue (DEF) dispensing systems</b> for automotive OEMs<br/>
<b>Fuel dosing systems</b> using kerosene, heavy oil, and diesel<br/>
<b>Lubrication systems</b> in industrial machinery<br/>
<b>Process control in chemical dosing</b> for additives and stabilizers<br/>
<b>Thermal power plant chemical injection</b><br/>
<b>Printing, textile, and packaging industries</b> requiring accurate liquid flow<br/>
<b>OEM manufacturing lines</b> needing embedded flow control sensors<br/>
<b>Low flow monitoring in skid-mounted systems</b><br/>
</p>


                      </div>
                    </div></div>

                  <div hidden={activeTab !== "Features"}><div className="row">
                      {/* Left Column */}
                      <div className="col-md-6 column-separator">
                        <ul className="list-unstyled feature-list-spaced">
                      


 <li>Compact and robust oval gear flow sensor for micro and low-flow applications</li>
  <li>High repeatability with ±0.5% accuracy for stable flow control</li>
  <li>Viscous fluid compatible – ideal for AdBlue, diesel exhaust fluid (DEF), kerosene, oils, and chemical additives</li>
  <li>No need for straight pipe runs – install in tight piping layouts</li>
  <li>Minimal pressure loss and excellent response to pulsating flows</li>
  <li>Wide flow range: as low as 0.5 L/h up to 200 L/h, depending on model</li>
  <li>Available in multiple connection sizes (Rc ¼, Rc ⅜)</li></ul>




                      </div>
                      {/* Right Column */}
                      <div className="col-md-6">
                        <ul className="list-unstyled feature-list-spaced">
  <li>Resistant to fluid temperature up to 80°C</li>
  <li>Simple mechanical structure – no power required for basic models</li>
  <li>Optional digital output models for remote monitoring or OEM integration</li>
  <li>Made in Japan – Aichi Tokei Denki precision quality</li>
  <li>Offered in India by IOTAFLOW Systems Pvt. Ltd.</li>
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
      <td>DN5 to DN10</td>
    </tr>
    <tr>
      <td><b>Connection Size</b></td>
      <td>R1/4" to R1/2" threaded</td>
    </tr>
    <tr>
      <td><b>Maximum Pressure</b></td>
      <td>5 bar</td>
    </tr>
    <tr>
      <td><b>Maximum Fluid Temperature</b></td>
      <td>70°C</td>
    </tr>
    <tr>
      <td><b>Output Signal</b></td>
      <td>Voltage pulses / Open collector (choose at ordering) with 0.5 m cable</td>
    </tr>
    <tr>
      <td><b>Pulse Value</b></td>
      <td>0.46 ml/pulse</td>
    </tr>
    <tr>
      <td><b>Applied Voltage Range</b></td>
      <td>3 to 24 VDC</td>
    </tr>
    <tr>
      <td><b>Power Consumption</b></td>
      <td>0.2 VA or less</td>
    </tr>
    <tr>
      <td><b>Material of Construction</b></td>
      <td>Case &amp; Rotor: PPS; Shaft: SS304; O-ring: NBR</td>
    </tr>
    <tr>
      <td><b>Installation Orientation</b></td>
      <td>Any (horizontal or vertical); no straight pipe length required</td>
    </tr>
    <tr>
      <td><b>Fluid Compatibility</b></td>
      <td>Urea (AdBlue/DEF), light oil, heavy oil, kerosene, cool/hot water, weak acid/alkali</td>
    </tr>
    <tr>
      <td><b>Country of Origin</b></td>
      <td>Japan</td>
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