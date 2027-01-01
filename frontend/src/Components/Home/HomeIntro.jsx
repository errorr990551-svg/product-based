import React from "react";
import { Container } from "react-bootstrap";
import { Blocks, CopySections, parseCopy } from "../common/PageCopy";
import text from "../../data/pageCopy/home";

const copy = parseCopy(text);

// Below the slider: the fixed H1 of the home page and the table of meter types
export default function HomeIntro() {
  return (
    <Container className="tw-pt-10 md:tw-pt-14">
      <div className="tw-mb-8 tw-leading-relaxed tw-text-gray-700">
        <h1 className="tw-mb-4 tw-text-3xl tw-font-bold tw-text-black md:tw-text-4xl">{copy.h1}</h1>
        <Blocks blocks={copy.intro} />
      </div>
      <CopySections copy={copy} />
    </Container>
  );
}
