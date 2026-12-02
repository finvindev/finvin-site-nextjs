import InvestmentBlock from "../../components/investments/InvestmentBlock";

const PAGE_TITLE = "Investments";
const PAGE_DESCRIPTION =
  "Structured investment opportunities across distressed debt, retail portfolios, wholesale debt and IBC & liquidation assets.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/investments",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/investments",
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const INVESTMENTS = [
  {
    id: "retail-portfolios",
    heading: "Investing Where Value Can Be Unlocked",
    subtext: "Structured opportunities across distressed debt, portfolios & assets.",
    subheading: "Retail Portfolios",
    tagline: "Structured. Secure. Scalable.",
    description:
      "We invest in Security Receipts, backed by a Secured Retail Portfolio. NCDs are backed by structured trades between NBFCs and ARCS",
    statValue: "₹45 Cr+",
    statCaption: "Gross Investment • FY25–26",
    image: "/images/investments/investment-1.jpg",
    imageAlt: "Retail portfolio — residential apartment complex",
  },
  {
    id: "wholesale-debt",
    heading: "Wholesale Debt for Strategic Resolution",
    subtext:
      "Asset-backed wholesale debt with strong collateral structures and resolution-led opportunities.",
    subheading: "Wholesale Debt",
    tagline: "High-value debt. Strategic resolution.",
    description:
      "We invest in debt backed by wholesale assets, alongside ARCs, where we have sector-level expertise. We focus on opportunities with a clear, actionable resolution strategy.",
    statValue: "₹33 Cr+",
    statCaption: "Gross Investment • FY25–26",
    image: "/images/investments/investment-2.jpg",
    imageAlt: "Wholesale debt — industrial warehouse facility",
  },
  {
    id: "ibc-liquidation",
    heading: "From Distressed Assets to Lasting Value",
    subtext:
      "Acquiring companies and assets through IBC liquidation and SARFAESI processes.",
    subheading: "IBC & Liquidation",
    tagline: "High-value debt. Strategic resolution.",
    description:
      "Acquisition of the Company through a resolution plan. Acquisition of assets under Liquidation. Acquisition of property under SARFAESI auction",
    statValue: "2 Assets",
    statCaption: "Currently in Acquisition",
    image: "/images/investments/investment-3.jpg",
    imageAlt: "Distressed asset transformed into a modern commercial building",
  },
];

export default function InvestmentsPage() {
  return (
    <div
      className="pt-28 sm:pt-32"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #eaf5ff 55%, #dcefff 100%)",
      }}
    >
      {INVESTMENTS.map((investment) => (
        <InvestmentBlock key={investment.heading} {...investment} />
      ))}
    </div>
  );
}
