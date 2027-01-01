import React from "react";
import { Link } from "react-router-dom";
import "../ProductDetailCustom.css";

import img1 from "../../images/d17a.webp";
import img2 from "../../images/d17b.webp";
import img3 from "../../images/d17c.webp";

import related1 from "../../images/d1a.webp";
import related2 from "../../images/d3a.webp";
import related3 from "../../images/d4a.webp";
import related4 from "../../images/d5a.webp";

//icons to be added
import mbusimg from "../../images/m bus.webp";
import ce from "../../images/CE.webp";
import MID from "../../images/MID Certified.webp";
import rohs from "../../images/Rohs compliant.webp";

import "bootstrap/dist/css/bootstrap.min.css";
import EnquiryButton from "../common/EnquiryButton";
import ProductGallery from "../common/ProductGallery";
import { Blocks, CopyJsonLd, CopySections, parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/btuMeter";

const copy = parseCopy(text);

function ProductDetail() {
  const images = [img1, img2, img3];


  const relatedProducts = [
    { img: related1, title: "Ultrimis™ Domestic Ultrasonic Water Meter ", link: "/product" },
    { img: related2, title: "Intrusive Ultrasonic UF 1500 Series Flow Meter (1 - 4 channels)", link: "/product-detail/detail3" },
    { img: related3, title: "Clamp-On Fixed Ultrasonic UF 1500 Series Flow Meter", link: "/product-detail/detail4" },
    { img: related4, title: "Clamp-On Portable Ultrasonic PF 222/333 Flow Meter", link: "/product-detail/detail5" },
  ];

  return (
    <div className="text-dark">
      <div className="container py-5">
        <div className="row">
          <ProductGallery id="detail17" images={images} />

          {/* RIGHT: copy */}
         <div className="col-lg-6 product-detail-right">
            <p className="text-muted">Ultrasonic Flow Meter</p>
            <h1 className="tw-text-3xl tw-font-semibold">{copy.h1}</h1>

            <div className="tw-mt-4 tw-leading-relaxed">
              <Blocks blocks={copy.intro} />
            </div>
            <ul className="list-unstyled mt-3">
              <li className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-mt-2"> 
                <span>
                  <img
                    src={mbusimg}
                    alt="Wireless M-Bus"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                 <span>
                  <img
                    src={ce}
                    alt="CE mark"
                    className="Icon" // Your original class name
                  /> 
                </span> 
                <span>
                  <img
                    src={MID}
                    alt="MID certification mark"
                    className="Icon" // Your original class name
                  /> 
                </span>  
                <span>
                  <img
                    src={rohs}
                    alt="RoHS compliant"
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
        <CopySections copy={copy} />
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

        @media (max-width: 991px) {
          .main-image-wrapper { height: auto; max-width: 100%; }
        }
      `}</style>
    </div>
  );
}

export default ProductDetail;