import React from "react";
import "./ClientsSection.css";
import clientLogos from "../../data/clientLogos";

function ClientsSection() {
  return (
    <section className="clients-section py-5">
      <h3 className="h5 section-title">
        <span></span> OUR CLIENTS
      </h3>

      {/* IMPORTANT: Do NOT use Bootstrap container here */}
      <div className="w-100">
        <div className="slider-wrapper mt-4">
          <div className="slider-track">
            {[...clientLogos, ...clientLogos].map(([logo, name], idx) => (
              <div className="client-logo" key={idx}>
                <img src={logo} alt={`${name} logo`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClientsSection;
