import React from "react";
import { Link } from "react-router-dom";
import { SITE_URL } from "./SEO";

// Shows the page texts in src/data/pageCopy/. They are Markdown, limited to what those
// texts use: headings, paragraphs, tables, lists, **bold**, [links](/page) and
// **[button](/contact)** at the start of a paragraph.

const FAQ_TITLE = "Frequently asked questions";

const plainText = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

const tableCells = (row) => row.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());

const toBlock = (chunk) => {
  const lines = chunk.split("\n");
  if (chunk.startsWith("### ")) return { type: "h3", text: chunk.slice(4) };
  if (chunk.startsWith("|")) {
    const [head, , ...rows] = lines.map(tableCells);
    return { type: "table", head, rows };
  }
  if (chunk.startsWith("- ")) return { type: "ul", items: lines.map((line) => line.slice(2)) };
  if (/^\d+\. /.test(chunk)) return { type: "ol", items: lines.map((line) => line.replace(/^\d+\. /, "")) };
  return { type: "p", text: chunk };
};

const toBlocks = (text) => text.trim().split(/\n{2,}/).filter(Boolean).map(toBlock);

// -> { h1, intro: blocks, sections: { "Section title": blocks }, faqs: [{ q, a }] }
export const parseCopy = (markdown) => {
  const [top, ...rest] = markdown.trim().split(/\n(?=## )/);
  const [h1, ...intro] = top.split("\n");
  const sections = {};
  rest.forEach((part) => {
    const [heading, ...body] = part.split("\n");
    sections[heading.slice(3)] = toBlocks(body.join("\n"));
  });
  const faqs = [];
  (sections[FAQ_TITLE] || []).forEach((block) => {
    if (block.type === "h3") faqs.push({ q: block.text, a: "" });
    else faqs[faqs.length - 1].a += `${faqs[faqs.length - 1].a && " "}${plainText(block.text)}`;
  });
  return { h1: h1.slice(2), intro: toBlocks(intro.join("\n")), sections, faqs };
};

const INLINE = /(\*\*\[[^\]]+\]\([^)]+\)\*\*|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;

export const Inline = ({ text }) =>
  text.split(INLINE).map((part, i) => {
    const link = part.match(/^(\*\*)?\[([^\]]+)\]\(([^)]+)\)/);
    if (link) {
      const [, bold, label, href] = link;
      if (href.startsWith("http")) {
        return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="tw-font-medium tw-text-black tw-underline">{label}</a>;
      }
      return (
        <Link
          key={i}
          to={href}
          className={
            bold
              ? "tw-mr-2 tw-inline-block tw-rounded-lg tw-bg-[#ffd700] tw-px-5 tw-py-2.5 tw-font-bold tw-text-black tw-no-underline hover:tw-bg-yellow-400"
              : "tw-font-medium tw-text-black tw-underline"
          }
        >
          {label}
        </Link>
      );
    }
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });

// Wide tables scroll sideways inside their own box, never the whole page.
// Tables with only short values need no minimum width, so they fit on a phone.
const isWide = (head, rows) => head.length > 2 && rows.flat().some((cell) => plainText(cell).length > 14);

const Table = ({ head, rows, label }) => (
  <div
    role="region"
    aria-label={label}
    tabIndex={0}
    className="tw-mb-5 tw-overflow-x-auto tw-rounded-lg tw-border tw-border-gray-200"
  >
    <table
      className="tw-w-full tw-bg-white tw-text-left tw-text-sm md:tw-text-base"
      style={{ minWidth: isWide(head, rows) ? head.length * 140 : undefined }}
    >
      <thead className="tw-bg-black tw-text-white">
        <tr>
          {head.map((cell) => <th key={cell} scope="col" className="tw-p-3">{cell}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join("|")} className="tw-border-t tw-border-gray-200 tw-align-top">
            {row.map((cell, i) => (
              <td key={i} className={`tw-p-3 ${i === 0 ? "tw-font-semibold" : ""}`}><Inline text={cell} /></td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// "v = Q / (A × PF)" on a line of its own
const isFormula = (text) => /^\w+ = .*[^.]$/.test(text);

export const Blocks = ({ blocks, label }) =>
  blocks.map((block, i) => {
    switch (block.type) {
      case "h3":
        return <h3 key={i} className="tw-mb-2 tw-mt-6 tw-text-lg tw-font-bold tw-text-black">{block.text}</h3>;
      case "table":
        return <Table key={i} {...block} label={label} />;
      case "ul":
      case "ol": {
        const List = block.type;
        return (
          <List key={i} className={`tw-mb-4 tw-space-y-1.5 tw-pl-6 ${List === "ul" ? "tw-list-disc" : "tw-list-decimal"}`}>
            {block.items.map((item) => <li key={item}><Inline text={item} /></li>)}
          </List>
        );
      }
      default:
        return isFormula(block.text) ? (
          <p key={i} className="tw-mb-4 tw-break-words tw-rounded-lg tw-bg-gray-100 tw-px-4 tw-py-3 tw-font-mono tw-text-sm tw-text-black">{block.text}</p>
        ) : (
          <p key={i} className="tw-mb-4"><Inline text={block.text} /></p>
        );
    }
  });

export const CopyHeading = ({ children }) => (
  <h2 className="tw-mb-5 tw-text-2xl tw-font-bold tw-text-black md:tw-text-3xl">
    {children}
    <span className="tw-mt-3 tw-block tw-h-1.5 tw-w-20 tw-rounded-full tw-bg-[#ffd700]" />
  </h2>
);

// The sections named in `titles`, or all of them
export const CopySections = ({ copy, titles = Object.keys(copy.sections) }) =>
  titles.map((title) => (
    <section key={title} className="tw-mb-10 tw-leading-relaxed tw-text-gray-700 last:tw-mb-0">
      <CopyHeading>{title}</CopyHeading>
      <Blocks blocks={copy.sections[title]} label={title} />
    </section>
  ));

export const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
  />
);

// faqs: [{ q, a }], both plain text
export const FaqJsonLd = ({ faqs }) => (
  <JsonLd
    data={{
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    }}
  />
);

// The breadcrumb data is added by scripts/prerender-routes.js
export const CopyJsonLd = ({ copy }) => (
  <>
    <JsonLd
      data={{
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "IOTAFLOW Systems Pvt. Ltd",
        url: SITE_URL,
        logo: `${SITE_URL}/logo512.png`,
        sameAs: [
          "https://www.linkedin.com/company/iota-flow-systems-private-limited/",
          "https://www.instagram.com/iotaflow_systems/",
          "https://x.com/iotaflowsystem",
          "https://www.youtube.com/@iotaflow7013",
        ],
      }}
    />
    <FaqJsonLd faqs={copy.faqs} />
  </>
);
