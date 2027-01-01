import React from "react";
import { Link } from "react-router-dom";
import { FaRegFilePdf } from "react-icons/fa6";
import "bootstrap/dist/css/bootstrap.min.css";
import "../ProductDetailCustom.css";
import EnquiryButton from "./EnquiryButton";
import ProductGallery from "./ProductGallery";
import { Blocks, CopyHeading, CopyJsonLd, CopySections } from "./PageCopy";

// A product page whose text comes from src/data/pageCopy/: photos and introduction, then the
// sections of the text, with the PDF files under its "Downloads" heading.
// badges: [{ img, alt }], downloads: [{ path, title, size }], related: [{ img, title, link }]
export default function ProductCopyPage({ id, category, copy, images, badges = [], downloads, related }) {
  const titles = Object.keys(copy.sections);
  const split = titles.indexOf("Downloads");

  return (
    <div className="text-dark">
      <div className="container py-5">
        <div className="row">
          <ProductGallery id={id} images={images} />

          <div className="col-lg-6 product-detail-right">
            <p className="text-muted">{category}</p>
            <h1 className="tw-text-3xl tw-font-semibold">{copy.h1}</h1>
            <div className="tw-mt-4 tw-leading-relaxed">
              <Blocks blocks={copy.intro} />
            </div>
            {badges.length > 0 && (
              <div className="tw-mb-4 tw-mt-3 tw-flex tw-flex-wrap tw-items-center tw-gap-2">
                {badges.map(({ img, alt }) => <img key={alt} src={img} alt={alt} className="Icon" />)}
              </div>
            )}
            <EnquiryButton />
          </div>
        </div>
      </div>

      <div className="container tw-pb-12">
        <CopySections copy={copy} titles={titles.slice(0, split)} />

        <section className="tw-mb-10 tw-leading-relaxed tw-text-gray-700">
          <CopyHeading>Downloads</CopyHeading>
          <div className="row">
            {downloads.map((file) => (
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

        <CopySections copy={copy} titles={titles.slice(split + 1)} />
        <CopyJsonLd copy={copy} />
      </div>

      <div style={{ backgroundColor: "#f6f8fc" }} className="py-5">
        <div className="container">
          <h2 className="h5 fw-semibold text-center mb-4">YOU MAY ALSO BE INTERESTED IN</h2>
          <div className="row justify-content-center">
            {related.map((product) => (
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 mb-4 text-center" key={product.link}>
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
                      style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
                    />
                  </div>
                  <p className="fw-semibold mt-2" style={{ fontSize: "14px" }}>{product.title}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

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
        .main-image { width: 100%; height: 100%; object-fit: contain; }
        .img-canvas { width: 100%; height: 100%; }

        .hover-scale { transition: transform 0.3s ease; }
        .hover-scale:hover { transform: scale(1.05); }

        .btn-enquiry {
          position: relative;
          overflow: hidden;
          background-color: #ffcc00;
          padding: 8px 20px;
          color: black;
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

        .Icon { width: 2rem !important; height: 2rem !important; margin-right: 0.75rem; }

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
        .download-item:hover { background-color: #f8f9fa; }
        .download-info { display: flex; flex-direction: column; }
        .download-title { font-weight: 600; }
        .download-size { font-size: 0.9rem; color: #6c757d; }
        .pdf-icon-fa { color: #ffcc00; font-size: 2.5rem; margin-right: 1rem; flex-shrink: 0; }

        @media (max-width: 991px) {
          .main-image-wrapper { height: auto; max-width: 100%; }
        }
      `}</style>
    </div>
  );
}
