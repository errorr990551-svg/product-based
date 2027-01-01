import React from "react";
import "./HeroSection.css";
import bgImage from "../../images/electromagnetic-flow-meter-pipeline.webp"; 
import EnquiryButton from "../common/EnquiryButton";
export default function HeroSection() {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${bgImage})` }}
      aria-label="IOTAFLOW Systems integrated solutions for Industrial Flow Meters, IoT AMR data logging, and professional calibration services"
    >
      <div className="yellow-overlay">
        <div className="hero-content">
        <h2 className="fade-slide">
          IOTAFLOW <span className="systems-badge">Systems</span>
        </h2>
        <h2 className="fade-slide delay1">
          FLOW METER | IOT/AMR | <span className="highlight">Calibration</span>
        </h2>
        <p className="fade-slide delay2">
          We measure success by the way we touch the lives of the people.
          Be it our Team, our customers, our vendors or our bankers.
        </p>
        <EnquiryButton className="explore-btn fade-slide delay3">
  <span> Enquire Now</span>
</EnquiryButton>
      </div>
      </div>

     
    </section>
  );
}
