import React from 'react';
import { Blocks } from '../common/PageCopy';

import waterUtilitiesImg from '../../images/Water_utilities&smart_cities.webp';
import industrialPlantsImg from '../../images/Industrial_plants&manufacturing.webp';
import groundwaterComplianceImg from '../../images/Ground-water_extraction_compliance.webp';
import facilityManagementImg from '../../images/Building_facility_management.webp';
import utilitiesEnergyImg from '../../images/Utilities&energy.webp';

// Card component for each Use Case
const UseCaseCard = ({ title, image, className }) => (
  <div 
    className={`tw-relative tw-group tw-overflow-hidden tw-rounded-xl tw-shadow-lg tw-border tw-border-gray-200 tw-h-36 md:tw-h-44 tw-transition-all tw-duration-300 hover:tw-shadow-xl hover:tw-scale-[1.01] ${className}`}
  >
    {/* Background Image */}
    <div 
      className="tw-absolute tw-inset-0 tw-bg-cover tw-bg-center tw-transition-transform tw-duration-700 group-hover:tw-scale-110"
      style={{ backgroundImage: `url(${image})` }}
    ></div>
    
    {/* Overlay */}
    <div className="tw-absolute tw-inset-0 tw-bg-black/70 group-hover:tw-bg-black/60 tw-transition-colors tw-duration-300"></div>

    {/* Content - Reduced padding */}
    <div className="tw-relative tw-z-10 tw-p-5 tw-h-full tw-flex tw-flex-col tw-justify-center tw-text-left">
      {/* Smaller Title Font */}
      <h3 className="tw-text-lg tw-font-bold tw-text-[#ffd700] tw-mb-0">
        {title}
      </h3>
    </div>
    
    {/* Yellow Accent Line */}
    <div className="tw-absolute tw-bottom-0 tw-left-0 tw-w-full tw-h-1 tw-bg-[#ffd700] tw-transform tw-scale-x-0 group-hover:tw-scale-x-100 tw-transition-transform tw-duration-300 tw-origin-left"></div>
  </div>
);

// Main Component
const TITLE = "Industrial and Utility Use Cases";

function Usecases({ copy }) {
  const cases = [
    {
      title: "Water Utilities & Smart Cities",
      image: waterUtilitiesImg
    },
    {
      title: "Industrial Plants & Manufacturing",
      image: industrialPlantsImg
    },
    {
      title: "Ground-water / Extraction Compliance",
      image: groundwaterComplianceImg
    },
    {
      title: "Building / Facility Management",
      image: facilityManagementImg
    },
    {
      title: "Utilities & Energy",
      image: utilitiesEnergyImg
    }
  ];

  return (
    // Reduced section padding to py-10
    <div className="tw-bg-gray-50 tw-py-10 sm:tw-py-16">
      <div className="tw-container tw-mx-auto tw-px-4">
        
        {/* Header Section - Reduced bottom margin */}
        <div className="tw-text-center tw-max-w-3xl tw-mx-auto tw-mb-8">
          <h2 className="tw-text-2xl lg:tw-text-3xl tw-font-bold tw-text-black">
            {TITLE}
          </h2>
        </div>

        {/* Use Cases Container - Reduced gap */}
        <div className="tw-flex tw-flex-wrap tw-justify-center tw-gap-5">
          {cases.map((useCase, index) => (
            <UseCaseCard
              key={index}
              title={useCase.title}
              image={useCase.image}
              // Adjusted widths logic
              className="tw-w-full md:tw-w-[calc(50%-0.625rem)] lg:tw-w-[calc(33.333%-0.833rem)]"
            />
          ))}
        </div>

        <div className="tw-mt-8 tw-text-gray-700">
          <Blocks blocks={copy.sections[TITLE]} label={TITLE} />
        </div>

      </div>
    </div>
  );
}

export default Usecases;
