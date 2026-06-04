// SchedulePicker (P1-D) — the single date + time-window picker shared by BOTH the
// customer-facing Install Portal (Stage 5) and the rep-facing per-product
// scheduling accordion (Stage 3). DRY: one implementation, two consumers.
//
// - Date picker bounded by [minDate, maxDate]. maxDate = the install deadline;
//   dates past it are disabled by the native <input type="date" max>. minDate
//   defaults to tomorrow (the portal's one-day buffer convention). With no
//   deadline, falls back to 60 days out + a soft note.
// - Per selected date: 4 standard 2-hour windows (8–10, 10–12, 12–2, 2–4) styled
//   YELLOW, plus a single AFTER-HOURS window (4–6pm) styled RED so it reads as a
//   premium / non-default option on both surfaces.
// - value is an array of "YYYY-MM-DD|HH:MM" keys (same format the portal already
//   stores), so multiple windows across multiple dates can be offered.

import { useState } from "react";

const STANDARD_SLOTS = [
  ["08:00", "8–10am"],
  ["10:00", "10am–12pm"],
  ["12:00", "12–2pm"],
  ["14:00", "2–4pm"],
];
const AFTER_HOURS_SLOT = ["16:00", "4–6pm"];
const SLOT_LABEL = Object.fromEntries([...STANDARD_SLOTS, AFTER_HOURS_SLOT]);

const pad2 = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
function addDays(base, n) { const d = new Date(base); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
function prettyDate(yyyymmdd) {
  const [y, m, d] = yyyymmdd.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

const baseChip = {
  borderRadius: 8,
  padding: "9px 12px",
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
  lineHeight: 1.1,
  transition: "all .12s",
};
// Yellow = standard. Red = after-hours (visually distinct border + fill).
const yellowOff = { ...baseChip, border: "1px solid #E0B83A", background: "#FFF7E0", color: "#7A5B00" };
const yellowOn = { ...baseChip, border: "1px solid #B9860B", background: "#FFD970", color: "#3F2E00" };
const redOff = { ...baseChip, border: "1px solid #D9534F", background: "#FBE9E7", color: "#922B21" };
const redOn = { ...baseChip, border: "2px solid #922B21", background: "#F0A39C", color: "#5A140D" };

/**
 * @param {Object} props
 * @param {string[]} props.value             selected "YYYY-MM-DD|HH:MM" keys
 * @param {(next: string[]) => void} props.onChange
 * @param {"rep_capture"|"customer_facing"} [props.mode]
 * @param {string} [props.maxDate]           install deadline (YYYY-MM-DD); dates past it disabled
 * @param {string} [props.minDate]           earliest selectable date (YYYY-MM-DD); default tomorrow
 */
export default function SchedulePicker({ value = [], onChange, mode = "customer_facing", maxDate, minDate }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const minStr = minDate || ymd(addDays(today, 1)); // tomorrow buffer (preserved convention)
  const noDeadline = !maxDate;
  const maxStr = maxDate || ymd(addDays(today, 60));

  const [date, setDate] = useState("");
  const sel = new Set(value);
  const keyOf = (d, time) => `${d}|${time}`;
  const toggle = (time) => {
    if (!date) return;
    const k = keyOf(date, time);
    onChange(sel.has(k) ? value.filter((x) => x !== k) : [...value, k]);
  };

  const isRep = mode === "rep_capture";

  // selected windows grouped by date, sorted.
  const byDate = {};
  for (const k of value) { const [d, t] = k.split("|"); (byDate[d] = byDate[d] || []).push(t); }
  const selectedDates = Object.keys(byDate).sort();

  return (
    <div>
      <div className="hb-field" style={{ maxWidth: 240, marginBottom: 10 }}>
        <label>{isRep ? "Date the customer wants" : "Pick a date"}</label>
        <input type="date" value={date} min={minStr} max={maxStr} onChange={(e) => setDate(e.target.value)} />
      </div>
      {noDeadline && (
        <p className="hb-help" style={{ fontSize: 11.5, marginTop: -4, marginBottom: 10 }}>
          No target date set — showing 60 days. Set one in Stage 2 for tighter scheduling.
        </p>
      )}

      {date && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ink2)", marginBottom: 8 }}>
            {isRep ? "Which window?" : "Which 2-hour windows work?"} <span style={{ textTransform: "none", letterSpacing: 0 }}>· {prettyDate(date)}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "flex-start" }}>
            {STANDARD_SLOTS.map(([t, lab]) => {
              const on = sel.has(keyOf(date, t));
              return <button key={t} type="button" style={on ? yellowOn : yellowOff} onClick={() => toggle(t)}>{lab}</button>;
            })}
            {(() => {
              const [t, lab] = AFTER_HOURS_SLOT;
              const on = sel.has(keyOf(date, t));
              return (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                  <button type="button" style={on ? redOn : redOff} onClick={() => toggle(t)}>{lab}</button>
                  <span style={{ fontSize: 10, color: "#922B21", fontWeight: 600 }}>After-hours</span>
                </div>
              );
            })()}
          </div>
          <p className="hb-help" style={{ fontSize: 11, marginTop: 8 }}>After-hours (4–6pm) carries a premium rate — confirm with the customer before scheduling.</p>
        </div>
      )}

      {selectedDates.length > 0 && (
        <div className="hb-mono" style={{ fontSize: 12, color: "var(--ink2)", borderTop: "1px solid var(--line)", paddingTop: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span><b style={{ color: "var(--ink)" }}>{value.length} window{value.length > 1 ? "s" : ""}</b> across {selectedDates.length} day{selectedDates.length > 1 ? "s" : ""}</span>
            <button type="button" className="hb-btn ghost sm" onClick={() => onChange([])}>Clear all</button>
          </div>
          {selectedDates.map((d) => (
            <div key={d} style={{ marginBottom: 2 }}>
              {prettyDate(d)} — {byDate[d].sort().map((t) => SLOT_LABEL[t] || t).join(", ")}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
