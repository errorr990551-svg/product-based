import React from 'react'
import WhychooseIOT from '../Components/iotsense/WhychooseIOT'
import Corefeatures from '../Components/iotsense/Corefeatures'
import Getstarted from '../Components/iotsense/Getstarted'
import Usecases from '../Components/iotsense/Usecases'
import Realworld from '../Components/iotsense/Realworld'
import IOTvideo from '../Components/iotsense/IOTvideo'
import { Blocks, CopyJsonLd, CopySections, parseCopy } from '../Components/common/PageCopy'
import text from '../data/pageCopy/iotSense'

const copy = parseCopy(text)

const IOTsensePage = () => {
  return (
    <>
      <IOTvideo copy={copy} />
      <WhychooseIOT />
      <div className="tw-container tw-mx-auto tw-px-4 tw-py-12 md:tw-py-16">
        <CopySections
          copy={copy}
          titles={['What IOT Sense collects', 'Dashboards, alerts and reports', 'Telemetry hardware', 'CGWA telemetry context']}
        />
      </div>
      <Corefeatures />
      <Usecases copy={copy} />
      <Realworld copy={copy} />
      <Getstarted copy={copy} />
      <div className="tw-container tw-mx-auto tw-px-4 tw-py-12 md:tw-py-16">
        <div className="tw-mb-10 tw-text-gray-700">
          <Blocks blocks={copy.sections['Getting started'].slice(1)} />
        </div>
        <CopySections copy={copy} titles={['Frequently asked questions', 'Request an IOT Sense demo']} />
      </div>
      <CopyJsonLd copy={copy} />
    </>
  )
}

export default IOTsensePage
