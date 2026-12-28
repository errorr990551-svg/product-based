import React from 'react';
import myVideo from '../../images/iotsensevideo.mp4';
import { Blocks } from '../common/PageCopy';

function IOTvideo({ copy }) {
  return (
    <div className="tw-relative tw-w-full tw-h-[600px] tw-flex tw-items-center tw-overflow-hidden">
      {/* Video Background - Absolute Positioning */}
      <video
        className="tw-absolute tw-top-0 tw-left-0 tw-w-full tw-h-full tw-object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        {/* Replace the src below with your local variable: src={myVideo} */}
        <source src={myVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Content Overlay */}
      <div className="tw-relative tw-z-10 tw-container tw-mx-auto tw-px-4">
        
        {/* Hidden SEO Image for alt text */}
        <img 
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" 
          alt="IOT Sense Smart Flow Intelligence Platform dashboard for Industry 4.0 telemetry" 
          className="tw-hidden" 
        />
        
        <div className="tw-max-w-2xl tw-bg-black/20 tw-p-4 md:tw-p-6 tw-rounded-xl tw-border-l-4 tw-border-[#ffd700]">
          
          {/* Updated: Smaller Heading Size */}
          <h1 className="tw-text-2xl md:tw-text-4xl tw-font-bold tw-text-black tw-mb-4">
            <span className="tw-text-[#ffaa00]">IOT Sense</span>{copy.h1.replace("IOT Sense", "")}
          </h1>
          
          {/* Updated: Smaller Description Size */}
          <div className="tw-text-sm md:tw-text-lg tw-text-black tw-leading-relaxed">
            <Blocks blocks={copy.intro} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default IOTvideo;
