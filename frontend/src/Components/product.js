import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./ProductDetailCustom.css";

// for pdf icon
import { FaRegFilePdf } from "react-icons/fa6";

import img1 from "../images/d1a.webp";
import img2 from "../images/d1b.webp";
import img3 from "../images/d1c.webp";
import img4 from "../images/d1d.webp";

import related1 from "../images/d2a.webp";
import related2 from "../images/d3a.webp";
import related3 from "../images/d4a.webp";
import related4 from "../images/d5a.webp";

//icons to be added
import NFCsymbol from "../images/NFC.webp";
import LoraWANimg from "../images/Lora wan.webp";
import mbusimg from "../images/m bus.webp";
import ce from "../images/CE.webp";
import Wsonic from "../images/W Sonic technology.webp";

import "bootstrap/dist/css/bootstrap.min.css";
import EnquiryButton from "./common/EnquiryButton";
import { Blocks, CopyHeading, CopyJsonLd, CopySections, parseCopy } from "./common/PageCopy";
import text from "../data/pageCopy/ultrimis";

const copy = parseCopy(text);
const titles = Object.keys(copy.sections);
const beforeDownloads = titles.slice(0, titles.indexOf("Downloads"));
const afterDownloads = titles.slice(titles.indexOf("Downloads") + 1);

function ProductDetail() {
  const images = [img1, img2, img3,img4];
  const ROTATE_MS = 2000;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mainImage, setMainImage] = useState(images[0]);
  const [isPaused, setIsPaused] = useState(false);
  const [downloadFiles, setDownloadFiles] = useState(() => [
    { path: "/documents/Ultrimis Ultrasonic Water Meter.pdf", title: copy.sections.Downloads[1].items[0], size: "Loading..." },
    { path: "/documents/Ultrimis-manual.pdf", title: copy.sections.Downloads[1].items[1], size: "Loading..." },
  ]);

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

      // Wait for all fetches to complete
      await Promise.all(newDownloadFiles.map(fetchSize));

      // Update the state once with all the new sizes
      setDownloadFiles(newDownloadFiles);
    };

    fetchAllFileSizes();
  }, []); // Empty dependency array to run only once


  const imgWrapperRef = useRef(null);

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
    { img: related1, title: "Inline Ultrasonic ROBUST Series Flow Meter", link: "/product-detail/detail2" },
    { img: related2, title: "Intrusive Ultrasonic UF 1500 Series Flow Meter (1 - 4 channels)", link: "/product-detail/detail3" },
    { img: related3, title: "Clamp-On Fixed Ultrasonic UF 1500 Series Flow Meter", link: "/product-detail/detail4" },
    { img: related4, title: "Clamp-On Portable Ultrasonic PF 222/333 Flow Meter", link: "/product-detail/detail5" },
  ];

  return (
    <div className="text-dark">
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
                <img src={mainImage} alt="Ultrimis™ Domestic Ultrasonic Water Meter" className="main-image mt-2" />
              </div>
            </div>

            <div className="d-flex gap-2 gap-md-3 flex-wrap justify-content-center mt-3">
              {images.map((img, i) => (
                <div key={i} className="d-flex flex-column align-items-center mb-2">
                  <img
                    src={img}
                    alt={`Ultrimis™ Domestic Ultrasonic Water Meter – view ${i + 1}`}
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
            <h1 className="tw-text-3xl tw-font-semibold">{copy.h1}</h1>

            <div className="tw-mt-4 tw-leading-relaxed">
              <Blocks blocks={copy.intro} />
            </div>
            <ul className="list-unstyled mt-3">
              <li className="tw-flex tw-items-center tw-gap-2 tw-mt-2"> 
                <span>
                  <img
                    src={NFCsymbol}
                    alt="NFC"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                 <span>
                  <img
                    src={LoraWANimg}
                    alt="LoRaWAN"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                <span>
                  <img
                    src={mbusimg}
                    alt="M-Bus"
                    className="Icon" // Your original class name
                  /> 
                </span>                 
                <span>
                  <img
                    src={ce}
                    alt="CE"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                <span>
                  <img
                    src={Wsonic}
                    alt="W-Sonic Technology"
                    className="Icon" // Your original class name
                  /> 
                </span> 


              </li>
            </ul>
            
            <EnquiryButton/>
          </div>
        </div>
      </div>

      <div className="container tw-pb-12">
        <CopySections copy={copy} titles={beforeDownloads} />

        <section className="tw-mb-10 tw-leading-relaxed tw-text-gray-700">
          <CopyHeading>Downloads</CopyHeading>
          <Blocks blocks={copy.sections.Downloads.slice(0, 1)} />
          <div className="row">
            {downloadFiles.map((file) => (
              <div className="col-md-6" key={file.path}>
                <a href={file.path} download className="download-item">
                  <FaRegFilePdf className="pdf-icon-fa" />
                  <div className="download-info">
                    <span className="download-title">{file.title}</span>
                    <span className="download-size">(PDF) {file.size}</span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </section>

        <CopySections copy={copy} titles={afterDownloads} />
        <CopyJsonLd copy={copy} />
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
      <style>{`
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
        }
      `}</style>
    </div>
  );
}

export default ProductDetail;