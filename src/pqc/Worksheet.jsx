import { useState } from "react";
import { Download } from "lucide-react";
import { controls, states, worksheetCsv } from "./audit.js";
import { metadata } from "./metadata.js";

export default function Worksheet() {
  const [scope, setScope] = useState("");
  const [records, setRecords] = useState({});
  const [filter, setFilter] = useState("");
  const update = (id, change) => setRecords(current => ({
    ...current, [id]: { ...current[id], ...change },
  }));
  const status = id => records[id]?.status ?? states[0];
  const count = state => controls.filter(([id]) => status(id) === state).length;

  function download() {
    const page = document.querySelector('link[rel="canonical"]')?.href ?? location.origin + metadata.path;
    const csv = worksheetCsv(scope, records, metadata.reviewed, page);
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], {type: "text/csv;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "pqc-review-" + metadata.reviewed + ".csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  return <>
    <p className="pq-lead">Use one worksheet per system or flow. These suggested controls help organize evidence. A completed worksheet does not establish compliance.</p>
    <p className="pq-js">Use non-sensitive identifiers only. Entries stay in this page’s memory and are lost on reload or exit. Export all rows before leaving. The CSV includes columns for the owner and due date.</p>
    <div className="pq-workbar pq-js">
      <label>Review scope<input maxLength={160} value={scope} onChange={e => setScope(e.target.value)} placeholder="System or flow ID"/></label>
      <label>Show<select value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="">All controls ({controls.length})</option>
        {states.map(s => <option key={s} value={s}>{s} ({count(s)})</option>)}
      </select></label>
      <button type="button" className="pq-action" onClick={download}><Download size={16}/> Export CSV</button>
    </div>
    <p className="pq-progress pq-js" role="status">{count("Unreviewed")} unreviewed · {count("Gap")} gaps · {count("Evidence accepted")} accepted · {count("Not applicable")} not applicable</p>
    <div className="pq-paper-only">Scope · {scope || "Unspecified"}</div>
    {controls.map(([id, section, label, criterion, evidence]) => (
      <div key={id} className="pq-check" hidden={!!filter && status(id) !== filter}>
        <h3><a href={"#" + section}>{id}</a> {label}</h3>
        <p>{criterion}</p><small>Evidence · {evidence}</small>
        <div className="pq-fields pq-js">
          <select aria-label={id + " status"} value={status(id)} onChange={e => update(id, { status: e.target.value })}>
            {states.map(s => <option key={s}>{s}</option>)}
          </select>
          <input aria-label={id + " evidence ID or reason"} maxLength={250} placeholder="Evidence ID or reason"
            value={records[id]?.evidence ?? ""} onChange={e => update(id, { evidence: e.target.value })}/>
        </div>
        <div className="pq-paper-only">{status(id)} · {records[id]?.evidence}</div>
      </div>
    ))}
    {filter && !count(filter) && <button type="button" onClick={() => setFilter("")}>No controls in this view. Show all controls</button>}
  </>;
}
