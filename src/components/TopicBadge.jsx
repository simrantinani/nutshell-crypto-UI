export default function TopicBadge({ node }) {
  const warning = {
    broken: "Do not use",
    legacy: "Legacy",
    caution: "Caution",
    research: "Research",
  }[node.status];
  return (
    <>
      {node.stage === "Internet-Draft" && <span className="ml-2 text-xs font-semibold">Draft</span>}
      {warning && <span className="ml-2 inline-block rounded bg-amber-100 px-1 text-xs font-semibold text-amber-950">{warning}</span>}
    </>
  );
}
