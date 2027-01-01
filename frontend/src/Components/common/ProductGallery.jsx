import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "./SEO";
import { JsonLd } from "./PageCopy";
import productPhotos from "../../data/productPhotos";

// Left column of the product pages: the changing main photo with its caption, and the small
// photos below it. The texts come from src/data/productPhotos.js.
export default function ProductGallery({ id, images, rotateMs = 2000 }) {
  const { pathname } = useLocation();
  const photos = productPhotos[id];
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % images.length), rotateMs);
    return () => clearInterval(timer);
  }, [isPaused, images.length, rotateMs]);

  return (
    <div className="col-lg-6 d-flex flex-column align-items-center">
      <figure className="w-100 mb-0 d-flex flex-column align-items-center">
        <div
          className="border mb-2 p-2 rounded shadow-sm position-relative overflow-hidden main-image-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="img-canvas">
            <img
              src={images[current]}
              alt={photos[current].alt}
              title={photos[current].title}
              className="main-image mt-2"
              fetchPriority="high"
            />
          </div>
        </div>
        <figcaption className="tw-px-2 tw-text-center tw-text-sm tw-text-gray-600">{photos[current].caption}</figcaption>
      </figure>

      <div className="d-flex gap-2 gap-md-3 flex-wrap justify-content-center mt-3">
        {images.map((img, i) => (
          <div key={img} className="d-flex flex-column align-items-center mb-2">
            <img
              src={img}
              alt={photos[i].alt}
              title={photos[i].title}
              onClick={() => setCurrent(i)}
              className="img-thumbnail"
              style={{
                width: "50px",
                height: "50px",
                maxWidth: "60px",
                maxHeight: "60px",
                cursor: "pointer",
                objectFit: "cover",
                border: current === i ? "2px solid #000" : "1px solid #ddd",
                borderRadius: "0px",
              }}
            />
            <div
              style={{
                height: "3px",
                width: "60%",
                backgroundColor: current === i ? "#ffcc00" : "transparent",
                marginTop: "3px",
                borderRadius: "2px",
              }}
            />
          </div>
        ))}
      </div>

      <JsonLd
        data={{
          "@type": "WebPage",
          "@id": `${SITE_URL}${pathname}#webpage`,
          url: `${SITE_URL}${pathname}`,
          image: images.map((img, i) => ({
            "@type": "ImageObject",
            contentUrl: `${SITE_URL}${img}`,
            url: `${SITE_URL}${img}`,
            name: photos[i].title,
            caption: photos[i].caption,
            description: photos[i].alt,
          })),
        }}
      />
    </div>
  );
}
