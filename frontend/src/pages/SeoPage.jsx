import React, { useEffect, useState, useCallback, use } from "react";
import { hasCity, getCity, loadCity, cityAliases } from "../data/cityLoaders";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import SEO from "../Components/common/SEO";
import NotFound from "./NotFound";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Row, Col, Carousel, Button, Accordion, useAccordionButton, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import EnquiryButton from '../Components/common/EnquiryButton';
import { findRegion } from '../data/marketAreas';

// ====================================================================
// 🟢 IMAGE PLACEHOLDERS (Replace these with your real imports)
// ====================================================================
import slide1 from "../images/flow-meters-pipeline-banner.webp";
import slide1Small from "../images/flow-meters-pipeline-banner-1024.webp";
import slide1Medium from "../images/flow-meters-pipeline-banner-1600.webp";
import slide2 from "../images/oil-milk-steam-water-banner.webp";
import slide3 from "../images/Flow web banner  (1600 x 833 px).webp";

/* === Import every logo that lives under src/images (put correct cases!) === */
import adani from "../images/adani.webp";
import cairn from "../images/Cairn.webp";
import client2 from "../images/client2.webp";
import client3 from "../images/client3.webp";
import client4_1 from "../images/client4 (1).webp";
import client4_180 from "../images/client4-180x96.webp";
import client5_180 from "../images/client5-180x96.webp";
import client5 from "../images/client5.webp";
import client6_180 from "../images/client6-180x96.webp";
import client6 from "../images/client6.webp";
import client7_180 from "../images/client7-180x96.webp";
import client8_180 from "../images/client8-180x96.webp";
import client8 from "../images/client8.webp";
import client9_180 from "../images/client9-180x96.webp";
import client10_180 from "../images/client10-180x96.webp";
import client11_180 from "../images/client11-180x96.webp";
import client12_180 from "../images/client12-180x96.webp";
import drReddys from "../images/Dr.-Reddys.webp";
import essarSteel from "../images/essar-steel.webp";
import gaar from "../images/Gaar.webp";
import hindustan from "../images/hindustan.webp";
import itcHotels from "../images/itc-hotels.webp";
import jindal from "../images/jindal.webp";
import ltLogo from "../images/lt_logo.webp";
import mahindraRise from "../images/Mahindra-rise.webp";
import motherDairy from "../images/mother-dairy.webp";
import ntpc from "../images/NTPC.webp";
import ocmLuxury from "../images/ocm-lxury.webp";
import oilLtd from "../images/oilltd.webp";
import roorkee from "../images/roorkee.webp";
import schneider from "../images/Schneider.webp";
import smec from "../images/smec.webp";
import sterlingWilson from "../images/sterling-wilson.webp";
import taj from "../images/Taj.webp";
import ultratech from "../images/ultratech-cement.webp";
import voltas from "../images/voltas.webp";



// Product Images
import ultrasonicimg from "../images/p1a.webp";
import electromagneticimg from "../images/p7a.webp";
import watermetersimg from "../images/sja.webp";
import podisplacementimg from "../images/p11a.webp";
import rotameterimg from "../images/p24a.webp";
import sappflowmeter from "../images/p23a.webp";
import thermalmassimg from "../images/p15a.webp";
import gasflowmeterimg from "../images/p19a.webp";
import vorteximg from "../images/p16a.webp";
import LiteYouTube from "../Components/LiteYouTube";
// Smaller copies so phones don't download the 2816px banner (encodeURI: file name has a space)
const slide1SrcSet = `${encodeURI(slide1Small)} 1024w, ${encodeURI(slide1Medium)} 1600w, ${encodeURI(slide1)} 2816w`;


// What the banner pictures show; the city names and products are in the slide texts
const slideAlts = {
  [slide1]: "IOTAFLOW engineers checking flow meters on pipes next to a steel tank",
  [slide2]: "Splashes of oil, milk, steam and water",
  [slide3]: "Yellow IOTAFLOW line around a group of industrial flow meters",
};

// ================= CITY DATA MAP =================


const productData = {
  "Ultrasonic Flow Meters": { name: "Ultrasonic Flow Meters", link: "/product", image: ultrasonicimg },
  "Electromagnetic Flow Meters": { name: "Electromagnetic Flow Meters", link: "/product-detail/detail7", image: electromagneticimg },
  "Water Meters": { name: "Water Meters", link: "/product-detail/detail9", image: watermetersimg },
  "Positive Displacement Meters": { name: "Positive Displacement Meters", link: "/product-detail/detail11", image: podisplacementimg },
  "Rotameters (Variable Area Flow Meters)": { name: "Rotameters (Variable Area Flow Meters)", link: "/product-detail/detail24", image: rotameterimg },
  "Special Application Flow Meters": { name: "Special Application Flow Meters", link: "/product-detail/detail23", image: sappflowmeter },
  "Thermal Mass Flow Meters": { name: "Thermal Mass Flow Meters", link: "/product-detail/detail15", image: thermalmassimg },
  "Gas Flow Meters (Mechanical)": { name: "Gas Flow Meters (Mechanical)", link: "/product-detail/detail19", image: gasflowmeterimg },
  "Vortex Flow Meters": { name: "Vortex Flow Meters", link: "/product-detail/detail16", image: vorteximg }
};

const videoData = {
  videos: [
    { videoId: "3NVPU0yrmu0", title: "A lean force focused on flowing value at IOTAFLOW" },
    { videoId: "sORDnJrCrOc", title: "IOTAFLOW Kaizen series: groove cutting from single point to multipoint tools" }
  ],
};

// ====================================================================
// 🔹 HELPER COMPONENTS
// ====================================================================

function CustomToggle({ children, eventKey, activeKey }) {
  const decoratedOnClick = useAccordionButton(eventKey);
  const isOpen = activeKey === eventKey;
  return (
    <div onClick={decoratedOnClick} className={`tw-w-full tw-cursor-pointer tw-p-5 tw-text-xl tw-font-bold tw-flex tw-transition-all tw-duration-300 focus:tw-outline-none ${isOpen ? 'tw-bg-black tw-text-white' : 'tw-bg-white tw-text-black'}`}>
      <span className="tw-font-bold tw-mr-3">{isOpen ? "–" : "+"}</span>
      <span>{children}</span>
    </div>
  );
}

const YouTubeEmbed = ({ videoId, title }) => (
  <>
    <iframe className="tw-absolute tw-top-0 tw-left-0 tw-w-full tw-h-full tw-rounded-xl" src={`https://www.youtube.com/embed/${videoId}`} title={title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
    <div className="tw-absolute tw-inset-0 tw-flex tw-items-center tw-justify-center tw-bg-black/20 group-hover:tw-bg-black/40 tw-transition-all tw-duration-300 tw-rounded-xl tw-pointer-events-none">
        <svg className="tw-w-16 tw-h-16 tw-text-white/80" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
    </div>
  </>
);





// ====================================================================
// 🔹 SECTIONS
// ====================================================================

function BannerSliderSeo({ slides }) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const handleNext = useCallback(() => {
    setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
  }, []);

  const handlePrev = useCallback(() => {
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(handleNext, 4000);
    return () => clearInterval(timer);
  }, [paused, handleNext]);

  return (
    <div
      className="tw-relative tw-w-full tw-overflow-hidden tw-bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {/* initial={false}: first slide shows straight away instead of fading in from opacity 0 */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="tw-relative tw-w-full"
        >
          {/* Image with zoom effect */}
          <motion.img
            src={slides[index].img}
            srcSet={slides[index].img === slide1 ? slide1SrcSet : undefined}
            sizes="(min-width: 768px) max(100vw, 1388px), (min-width: 640px) 879px, max(100vw, 579px)"
            fetchPriority={index === 0 ? "high" : "auto"}
            alt={slideAlts[slides[index].img]}
            initial={{ scale: 1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="tw-block tw-w-full tw-object-cover tw-h-[250px] sm:tw-h-[380px] md:tw-h-[600px]"
          />

          {/* Caption Overlay */}
          <div className="tw-absolute tw-inset-0 tw-flex tw-items-center md:tw-items-end tw-px-6 sm:tw-px-10 md:tw-px-20 lg:tw-px-32 tw-pb-5 md:tw-pb-16 tw-text-left">
            <div className="caption-bg tw-inline-block tw-max-w-[95%] sm:tw-max-w-[90%] md:tw-max-w-[85%] lg:tw-max-w-[650px] tw-bg-black/50 tw-p-2 sm:tw-p-[14px] md:tw-p-5 tw-rounded-lg tw-text-white">
              <h1 className="tw-font-bold tw-text-yellow-400 tw-text-[1rem] sm:tw-text-[1.8rem] md:tw-text-[2rem] lg:tw-text-[2.5rem] tw-leading-tight">
                {slides[index].heading}
              </h1>
              <h2 className="tw-font-bold tw-text-white tw-text-[0.85rem] sm:tw-text-[1.25rem] md:tw-text-[1.4rem] lg:tw-text-[1.8rem] tw-leading-tight">
                {slides[index].subHeading}
              </h2>
              <p className="tw-text-[0.7rem] sm:tw-text-[0.95rem] md:tw-text-[1rem] lg:tw-text-[1.2rem] tw-mb-2">
                {slides[index].text}
              </p>

              {/* Button — hidden on mobile (<576px / below sm breakpoint) */}
              <button onClick={() => navigate("/product")} className="btnClass tw-hidden sm:tw-inline-block tw-bg-yellow-400 tw-text-black tw-font-semibold tw-text-[1.1rem] tw-px-5 tw-py-[10px] tw-rounded-md tw-border-none tw-cursor-pointer tw-overflow-hidden tw-relative">
                <span>Our Products</span>
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dot Indicators */}
      <div className="tw-absolute tw-bottom-1 tw-left-1/2 -tw-translate-x-1/2 tw-flex tw-z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="tw-w-6 tw-h-6 tw-flex tw-items-center tw-justify-center tw-bg-transparent tw-border-none tw-p-0 tw-cursor-pointer"
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`tw-block tw-w-2.5 tw-h-2.5 tw-rounded-full tw-transition-all tw-duration-300 ${
                i === index ? "tw-bg-yellow-400 tw-scale-125" : "tw-bg-white/60"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Prev / Next Controls — hidden on mobile, visible md+ */}
      <div className="tw-hidden md:tw-flex tw-absolute tw-bottom-5 tw-right-5 tw-z-10 tw-gap-2">
        <button
          onClick={handlePrev}
          className="tw-bg-white tw-text-black tw-font-bold tw-px-3 tw-py-1.5 tw-rounded tw-border-none tw-cursor-pointer tw-shadow-md hover:tw-bg-gray-100 tw-transition-colors"
          aria-label="Previous slide"
        >
          &lt;
        </button>
        <button
          onClick={handleNext}
          className="tw-bg-yellow-400 tw-text-black tw-font-bold tw-px-3 tw-py-1.5 tw-rounded tw-border-none tw-cursor-pointer tw-shadow-md hover:tw-bg-yellow-300 tw-transition-colors"
          aria-label="Next slide"
        >
          &gt;
        </button>
      </div>
    </div>
  );
}

function RightChoiceSeo({ featuresData }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="tw-bg-white tw-py-20 tw-text-[#1f1e1d]"
    >
      <Container>
        <div className="tw-text-center tw-mb-12">
          <h2 className="tw-font-bold tw-text-4xl tw-relative tw-pb-4">
            Why We're the Right Choice?
            <span className="tw-absolute tw-bottom-0 tw-left-1/2 tw--translate-x-1/2 tw-w-20 tw-h-1 tw-bg-yellow-400"></span>
          </h2>
        </div>
        <Row className="justify-content-center">
          {featuresData.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Col key={index} md={6} lg={4} className="mb-4">
                <div className="tw-group tw-relative tw-bg-white tw-p-6 tw-rounded-lg tw-h-full hover:tw-bg-[#ffcc00] hover:tw--translate-y-2 tw-transition-all tw-duration-300 tw-ease-in-out tw-overflow-hidden">
                  <div className="tw-flex tw-items-start">
                    <div className="tw-mr-5 tw-flex-shrink-0">
                      <IconComponent className="tw-w-12 tw-h-12 tw-text-yellow-500 group-hover:tw-text-black tw-transition-colors tw-duration-300" strokeWidth={1.5} />
                    </div>
                    <div className="tw-text-left">
                      <h3 className="tw-text-yellow-400 tw-font-semibold tw-text-xl tw-mb-2 group-hover:tw-text-black tw-transition-colors tw-duration-300">{feature.title}</h3>
                      <p className="tw-text-[#1f1e1d] tw-text-base tw-mb-0">{feature.description}</p>
                    </div>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </motion.section>
  );
}

function MainContentSeo(  { seoContent, cityName }) {
  const contentBlock = seoContent[0];
  const mainSection = contentBlock.sections[0];
  const otherSections = contentBlock.sections.slice(1);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="tw-bg-white tw-py-16"
    >
      <Container>
        <Row className="tw-items-center">
          {contentBlock.image && (
            <Col md={5} className="tw-mb-8 md:tw-mb-0">
              <Link to="/product" className="tw-block">
                <img
                  src={contentBlock.image}
                  alt="Ultrimis ultrasonic water meter with LCD display and threaded ends"
                  loading="lazy"
                  className="tw-rounded-lg tw-shadow-lg tw-w-full hover:tw-scale-[1.02] tw-transition-transform tw-duration-300"
                />
              </Link>
            </Col>
          )}

          <Col md={contentBlock.image ? 7 : 12}>
            {/* Main Heading centered here in content column */}
            <div className="tw-mb-8 tw-text-center">
              <h2 className="tw-font-bold tw-text-4xl tw-text-black">
                {mainSection.title}
              </h2>
              <div className="tw-mt-2 tw-w-24 tw-h-1 tw-bg-[#ffcc00] tw-mx-auto"></div>
            </div>
            {/* Paragraphs */}
            <div className="tw-space-y-4">
              {mainSection.paragraphs?.map((paragraph, pIndex) => (
                <p key={pIndex} className="tw-text-black tw-leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Bullet Points (Strengths) */}
            {mainSection.listItems && mainSection.listItems.length > 0 && (
              <div className="tw-mt-6">
                {mainSection.listTitle && (
                  <h3 className="tw-font-semibold tw-text-xl tw-text-gray-800 tw-mb-3">
                    {mainSection.listTitle}
                  </h3>
                )}
                <ul className="tw-list-disc tw-pl-6 tw-space-y-2">
                  {mainSection.listItems.map((item, index) => (
                    <li key={index} className="tw-text-black">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Closing Paragraph (AFTER points) */}
            {mainSection.closingParagraph && (
              <p className="tw-text-black tw-leading-relaxed tw-mt-6">
                {mainSection.closingParagraph}
              </p>
            )}

            {/* Other Sections (if any) */}
            {otherSections.map((section, secIndex) => (
              <div key={secIndex} className="tw-mt-8">
                <h2 className="tw-font-bold tw-text-3xl tw-text-gray-800 tw-mb-4">
                  {section.title}
                </h2>
                <div className="tw-space-y-4">
                  {section.paragraphs?.map((paragraph, pIndex) => (
                    <p key={pIndex} className="tw-text-black tw-leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <div className="tw-mt-10 tw-text-center md:tw-text-left">
              <EnquiryButton className="tw-bg-[#ffcc00] tw-text-black tw-px-8 tw-py-3 tw-rounded-full tw-font-bold tw-shadow-lg hover:tw-bg-black hover:tw-text-white tw-transition-all tw-duration-300">
                Enquiry Now
              </EnquiryButton>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.section>
  );
}

function ProductsSeo() {
  const products = Object.values(productData);
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="tw-bg-white tw-py-20"
    >
      <Container>
        <div className="tw-text-center tw-mb-12">
          <h2 className="tw-font-bold tw-text-4xl tw-relative tw-pb-4">
            Our Products
            <span className="tw-absolute tw-bottom-0 tw-left-1/2 tw--translate-x-1/2 tw-w-24 tw-h-1 tw-bg-yellow-400"></span>
          </h2>
        </div>
        <Row>
          {products.map((product, index) => (
            <Col key={index} md={6} lg={4} className="tw-mb-8">
              <Link to={product.link} onClick={() => window.scrollTo(0, 0)} className="tw-block tw-group">
                <div className="tw-relative tw-overflow-hidden tw-rounded-lg tw-shadow-lg tw-aspect-video">
                  <img src={product.image} alt={product.name} loading="lazy" className="tw-w-full tw-h-full tw-object-cover tw-transition-transform tw-duration-500 tw-ease-in-out group-hover:tw-scale-110 tw-will-change-transform" />
                  <div className="tw-absolute tw-inset-0 tw-bg-black/50 tw-transition-all tw-duration-300 group-hover:tw-bg-black/70"></div>
                  <div className="tw-absolute tw-inset-0 tw-flex tw-items-center tw-justify-center tw-p-4">
                    <h3 className="tw-text-white tw-font-bold tw-text-xl tw-text-center tw-transition-transform tw-duration-300 group-hover:tw-scale-105">{product.name}</h3>
                  </div>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </motion.section>
  );
}

function OurClients() {

  const clientLogos = [
    [adani, "Adani"],
    [cairn, "Cairn"],
    [client2, "Bajaj"],
    [client3, "Bharat Electronics"],
    [client4_1, "DLF"],
    [client4_180, "Delhi Metro"],
    [client5_180, "Dabur"],
    [client5, "Hero Honda"],
    [client6_180, "Britannia"],
    [client6, "IndianOil"],
    [client7_180, "Honda"],
    [client8_180, "ITC Limited"],
    [client8, "Nestlé"],
    [client9_180, "Maruti Suzuki"],
    [client10_180, "Patanjali"],
    [client11_180, "PepsiCo"],
    [client12_180, "Ranbaxy Laboratories"],
    [drReddys, "Dr. Reddy's"],
    [essarSteel, "Essar Steel"],
    [gaar, "GAAR"],
    [hindustan, "Hindustan Unilever"],
    [itcHotels, "ITC Hotels"],
    [jindal, "Jindal Stainless"],
    [ltLogo, "Larsen & Toubro"],
    [mahindraRise, "Mahindra Rise"],
    [motherDairy, "Mother Dairy"],
    [ntpc, "NTPC"],
    [ocmLuxury, "OCM"],
    [oilLtd, "Oil India Limited"],
    [roorkee, "IIT Roorkee"],
    [schneider, "Schneider Electric"],
    [smec, "SMEC"],
    [sterlingWilson, "Sterling & Wilson"],
    [taj, "Taj"],
    [ultratech, "UltraTech Cement"],
    [voltas, "Voltas"],
  ];
  return (
    <section className="tw-py-2 tw-mt-[30px]">
      <Container>
        <h3 className="tw-font-bold tw-text-base tw-tracking-wider tw-uppercase tw-flex tw-items-center tw-gap-2.5 tw-mb-5">
          <span className="tw-w-1 tw-h-6 tw-bg-yellow-400 tw-inline-block" /> OUR CLIENTS
        </h3>
        <Swiper slidesPerView={4} spaceBetween={24} loop={true} autoplay={{ delay: 2000, disableOnInteraction: false }} modules={[Autoplay]} breakpoints={{ 0: { slidesPerView: 2 }, 576: { slidesPerView: 3 }, 992: { slidesPerView: 4 } }}>
          {clientLogos.map(([src, name], i) => (
            <SwiperSlide key={i}>
              <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-h-[300px] tw-flex tw-items-center tw-justify-center">
                <img src={src} alt={`${name} logo`} loading="lazy" className="tw-max-h-[200px] tw-max-w-[90%] tw-object-contain tw-grayscale-[20%] tw-transition-all tw-duration-300 hover:tw-grayscale-0 hover:tw-scale-105" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}

function YtSeo() {
  // Safety check (prevents crash if videos missing)
  if (!videoData?.videos || videoData.videos.length === 0) return null;

  return (
    <section className="tw-bg-gray-100 tw-py-20">
      <Container>
        <Row className="justify-content-center">
          {videoData.videos.map((video, index) => {
            if (!video.videoId) return null; // prevents blank iframe

            return (
              <Col key={index} md={10} lg={6} className="mb-4">
                <div className="tw-bg-white tw-p-3 tw-rounded-xl tw-shadow-md">
                  <div
                    className="tw-relative tw-w-full tw-overflow-hidden tw-rounded-xl"
                    style={{ paddingBottom: "56.25%" }} // 16:9 aspect ratio
                  >
                    <LiteYouTube
                      className="tw-absolute tw-top-0 tw-left-0 tw-w-full tw-h-full tw-rounded-xl"
                      id={video.videoId}
                      title={video.title}
                    />
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}
function Faqs({ faqs }) {
  const [activeKey, setActiveKey] = useState("-1");
  return (
    <section className="tw-py-20 tw-pb-[140px]">
      <Container>
        <h3 className="tw-text-3xl tw-font-bold tw-mb-8"><span className="tw-border-l-4 tw-border-yellow-400 tw-pl-3">FAQ’S</span></h3>
        <Accordion activeKey={activeKey} onSelect={(k) => setActiveKey(k ?? "")}>
          {faqs.map((f, idx) => {
            const key = String(idx);
            const isOpen = activeKey === key;
            return (
              <Card key={f.q} className="tw-border-2 tw-border-black tw-rounded-lg tw-mb-3 tw-overflow-hidden !tw-bg-transparent">
                <Card.Header className="!tw-p-0 !tw-border-0">
                  <CustomToggle eventKey={key} activeKey={activeKey}>{f.q}</CustomToggle>
                </Card.Header>
                <Accordion.Collapse eventKey={key}>
                  <Card.Body className={`!tw-p-6 ${isOpen ? 'tw-bg-black' : 'tw-bg-white'}`}>
                    <p className={`tw-text-base tw-leading-relaxed tw-m-0 ${isOpen ? 'tw-text-white' : 'tw-text-gray-700'}`}>{f.a}</p>
                  </Card.Body>
                </Accordion.Collapse>
              </Card>
            );
          })}
        </Accordion>
      </Container>
    </section>
  );
}

// 🟢 NEW COMPONENT: Industrial Instrumentation Suppliers
function InstrumentationSuppliersSeo({ instrumentation, cityName }) {
  if (!instrumentation) return null;

  return (
    <section className="tw-bg-black tw-text-white tw-py-20">
      <Container>
        <div className="tw-max-w-4xl tw-mx-auto">
          <div className="tw-text-center tw-mb-10">
            <h2 className="tw-font-bold tw-text-3xl md:tw-text-4xl tw-mb-4">
              Industrial Instrumentation Suppliers in {cityName}
            </h2>
            <div className="tw-w-24 tw-h-1 tw-bg-yellow-400 tw-mx-auto"></div>
          </div>
          
          <div className="tw-space-y-6 tw-text-gray-300 tw-text-lg tw-leading-relaxed tw-text-center md:tw-text-left">
            {instrumentation.paragraphs?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {instrumentation.highlight && (
              <div className="tw-bg-white/10 tw-p-6 tw-rounded-lg tw-border-l-4 tw-border-yellow-400 tw-mt-8">
                <p className="tw-font-medium tw-text-white tw-m-0">
                  {instrumentation.highlight}
                </p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

// 🟢 NEW COMPONENT: Product Categories
function ProductCategoriesSeo({ categoriesData }) {
  return (
    <section className="tw-bg-gray-50 tw-py-20">
      <Container>
        <div className="tw-text-center tw-mb-12">
          <h2 className="tw-font-bold tw-text-4xl tw-relative tw-pb-4 tw-text-gray-900">
            Product Categories
            <span className="tw-absolute tw-bottom-0 tw-left-1/2 tw--translate-x-1/2 tw-w-24 tw-h-1 tw-bg-yellow-400"></span>
          </h2>
        </div>
        <Row>
          {categoriesData.map((cat, idx) => (
            <Col key={idx} md={6} className="tw-mb-6">
              <div className="tw-bg-white tw-p-8 tw-rounded-xl tw-shadow-sm tw-border-l-4 tw-border-yellow-400 tw-h-full tw-transition-all tw-duration-300 hover:tw-shadow-xl hover:tw--translate-y-1">
                <h4 className="tw-font-bold tw-text-xl tw-mb-3 tw-text-black">{cat.title}</h4>
                <p className="tw-text-gray-600 tw-leading-relaxed tw-text-base m-0">{cat.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

// ====================================================================
// 🔹 DEEP-CONTENT SECTIONS (only render when a city's data provides them)
// ====================================================================

// Which meter for which fluid: facts taken from the product pages themselves
const FLUID_GUIDE = [
  { fluid: "Borewell, raw & process water", type: "Electromagnetic or inline ultrasonic", models: [["MF-PRO Electromagnetic", "/product-detail/detail7"], ["Robust™ Inline Ultrasonic", "/product-detail/detail2"]], why: "MF-PRO is full-bore and CGWA compliant with data transfer to CPCB, SPCB and NIC; Robust™ has no moving parts and a 10-year battery." },
  { fluid: "ETP / STP effluent & slurries", type: "Electromagnetic", models: [["MF-PRO Electromagnetic", "/product-detail/detail7"]], why: "Full-bore design handles wastewater and slurries with no obstruction in the pipe." },
  { fluid: "Open channels, drains & part-filled pipes", type: "Area-velocity (Doppler)", models: [["AV5500 Open Channel", "/product-detail/detail6"]], why: "Measures velocity and level together, without building flumes or weirs." },
  { fluid: "Running pipelines that cannot be cut", type: "Clamp-on / insertion ultrasonic", models: [["UF-1500 Clamp-On", "/product-detail/detail4"], ["UF-1500 Insertion", "/product-detail/detail3"]], why: "Clamp-on fits outside the pipe with no cutting or shutdown; insertion type suits large-diameter mains." },
  { fluid: "Saturated & superheated steam", type: "Vortex", models: [["VFM Inline Vortex", "/product-detail/detail16"], ["IVF Insertion Vortex", "/product-detail/detail18"]], why: "Temperature and pressure compensation; the insertion version is economical on large lines." },
  { fluid: "Compressed air & nitrogen", type: "Ultrasonic air / thermal mass", models: [["TRX Air Flow Meter", "/product-detail/detail14"], ["SCHMIDT Thermal Mass", "/product-detail/detail15"]], why: "Built for leak detection and energy audits; thermal mass reads mass flow directly." },
  { fluid: "Natural gas, PNG & LPG", type: "Turbine / rotary PD / ultrasonic gas", models: [["EQZ Turbine Gas Meter", "/product-detail/detail19"], ["GasPro RPD Gas Meter", "/product-detail/detail21"]], why: "EQZ offers wide rangeability; GasPro RPD covers DN25–DN200 and is MID certified." },
  { fluid: "Biogas", type: "Ultrasonic (biogas)", models: [["UF-BioSonic", "/product-detail/detail22"]], why: "Made for digesters, landfills, WWTPs and bio-methane plants." },
  { fluid: "Diesel, furnace oil & lube oil", type: "Positive displacement", models: [["Contoil® RPD Oil Meter", "/product-detail/detail11"], ["Oval Gear Meter", "/product-detail/detail12"]], why: "Contoil® accuracy is independent of temperature or viscosity; oval gear suits viscous and flammable liquids." },
  { fluid: "Chilled & hot water energy (HVAC)", type: "Ultrasonic BTU meter", models: [["Ultrasonic BTU Meter", "/product-detail/detail17"]], why: "Thermal energy metering for HVAC, chilled water and district heating." },
  { fluid: "Hazardous (flameproof) areas", type: "Remote-mount electromagnetic", models: [["MF-TER Flameproof", "/product-detail/detail7b"]], why: "Ex d IIC T6 flameproof transmitter with ±0.2% accuracy." },
  { fluid: "Fire pump flow testing", type: "Venturi test meter", models: [["Fire Pump Test Meter", "/product-detail/detail26"]], why: "UL complied, for NFPA 20/25 tests, DN100–DN250." },
];

const CASE_STUDIES = {
  1: { title: "Steel plant cooling flow monitoring", link: "/case-studies/1" },
  2: { title: "Metro rail water management", link: "/case-studies/2" },
  3: { title: "4-track ultrasonic meter for municipal water", link: "/case-studies/3" },
  4: { title: "Area velocity meters in mining", link: "/case-studies/4" },
  5: { title: "Hotel water & BTU metering", link: "/case-studies/5" },
  6: { title: "PLC combustion control at an aluminium plant", link: "/case-studies/6" },
};

const SectionHeading = ({ children, sub }) => (
  <div className="tw-mb-8">
    <h2 className="tw-text-2xl md:tw-text-3xl tw-font-bold tw-mb-3">
      <span className="tw-border-l-4 tw-border-yellow-400 tw-pl-3">{children}</span>
    </h2>
    {sub && <p className="tw-text-gray-600 tw-mb-0">{sub}</p>}
  </div>
);

function IndustrialAreasSeo({ areas, intro, cityName }) {
  if (!areas?.length) return null;
  return (
    <section className="tw-py-16 tw-bg-gray-50">
      <Container>
        <SectionHeading sub={intro}>Industrial Areas We Supply Flow Meters to in {cityName}</SectionHeading>
        <SwipeHint />
        <div className="tw-overflow-x-auto">
          <table className="tw-w-full tw-bg-white tw-border tw-border-gray-200 tw-text-left tw-text-sm md:tw-text-base">
            <thead className="tw-bg-black tw-text-white">
              <tr>
                <th className="tw-p-3">Industrial area</th>
                <th className="tw-p-3">Main industries</th>
                <th className="tw-p-3">Typical flow measurement need</th>
                <th className="tw-p-3 tw-min-w-[150px]">Suggested meter</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((a) => (
                <tr key={a.area} className="tw-border-t tw-border-gray-200 tw-align-top">
                  <td className="tw-p-3 tw-font-semibold">{a.area}</td>
                  <td className="tw-p-3">{a.industries}</td>
                  <td className="tw-p-3">{a.need}</td>
                  <td className="tw-p-3">
                    {a.meters.map(([name, link], i) => (
                      <React.Fragment key={link}>
                        {i > 0 && ", "}
                        <Link to={link} className="tw-text-black tw-font-medium">{name}</Link>
                      </React.Fragment>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

const cityHash = (c) => [...c].reduce((n, ch) => n + ch.charCodeAt(0), 0);

// Show only the guide rows for meters this city's areas actually use (min 4 rows).
function guideRows(areas) {
  const links = new Set((areas || []).flatMap((a) => a.meters.map(([, link]) => link)));
  const rows = FLUID_GUIDE.filter((r) => r.models.some(([, link]) => links.has(link)));
  return rows.length >= 4 ? rows : FLUID_GUIDE;
}

// The last column of the wide tables is off the screen on phones
const SwipeHint = () => (
  <p className="tw-mb-2 tw-text-right tw-text-sm tw-text-gray-500 sm:tw-hidden">Swipe to see more →</p>
);

const GUIDE_INTRO = [
  (c) => `Not sure which flowmeter your ${c} plant needs? Start from the fluid you want to measure. Every model below is in the IOTAFLOW range, and each link opens its full specifications.`,
  (c) => `The fluids below are common in and around ${c}. Pick yours to see the meter type and model that suits it.`,
  (c) => `Match the fluid in your ${c} pipeline to a meter type. Each model name links to its datasheet and specifications.`,
];

function FluidGuideSeo({ cityName, areas }) {
  const rows = guideRows(areas);
  return (
    <section className="tw-py-16 tw-bg-white">
      <Container>
        <SectionHeading sub={GUIDE_INTRO[cityHash(cityName) % GUIDE_INTRO.length](cityName)}>
          Flow Meter Selection Guide for {cityName} Plants
        </SectionHeading>
        <SwipeHint />
        <div className="tw-overflow-x-auto">
          <table className="tw-w-full tw-border tw-border-gray-200 tw-text-left tw-text-sm md:tw-text-base">
            <thead className="tw-bg-[#ffcc00] tw-text-black">
              <tr>
                <th className="tw-p-3">What you measure</th>
                <th className="tw-p-3">Meter type</th>
                <th className="tw-p-3">IOTAFLOW model</th>
                <th className="tw-p-3 tw-min-w-[220px]">Why it fits</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.fluid} className="tw-border-t tw-border-gray-200 tw-align-top">
                  <td className="tw-p-3 tw-font-semibold">{r.fluid}</td>
                  <td className="tw-p-3">{r.type}</td>
                  <td className="tw-p-3">
                    {r.models.map(([name, link], i) => (
                      <React.Fragment key={link}>
                        {i > 0 && <br />}
                        <Link to={link} className="tw-text-black tw-font-medium">{name}</Link>
                      </React.Fragment>
                    ))}
                  </td>
                  <td className="tw-p-3 tw-text-gray-700">{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tw-mt-4 tw-mb-0 tw-text-gray-700">
          To size the meter, check the flow velocity in your pipe with our free{" "}
          <Link to="/flow-calculator" className="tw-font-semibold tw-text-black">flow velocity &amp; pipe size calculator</Link>.
        </p>
      </Container>
    </section>
  );
}

function ComplianceSeo({ compliance, cityName }) {
  if (!compliance) return null;
  return (
    <section className="tw-py-16 tw-bg-gray-50">
      <Container>
        <SectionHeading sub={compliance.intro}>Flow Metering Compliance Checklist for {cityName}</SectionHeading>
        <Row>
          {compliance.items.map((it) => (
            <Col key={it.title} md={6} className="tw-mb-5">
              <div className="tw-bg-white tw-p-6 tw-rounded-lg tw-border-l-4 tw-border-yellow-400 tw-h-full tw-shadow-sm">
                <h3 className="tw-text-lg tw-font-bold tw-mb-2">{it.title}</h3>
                <p className="tw-text-gray-700 tw-mb-0">{it.text}</p>
              </div>
            </Col>
          ))}
        </Row>
        <p className="tw-text-gray-700 tw-mb-0">
          IOTAFLOW meters work with <Link to="/iotsense" className="tw-font-semibold tw-text-black">IOT Sense</Link> telemetry for CGWA and CPCB reporting, and our <Link to="/services" className="tw-font-semibold tw-text-black">services team</Link> provides NABL (ISO/IEC 17025) on-site calibration. Always confirm the exact conditions written in your own NOC or consent order.
        </p>
      </Container>
    </section>
  );
}

const BUY_STEPS = [
  (c) => [
    ["Share your application", `Fill in the enquiry form with the fluid, pipe size, flow range and site location in ${c}. Our engineers reply with the right meter and a quotation.`],
    ["Sizing & selection", "We check velocity, pressure, temperature and straight-run length, and confirm the meter type, size, lining, electrodes and output (4-20 mA, pulse, Modbus)."],
    ["Manufacture & fast delivery", "Meters are made at our New Delhi manufacturing unit, which runs on lean manufacturing for fast 7-day delivery of industrial flow meters."],
    ["Installation & support", `Installation guidance, commissioning, NABL on-site calibration and AMC support for plants in and around ${c}.`],
  ],
  (c) => [
    ["Send the details", `Use the enquiry form to tell us what flows in the pipe, its size and the expected range at your ${c} site.`],
    ["We size the meter", "Our engineers check the operating conditions and recommend a model, size and output, then send a quotation."],
    ["Built in New Delhi", "Once approved, the meter is built and tested at our New Delhi unit, planned for dispatch in about 7 days."],
    ["Commissioning", `We guide the installation in ${c}, commission the meter and can add NABL calibration and an AMC.`],
  ],
  (c) => [
    ["Enquiry", `Fill in the form with your fluid, line size, flow range and location in ${c}.`],
    ["Recommendation", "An engineer confirms the conditions with you and proposes the meter, lining and signal output that fit."],
    ["Production & dispatch", "Lean manufacturing at our New Delhi factory is designed for fast 7-day delivery."],
    ["After-sales", `Start-up help, on-site NABL calibration and yearly maintenance for meters in ${c}.`],
  ],
];

function HowToBuySeo({ cityName }) {
  const steps = BUY_STEPS[cityHash(cityName) % BUY_STEPS.length](cityName);
  return (
    <section className="tw-py-16 tw-bg-white">
      <Container>
        <SectionHeading>How to Order a Flowmeter in {cityName}</SectionHeading>
        <Row>
          {steps.map(([t, d], i) => (
            <Col key={t} md={6} lg={3} className="tw-mb-5">
              <div className="tw-h-full tw-p-6 tw-rounded-lg tw-border tw-border-gray-200">
                <div className="tw-w-10 tw-h-10 tw-rounded-full tw-bg-[#ffcc00] tw-flex tw-items-center tw-justify-center tw-font-bold tw-mb-3">{i + 1}</div>
                <h3 className="tw-text-lg tw-font-bold tw-mb-2">{t}</h3>
                <p className="tw-text-gray-700 tw-mb-0">{d}</p>
              </div>
            </Col>
          ))}
        </Row>
        <div className="tw-text-center tw-mt-4">
          <EnquiryButton className="tw-bg-[#ffcc00] tw-text-black tw-px-8 tw-py-3 tw-rounded-full tw-font-bold tw-shadow-lg hover:tw-bg-black hover:tw-text-white tw-transition-all tw-duration-300">
            Get a Quote for {cityName}
          </EnquiryButton>
        </div>
      </Container>
    </section>
  );
}

function CaseStudiesSeo({ ids, cityName }) {
  if (!ids?.length) return null;
  return (
    <section className="tw-py-12 tw-bg-gray-50">
      <Container>
        <SectionHeading sub={`Real IOTAFLOW projects in industries like those around ${cityName}.`}>Related Case Studies</SectionHeading>
        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-4">
          {ids.map((id) => (
            <Link key={id} to={CASE_STUDIES[id].link} className="tw-no-underline tw-bg-white tw-border tw-border-gray-200 tw-p-5 tw-rounded-lg tw-text-black hover:tw-border-[#ffd700]">
              <span className="tw-font-semibold">{CASE_STUDIES[id].title}</span> &rarr;
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

// Service + FAQPage structured data (rendered into the prerendered HTML)
function CityJsonLd({ cityName, slug, state, faqs, description }) {
  const url = `https://iotaflow.com/${slug}`;
  const graph = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: `Flow meter manufacturing and supply in ${cityName}`,
      serviceType: "Industrial flow meter manufacturing, supply, installation and calibration",
      description,
      url,
      provider: { "@id": "https://iotaflow.com/#organization", "@type": "Organization", name: "IOTAFLOW Systems Pvt. Ltd", url: "https://iotaflow.com" },
      areaServed: {
        "@type": "City",
        name: cityName,
        ...(state ? { containedInPlace: { "@type": "State", name: state } } : {}),
      },
    },
  ];
  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

// ====================================================================
// 🔹 MAIN COMPONENT
// ====================================================================

// Links to the other cities we serve in the same state, so every city page is
// reachable from its neighbours (not only from /market-area)
// `nearby` (optional, from the city data) adds neighbours in other states, e.g. Delhi NCR
function NearbyCities({ slug, cityName, nearby = [] }) {
  const region = findRegion(slug);
  if (!region || !region.cities.length) return null;
  const isMetro = region.state === "Major Metro Cities";
  return (
    <section className="tw-py-12 tw-bg-gray-50">
      <Container>
        <h2 className="tw-text-2xl md:tw-text-3xl tw-font-bold tw-mb-3">
          <span className="tw-border-l-4 tw-border-yellow-400 tw-pl-3">
            {isMetro
              ? `Flow Meter Supply ${nearby.length ? `Near ${cityName} and ` : ""}in Other Major Cities`
              : `Flow Meter Supply Near ${cityName}: Other Cities in ${region.state}`}
          </span>
        </h2>
        <p className="tw-text-gray-600 tw-mb-6">
          Besides {cityName}, IOTAFLOW supplies, installs and calibrates industrial flow meters {isMetro ? `${nearby.length ? "across the NCR and " : ""}in India's major industrial cities` : `across ${region.state}`}. See our local pages:
        </p>
        <div className="tw-grid tw-grid-cols-2 sm:tw-grid-cols-3 md:tw-grid-cols-4 lg:tw-grid-cols-5 tw-gap-3">
          {[...nearby, ...region.cities].map((c) => (
            <Link
              key={c.link}
              to={c.link}
              className="tw-no-underline tw-bg-white tw-border tw-border-gray-200 tw-py-2.5 tw-px-3 tw-rounded-md tw-text-center tw-text-sm tw-text-gray-700 hover:tw-border-[#ffd700] hover:tw-text-black tw-transition-colors"
            >
              Flow meters in {c.name}
            </Link>
          ))}
        </div>
        <p className="tw-mt-6 tw-mb-0">
          <Link to="/market-area" className="tw-font-semibold tw-text-black">View all cities we serve &rarr;</Link>
        </p>
      </Container>
    </section>
  );
}

const SeoPage = () => {
  const { city } = useParams();

  const slug = city?.toLowerCase();

  // Unknown slugs must not serve duplicate city content (soft 404s hurt indexing)
  if (!hasCity(slug)) {
    return <NotFound />;
  }
  const seoData = getCity(slug) ?? use(loadCity(slug));

  // Aliases (e.g. "anantpur") point at the primary slug for the same city
  const canonicalSlug = cityAliases[slug] || slug;
  const region = findRegion(canonicalSlug);

  const {
  featuresData,
  seoContent,
  categoriesData,
  faqs,
  instrumentation,
  
} = seoData;

const formattedCityName =
  seoData.city ||
  city.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

const slidesWithImages = (seoData.slides || []).map((slide, index) => ({
  img: slide.img || [slide2, slide1, slide3][index % 3],
  ...slide,
}));
  return (
    <>
      <SEO 
        title={seoData.metaTitle || `Flow Meter Manufacturer & Suppliers in ${formattedCityName} | IOTAFLOW`}
        description={seoData.metaDescription || `Leading industrial flow meter manufacturer and supplier in ${formattedCityName}. Expert in electromagnetic, ultrasonic, and thermal mass flow measurement.`}
        keywords={seoData.metaKeywords || `flow meter manufacturer ${formattedCityName}, industrial flow meter supplier ${formattedCityName}, ultrasonic flow meter ${formattedCityName}, electromagnetic flow meter ${formattedCityName}, industrial automation ${formattedCityName}`}
        canonicalPath={`/${canonicalSlug}`}
      />
      <CityJsonLd cityName={formattedCityName} slug={canonicalSlug} state={region && region.state !== "Major Metro Cities" ? region.state : seoData.state} faqs={faqs} description={seoData.metaDescription || `Industrial flow meter manufacturer and supplier for ${formattedCityName}.`} />
      <BannerSliderSeo slides={slidesWithImages} />
      <RightChoiceSeo featuresData={featuresData} />
      <MainContentSeo seoContent={seoContent} cityName={formattedCityName} />
      {seoData.industrialAreas && (
        <>
          <IndustrialAreasSeo areas={seoData.industrialAreas} intro={seoData.industrialAreasIntro} cityName={formattedCityName} />
          <FluidGuideSeo cityName={formattedCityName} areas={seoData.industrialAreas} />
        </>
      )}
      <ProductsSeo />
      <OurClients />
      <InstrumentationSuppliersSeo instrumentation={instrumentation} cityName={formattedCityName } />
      {seoData.industrialAreas && (
        <>
          <ComplianceSeo compliance={seoData.compliance} cityName={formattedCityName} />
          <HowToBuySeo cityName={formattedCityName} />
          <CaseStudiesSeo ids={seoData.caseStudies} cityName={formattedCityName} />
        </>
      )}
      <YtSeo />
      <Faqs faqs={faqs} />
      <NearbyCities slug={canonicalSlug} cityName={formattedCityName} nearby={seoData.nearby} />
    </>
  );
};

export default SeoPage;