import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../ProductDetailCustom.css";

// for pdf icon
import { FaRegFilePdf } from "react-icons/fa6";



import img1 from "../../images/glass-tube-rotameter-splash.webp";
import img2 from "../../images/glass-tube-rotameter-front.webp";
import img3 from "../../images/acrylic-rotameter-front.webp";
import img4 from "../../images/acrylic-rotameter-side.webp";



import related1 from "../../images/d24a.webp";
import related2 from "../../images/d13a.webp";
import related3 from "../../images/d11a.webp";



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








import "bootstrap/dist/css/bootstrap.min.css";
import Breadcrumbs from "../Breadcrumbs";
import EnquiryButton from "../common/EnquiryButton";

function ProductDetail() {
  const images = [img1, img2, img3,img4];
  const ROTATE_MS = 2000;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mainImage, setMainImage] = useState(images[0]);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState("Description");
  const [downloadFiles, setDownloadFiles] = useState({
    catalogue: [
      {
        title: 'Glass Tube Rotameter - Catalogue',
        path: '/documents/117_GLASS TUBE  ROTAMETER.pdf',
        size: 'Loading...' // Initial state for size
      }
    ],
    manual: [

      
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
    { img: related1, title: "Metal Tube Rotameter", link: "/product-detail/detail24" },
    { img: related2, title: "OFZ Micro Stream Flow Sensor", link: "/product-detail/detail13" },
        { img: related3, title: "Contoil / RPD Flow Meter", link: "/product-detail/detail11" }
    // { img: related3, title: "Clamp-ON (Fixed) ULTRASONIC UF 1500 Series", link: "/product-detail/detail4" },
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
                <img src={mainImage} alt="Acrylic / Glass Tube Rotameter (Variable Area Flow Meter)" className="main-image mt-2" fetchPriority="high" />
              </div>
            </div>

            <div className="d-flex gap-2 gap-md-3 flex-wrap justify-content-center mt-3">
              {images.map((img, i) => (
                <div key={i} className="d-flex flex-column align-items-center mb-2">
                  <img
                    src={img}
                    alt={`Acrylic / Glass Tube Rotameter (Variable Area Flow Meter) – view ${i + 1}`}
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
            <p className="text-muted">Rotameters (Universal)</p>
            <h1 className="tw-text-3xl tw-font-semibold">Acrylic / Glass Tube Rotameter (Variable Area Flow Meter)</h1>
            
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
IOTAFLOW Acrylic & Glass Tube Rotameters – Reliable Variable Area Flow Meters.</li>
              <li className="mb-2 list-item-with-icon"> {/* Added a helper class for consistent styling */}
                <span> 
                  <img 
                    src={arrowIcon} 
                    alt="" 
                    className="Icon" // Your original class name
                  /> 
                </span>
IOTAFLOW acrylic & glass tube rotameters for accurate liquid, gas, and steam flow measurement.</li>
              <li className="mb-2 list-item-with-icon"> {/* Added a helper class for consistent styling */}
                <span> 
                  <img 
                    src={arrowIcon} 
                    alt="" 
                    className="Icon" // Your original class name
                  /> 
                </span>
 Durable, precise, and ideal for industrial applications.</li>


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
The <b>IOTAFLOW Acrylic & Glass Tube Rotameter Series</b> offers precise, reliable, and cost-effective variable area flow measurement for liquids, gases, and steam across diverse industries.<br/>
Our <b>Acrylic Body Rotameters</b> feature a crystal-clear, impact-resistant body with engraved scale, ideal for easy visual monitoring in water treatment, compressed air, and light chemical applications.<br/>
The <b>Glass Tube Rotameters</b> are built with high-precision borosilicate glass tubes, delivering excellent chemical resistance and accuracy even in demanding process conditions.<br/>
Available with multiple connection types, materials, and optional accessories like flow switches and transmitters, these rotameters are perfect for <b>process monitoring, industrial utilities, and OEM integration</b>.<br/>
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
<p><b>Acrylic Tube Rotameters</b><br/></p>
<b>• Water & Wastewater Treatment</b> — Visual monitoring of raw water, RO feed water, ETP dosing chemicals, and filtration flows<br/>
<b>• Compressed Air & Gas Lines</b> — Air flow measurement in industrial utilities, HVAC, and pneumatic systems<br/>
<b>• Light Chemical Processing</b> — Suitable for acids, alkalis, and non-corrosive chemicals at low temperatures<br/>
<b>• Food & Beverage</b> — Syrups, soft drink bottling, dairy water monitoring, and CIP system flows<br/>
<b>• Irrigation & Agriculture</b> — Fertigation system dosing, greenhouse water supply monitoring<br/>
<b>• Laboratory & Pilot Plants</b> — Flow control for small-scale chemical, pharma, and academic research setups<br/>
<br/>
<p><b>Glass Tube Rotameters</b><br/></p>
<b>• Chemical & Petrochemical Plants</b> — Acids, solvents, alkalis, hydrocarbons, and process fluids in corrosive environments<br/>
<b>• Oil & Gas Industry</b> — Hydrocarbon liquids, fuel oils, LPG vapors, and refinery process streams<br/>
<b>• Pharmaceutical Manufacturing</b> — Solvent handling, purified water, clean gases in GMP-compliant facilities<br/>
<b>• Power Plants & Utilities</b> — Boiler feed water, steam lines, and cooling water circuits<br/>
<b>• Food & Beverage Processing</b> — Process liquids, edible oils, flavor dosing in high-temperature operations<br/>
<b>• High-Temperature & High-Pressure Applications</b> — Measurement of process media up to 200°C and 20 kg/cm²<br/>
</p>

                      </div>
                    </div></div>

                  <div hidden={activeTab !== "Features"}><div className="row">
                      {/* Left Column */}
                      <div className="col-md-6 column-separator">
                        <ul className="list-unstyled feature-list-spaced">
                      


  <li>
    <strong>Wide Application Range</strong> – Suitable for liquids, gases, steam, chemicals, oils, and water
  </li>
  <li>
    <strong>High Accuracy</strong> – ±2–3% of full scale, repeatability of 0.5%, rangeability 10:1
  </li>
  <li>
    <strong>Robust Construction</strong> –
    <ul>
      <li><strong>Acrylic:</strong> Crystal-clear body for direct reading</li>
      <li><strong>Glass Tube:</strong> Borosilicate glass with stress-free mounting design</li>
    </ul>
  </li>
  <li>
    <strong>Material Options</strong> – SS316, SS304, PTFE, PVC, Monel, PP
  </li>
  <li>
    <strong>Pressure &amp; Temperature Capability</strong> –
    <ul>
      <li><strong>Acrylic:</strong> up to 60°C, 2–25 kg/cm²</li>
      <li><strong>Glass:</strong> up to 200°C, up to 20 kg/cm² (depending on model)</li>
    </ul>
  </li>
</ul>




                      </div>
                      {/* Right Column */}
                      <div className="col-md-6">
                        <ul className="list-unstyled feature-list-spaced">
  <li>
    <strong>Connection Types</strong> – Flanged, threaded, Tri-Clamp, sanitary
  </li>
  <li>
    <strong>Accessory Options</strong> – Hi/Low flow switches, steam jacket, 4–20 mA transmitter
  </li>
  <li>
    <strong>Maintenance-Friendly</strong> – Field-replaceable tubes (glass type) without disturbing end connections
  </li>
  <li>
    <strong>Customization Available</strong> – Scales, sizes, and connections tailored for OEM requirements
  </li>
</ul>

                      </div>
                    </div></div>

          <div hidden={activeTab !== "Technical data"}><table className="tech-specs-table">
  <thead>
    <tr>
      <th><b>Parameter</b></th>
      <th>Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Pipe Size Range</b></td>
      <td>DN6 to DN100</td>
    </tr>
    <tr>
      <td><b>Float Material</b></td>
      <td>PTFE / SS316 (corrosion-resistant)</td>
    </tr>
    <tr>
      <td><b>Compatible Media</b></td>
      <td>Air, water, oil, gas, and industrial solvents</td>
    </tr>
    <tr>
      <td><b>Mounting Options</b></td>
      <td>In-line or panel-mounted with integrated needle valve</td>
    </tr>
    <tr>
      <td><b>End Connection Type</b></td>
      <td>Screwed (BSP/NPT) or flanged (ANSI/DIN)</td>
    </tr>
    <tr>
      <td><b>Maximum Operating Temperature</b></td>
      <td>Up to 70°C</td>
    </tr>
    <tr>
      <td><b>Maximum Operating Pressure</b></td>
      <td>Up to 10 bar</td>
    </tr>
    <tr>
      <td><b>Measurement Accuracy</b></td>
      <td>Bottom-to-top flow direction: ±2% of full-scale deflection (FSD)</td>
    </tr>
    <tr>
      <td><b>Scale Marking</b></td>
      <td>Laser-engraved on meter body for long-term readability</td>
    </tr>
    <tr>
      <td><b>Flange Material Options</b></td>
      <td>PP, MS, SS304, SS316</td>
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