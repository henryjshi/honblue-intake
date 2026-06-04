// ProductSpecForm — KB-driven Stage 3 spec form (P1-B field order + P1-C file
// gating + P7-B form-from-product engine). Renders fields in spec v3 §4 order:
//   a. discriminator questions (from productForms[id])
//   b. qty + size (size_constraints helper + seam warning)
//   c. substrate tier chips (eligible_substrates)
//   d. files (gated by whether the resolved composition has a print workflow)
//   e. indoor / outdoor (only when the product spans both)
//   f. finishing (laminate options from the resolved composition)
//   g. install address + delivery method (P1-E / P1-F)
//   h. scheduling — inline calendar by default when fulfillment is install (P1-D / P1-D2)
//   i. notes to planner / production
//
// Pricing: per the agreed scope, committed parts are marked "pricing pending"
// (lifespanKey null) — the estimator→KB-composition wiring lands in a later prompt.

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAll, queryKeys } from "../../lib/api.js";
import { SUBSTRATE_TIER } from "../../lib/kb-shapes.js";
import { getProductForm, isPriorityProduct } from "../../lib/intake/productForms/index.js";
import SchedulePicker from "./SchedulePicker.jsx";

const TIER_ORDER = SUBSTRATE_TIER.map((t) => t.id); // budget, standard, premium, specialty
const TIER_LABEL = Object.fromEntries(SUBSTRATE_TIER.map((t) => [t.id, t.label]));
const isLaminateId = (id) => /laminate|overlaminate/i.test(String(id || ""));

// Parse size_constraints.seaming_required_above ("54_width", "48_or_96", "N/A")
// into a predicate over width/height inches.
function seamExceeded(rule, wIn, hIn) {
  const r = String(rule || "").toLowerCase();
  if (!r || r === "n/a") return false;
  const nums = (r.match(/\d+/g) || []).map(Number);
  if (!nums.length) return false;
  if (r.includes("_or_") && nums.length >= 2) return wIn > nums[0] || hIn > nums[1];
  // default: "<n>_width" → width over n (also flag height over n as a safety net)
  return wIn > nums[0] || hIn > nums[0];
}

// ── Install address + fulfillment (P1-E / P1-F) ──────────────────────────────
const EMPTY_ADDR = { street: "", city: "", state: "", zip: "" };

// CRM addresses store "HI 96815" as one field; split into state + zip.
function splitStateZip(stateZip) {
  const m = String(stateZip || "").trim().match(/^([A-Za-z]{2})\s+(.+)$/);
  return m ? { state: m[1].toUpperCase(), zip: m[2] } : { state: "", zip: String(stateZip || "").trim() };
}

// Accept either the CRM shape ({street,city,stateZip}) or an already-split shape
// ({street,city,state,zip}) and return the split shape (or null if empty).
function normalizeAddr(raw) {
  if (!raw) return null;
  const base = "stateZip" in raw ? { street: raw.street, city: raw.city, ...splitStateZip(raw.stateZip) } : { street: raw.street || "", city: raw.city || "", state: raw.state || "", zip: raw.zip || "" };
  return base.street || base.city || base.zip ? base : null;
}

function addrLine(a) {
  if (!a) return "";
  return [a.street, a.city, [a.state, a.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ");
}

// Neighbor-island detection drives the freight default. State is always "HI", so
// we key off island names + the principal neighbor-island towns (Big Island is
// matched via its towns rather than the word "Hawaii" to avoid colliding with
// O'ahu's "Hawai'i Kai"). Stub-grade heuristic — a real CRM would carry island.
const NEIGHBOR_ISLAND_RE = /\b(maui|kaua'?i|moloka'?i|lana'?i|big island|lahaina|kahului|kihei|wailea|makawao|pa'?ia|kapalua|kona|kailua-kona|hilo|waikoloa|waimea|kamuela|lihu'?e|kapa'?a|princeville|po'?ipu|hanalei|kaunakakai)\b/i;
function isNeighborIsland(a) {
  if (!a) return false;
  return NEIGHBOR_ISLAND_RE.test(`${a.street || ""} ${a.city || ""} ${a.zip || ""}`);
}

// Display order for the fulfillment dropdown (pickup → install → freight).
const FULFILLMENT_ORDER = ["will-call-oahu", "install-fulfillment-oahu", "neighbor-island-freight"];

// Fulfillment → scheduling posture (P1-D2). Install fulfillments get the inline
// calendar by default; pickup/freight have no on-site visit so scheduling is
// suppressed. (installation-delivery-service is a future-proof alias.)
const INSTALL_FULFILLMENTS = ["install-fulfillment-oahu", "installation-delivery-service"];
const NO_INSTALL_FULFILLMENTS = ["will-call-oahu", "neighbor-island-freight"];

// Small inline text-link (not a button) for the secondary skip/edit affordances.
const linkBtn = { background: "none", border: "none", padding: 0, color: "var(--ink2)", textDecoration: "underline", cursor: "pointer", fontSize: 12, fontWeight: 500 };

const chip = (active) => ({
  border: `1px solid ${active ? "var(--ink)" : "var(--line)"}`,
  background: active ? "var(--white)" : "var(--paper2)",
  color: active ? "var(--ink)" : "var(--ink2)",
  fontWeight: active ? 600 : 400,
  borderRadius: 8,
  padding: "8px 12px",
  fontSize: 13,
  cursor: "pointer",
  textAlign: "left",
  lineHeight: 1.3,
});

function Section({ n, title, optional, children }) {
  return (
    <div style={{ margin: "0 0 20px" }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 8 }}>
        {n}. {title}{optional ? <span style={{ textTransform: "none", letterSpacing: 0, opacity: .7 }}> · optional</span> : null}
      </div>
      {children}
    </div>
  );
}

export default function ProductSpecForm({ productId, appKey, productLabel, job, customer, customerAddr, onAddPart, onBack }) {
  const allQ = useQuery({ queryKey: queryKeys.all(), queryFn: fetchAll });
  const [answers, setAnswers] = useState({});
  const [schedOpen, setSchedOpen] = useState(false); // P1-D scheduling accordion (collapsed by default)
  const set = (patch) => setAnswers((a) => ({ ...a, ...patch }));

  const form = getProductForm(productId);
  const isGeneric = !!form.generic;

  // Resolve KB data from the cached /api/kb/all payload.
  const { entry, compositions, eligible, sizeC, siteSurvey, subName, isPrintWorkflow, fulfillmentOptions } = useMemo(() => {
    const entries = allQ.data?.entries || [];
    const e = entries.find((x) => x.entryType === "product" && x.id === productId);
    const subName = {}; const wfCat = {};
    for (const x of entries) {
      if (x.entryType === "substrate") subName[x.id] = x.displayName;
      if (x.entryType === "workflow") wfCat[x.id] = x.frontmatter?.workflow_category;
    }
    const fulfillmentOptions = entries
      .filter((x) => x.entryType === "fulfillment")
      .map((x) => ({ id: x.id, displayName: x.displayName }))
      .sort((a, b) => FULFILLMENT_ORDER.indexOf(a.id) - FULFILLMENT_ORDER.indexOf(b.id));
    const fm = e?.frontmatter || {};
    return {
      entry: e,
      compositions: fm.typical_compositions || [],
      eligible: fm.eligible_substrates || [],
      sizeC: fm.size_constraints || {},
      siteSurvey: (fm.site_survey || {}).requirement || "never",
      subName,
      isPrintWorkflow: (id) => wfCat[id] === "print",
      fulfillmentOptions,
    };
  }, [allQ.data, productId]);

  // Discriminator questions whose showIf is satisfied by current answers.
  const visibleQs = (form.discriminatorQuestions || []).filter((q) =>
    !q.showIf || Object.entries(q.showIf).every(([k, vals]) => vals.includes(answers[k]))
  );
  const allDiscriminatorsAnswered = visibleQs.length > 0 && visibleQs.every((q) => answers[q.id]);

  const comp = form.resolveComposition(answers, compositions);

  // Substrate tier chips: eligible_substrates minus laminate/finish entries.
  const tierChips = eligible
    .filter((s) => !isLaminateId(s.id))
    .slice()
    .sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier));
  const requiredFinishes = eligible.filter((s) => isLaminateId(s.id) && /required/i.test(s.notes || ""));

  // Default substrate: standard tier matching the resolved composition's use_context, else first standard, else first.
  const defaultSub = useMemo(() => {
    if (!tierChips.length) return null;
    const uc = comp?.use_context;
    return (
      tierChips.find((s) => s.tier === "standard" && s.use_context === uc) ||
      tierChips.find((s) => s.tier === "standard") ||
      tierChips[0]
    );
  }, [tierChips, comp]);
  const selectedSub = answers.substrateId || defaultSub?.id || "";

  // Indoor/Outdoor field shows only when the product spans both.
  const spansIO = useMemo(() => {
    const ucs = compositions.map((c) => String(c.use_context || ""));
    return ucs.some((u) => u.startsWith("indoor")) && ucs.some((u) => u.startsWith("outdoor"));
  }, [compositions]);
  const ioValue = answers.io || form.defaultIndoorOutdoor || "indoor";

  // File gating (P1-C).
  const fileRelevant = comp ? form.isFileUploadRelevant(comp, { isPrintWorkflow }) : true;
  const isFasara = !!comp && (/fasara/i.test(comp.name || "") || (comp.substrates || []).some((s) => /fasara/i.test(s.id)));

  // Finishing options = laminate substrates referenced by the resolved composition.
  const finishOptions = (comp?.substrates || [])
    .filter((s) => isLaminateId(s.id))
    .map((s) => ({ id: s.id, name: subName[s.id] || s.id }));

  // Size + seam.
  const wIn = parseFloat(answers.width) || 0;
  const hIn = parseFloat(answers.height) || 0;
  const seam = seamExceeded(sizeC.seaming_required_above, wIn, hIn);

  const qty = parseInt(answers.qty) || 0;
  const canAdd = qty > 0 && (isGeneric || allDiscriminatorsAnswered) && !!selectedSub;

  // ── g. Install address (P1-E) ──────────────────────────────────────────────
  const custAddr = useMemo(() => normalizeAddr(customerAddr), [customerAddr]);
  const properties = (customer?.properties || []).filter(Boolean);
  const hasProperties = properties.length >= 2; // multi-property hospitality
  const hasCustAddr = !!custAddr;

  // addrSource: where the in-effect address came from.
  //   "property" → a hospitality property pick | "customer" → the account address
  //   | "different" → a manually entered per-product address.
  const addrSource = answers.addrSource || (hasProperties ? "property" : hasCustAddr ? "customer" : "different");
  const propertyIdx = answers.propertyIdx ?? 0;
  const addrEdit = !!answers.addrEdit || addrSource === "different";

  // The address currently in effect (saved value, with a sensible default).
  const defaultAddr =
    hasProperties && properties[propertyIdx]
      ? { street: properties[propertyIdx].street, city: properties[propertyIdx].city, state: properties[propertyIdx].state, zip: properties[propertyIdx].zip }
      : custAddr || EMPTY_ADDR;
  const installAddr = answers.installAddr || defaultAddr;
  const setAddrField = (patch) => set({ installAddr: { ...installAddr, ...patch } });

  function pickProperty(v) {
    if (v === "__different") { set({ addrSource: "different", propertyIdx: 0, addrEdit: true, installAddr: { ...EMPTY_ADDR } }); return; }
    const i = Number(v);
    const p = properties[i];
    set({ addrSource: "property", propertyIdx: i, addrEdit: false, installAddr: { street: p.street, city: p.city, state: p.state, zip: p.zip } });
  }

  // ── g. Delivery method (P1-F) ──────────────────────────────────────────────
  // Smart default: neighbor-island address → freight; else if the resolved
  // composition installs on O'ahu → install-delivery; else customer pickup.
  const compFulfillment = (comp?.fulfillment || []).map((f) => f.id);
  const defaultFulfillment = isNeighborIsland(installAddr)
    ? "neighbor-island-freight"
    : compFulfillment.includes("install-fulfillment-oahu")
      ? "install-fulfillment-oahu"
      : "will-call-oahu";
  const fulfillmentId = answers.fulfillmentId || defaultFulfillment;

  function add() {
    const flags = [];
    flags.push({ qid: "_", type: "info", text: "KB-spec part — pricing pending (estimator → KB-composition wiring lands in a later prompt)." });
    if (seam) flags.push({ qid: "_", type: "confirm", text: `Oversize: ${String(sizeC.oversize_handling || "Exceeds unseamed width — will be produced in seamed panels.").trim()}` });
    if (siteSurvey === "always") flags.push({ qid: "_", type: "stop", text: "Site survey required before quoting (per KB site_survey: always)." });
    else if (siteSurvey === "conditional") flags.push({ qid: "_", type: "info", text: "Site survey may be required — confirm scope." });
    if (!fileRelevant) flags.push({ qid: "_", type: "info", text: isFasara ? "Catalog selection (Fasara) — no artwork upload needed; customer picks design SKU." : "Fabricated / routed option — no printed file needed." });
    // P1-D/P1-D2 scheduling: no-install fulfillment → not applicable; else rep-captured
    // slots win, otherwise default to auto-send a scheduling link.
    const noInstallFulfillment = NO_INSTALL_FULFILLMENTS.includes(fulfillmentId);
    const schedulingMode = noInstallFulfillment
      ? "not_applicable"
      : (answers.schedSlots || []).length > 0
        ? "rep_specified"
        : (answers.schedulingMode || "send_link");
    if (schedulingMode === "rep_specified") flags.push({ qid: "_", type: "info", text: `Scheduling captured on call — ${(answers.schedSlots || []).length} window(s) offered.` });
    else if (schedulingMode === "not_applicable") flags.push({ qid: "_", type: "info", text: "No on-site install for this part — scheduling handled separately." });
    else flags.push({ qid: "_", type: "info", text: "Scheduling — sending the customer a scheduling link." });
    // P1-E/P1-F: per-product install address + delivery method.
    const fulfillmentName = (fulfillmentOptions.find((f) => f.id === fulfillmentId) || {}).displayName || fulfillmentId;
    const addrStr = addrLine(installAddr);
    flags.push({ qid: "_", type: "info", text: `Delivery — ${fulfillmentName}${addrStr ? ` · install at ${addrStr}` : ""}.` });

    const blocking = flags.filter((f) => f.type === "stop");
    const status = siteSurvey === "always" ? "specialist" : "pending";
    const dimensions = { mode: "measured", w_ft: 0, w_in: wIn, h_ft: 0, h_in: hIn };
    const partAnswers = {
      ...answers,
      _partDue: job?.targetDate || "",
      _originals: String(qty),
      _copies: "0",
      dimensions,
      _partArtwork: !fileRelevant ? "catalog" : answers.fileMode === "design_help" ? "needs_design" : answers.fileMode === "not_sure" ? "unknown" : "have",
    };
    onAddPart({
      product: appKey || productId,
      label: productLabel || entry?.displayName || productId,
      answers: partAnswers,
      comp: {
        product: comp?.name || productLabel || productId,
        substrate: selectedSub,
        substrateName: subName[selectedSub] || selectedSub,
        lifespanKey: null,
        kbProductId: productId,
        kbComposition: comp?.name || null,
        specialist: siteSurvey === "always",
        pricingPending: true,
        finishing: answers.finishing || [],
      },
      flags,
      status,
      blockingCount: blocking.length,
      quantity: { originals: qty, copies: 0 },
      partDue: partAnswers._partDue,
      partArtwork: partAnswers._partArtwork,
      dueInherited: partAnswers._partDue === job?.targetDate,
      clonedFrom: null,
      kbSpec: true,
      schedulingMode, // P1-D: "send_link" (auto) | "rep_specified"
      scheduling: schedulingMode === "rep_specified" ? { slots: answers.schedSlots || [], onsite: answers.schedOnsite || "", access: answers.schedAccess || "" } : null,
      // P1-E/P1-F: per-product install address + delivery method.
      fulfillmentId,
      installAddr,
      installAddrSource: addrSource,
      installPropertyLabel: addrSource === "property" ? (properties[propertyIdx]?.label || "") : "",
    });
  }

  if (allQ.isLoading) return <div className="hb-card"><p className="hb-h">Loading spec…</p></div>;
  if (allQ.isError || !entry) return <div className="hb-card"><p className="hb-h">Couldn't load this product from the KB.</p><button className="hb-btn ghost" onClick={onBack}>← Back</button></div>;

  return (
    <div className="hb-card">
      <p className="hb-h">Spec — {productLabel || entry.displayName}{isPriorityProduct(productId) ? "" : <span className="hb-mono" style={{ fontSize: 11, marginLeft: 8, opacity: .6 }}>(generic form)</span>}</p>

      {/* Generic products: a single freeform prompt instead of branching discriminators. */}
      {isGeneric && (
        <Section n="1" title="Tell us about this product">
          <textarea value={answers.tellUs || ""} onChange={(e) => set({ tellUs: e.target.value })} placeholder="What does the customer want? Describe the application, look, and any constraints — we'll spec the details with a specialist." style={{ width: "100%", minHeight: 80 }} />
        </Section>
      )}

      {/* a. Discriminator questions (priority products). */}
      {!isGeneric && visibleQs.map((q, i) => (
        <Section key={q.id} n={String.fromCharCode(97)} title={i === 0 ? "What are we making?" : "…"}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{q.label}</div>
          {q.help && <p className="hb-help" style={{ marginTop: -4, marginBottom: 8, fontSize: 11.5 }}>{q.help}</p>}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 520 }}>
            {q.options.map((o) => (
              <button key={o.value} type="button" style={chip(answers[q.id] === o.value)} onClick={() => set({ [q.id]: o.value })}>
                {o.label}{o.note && <span style={{ display: "block", fontSize: 11, opacity: .7, fontWeight: 400 }}>{o.note}</span>}
              </button>
            ))}
          </div>
        </Section>
      ))}

      {/* b. Qty + Size. */}
      <Section n="b" title="Quantity + size">
        <div className="hb-row" style={{ gap: 14, flexWrap: "wrap", alignItems: "flex-end" }}>
          <div className="hb-field" style={{ maxWidth: 120 }}><label>Quantity</label><input value={answers.qty || ""} onChange={(e) => set({ qty: e.target.value.replace(/[^0-9]/g, "") })} placeholder="1" /></div>
          <div className="hb-field" style={{ maxWidth: 110 }}><label>Width (in)</label><input value={answers.width || ""} onChange={(e) => set({ width: e.target.value.replace(/[^0-9.]/g, "") })} placeholder="W" /></div>
          <div className="hb-field" style={{ maxWidth: 110 }}><label>Height (in)</label><input value={answers.height || ""} onChange={(e) => set({ height: e.target.value.replace(/[^0-9.]/g, "") })} placeholder="H" /></div>
        </div>
        {sizeC.max_unsemmed_in && <p className="hb-help" style={{ fontSize: 11.5, marginTop: 6 }}>Max unseamed: <b>{sizeC.max_unsemmed_in}</b>{sizeC.max_practical_in ? ` · max practical: ${sizeC.max_practical_in}` : ""}</p>}
        {seam && (
          <div className="hb-notice stop" style={{ marginTop: 8, fontSize: 12 }}>
            ⚠ Exceeds unseamed size. {String(sizeC.oversize_handling || "Produced in seamed panels.").trim()}
          </div>
        )}
      </Section>

      {/* c. Substrate tier. */}
      <Section n="c" title={isGeneric ? "Substrate" : "Substrate tier"}>
        {tierChips.length === 0 ? (
          <p className="hb-help" style={{ fontSize: 12 }}>No substrate options listed for this product — a specialist will spec the material.</p>
        ) : isGeneric ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" style={chip(true)}>{subName[defaultSub?.id] || defaultSub?.id} <span style={{ opacity: .6 }}>({TIER_LABEL[defaultSub?.tier] || "default"})</span></button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 8 }}>
            {tierChips.map((s) => (
              <button key={s.id} type="button" style={chip(selectedSub === s.id)} onClick={() => set({ substrateId: s.id })}>
                <span style={{ display: "block" }}>{subName[s.id] || s.id} <span style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".05em", opacity: .65 }}>{TIER_LABEL[s.tier] || s.tier}</span></span>
                {s.notes && <span style={{ display: "block", fontSize: 11, opacity: .7, fontWeight: 400, marginTop: 2 }}>{s.notes}</span>}
              </button>
            ))}
          </div>
        )}
        {requiredFinishes.map((s) => (
          <p key={s.id} className="hb-help" style={{ fontSize: 11.5, marginTop: 8, color: "var(--accent-d, #b00)" }}>Required: <b>{subName[s.id] || s.id}</b> — {s.notes}</p>
        ))}
      </Section>

      {/* d. Files (gated). */}
      <Section n="d" title="Files for this part">
        {!fileRelevant ? (
          isFasara ? (
            <div>
              <p style={{ fontSize: 13, margin: "0 0 8px" }}>Selecting from a catalog — Fasara design selected by SKU. <b>No file needed.</b></p>
              <div className="hb-field" style={{ maxWidth: 320 }}><label>Fasara design SKU</label><input value={answers.fasaraSku || ""} onChange={(e) => set({ fasaraSku: e.target.value })} placeholder="e.g. SH2FGCH Charcoal" /></div>
            </div>
          ) : (
            <p style={{ fontSize: 13, margin: 0 }}>This option is fabricated / routed — no printed file needed.</p>
          )
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 520 }}>
            {[
              { v: "upload", label: "I'll provide print-ready files" },
              { v: "design_help", label: "Selecting from catalog — design help", msg: "We'll provide design support; no file required." },
              { v: "not_sure", label: "Not sure yet", msg: "No worries — we'll sort files with you later." },
            ].map((o) => (
              <div key={o.v}>
                <button type="button" style={chip((answers.fileMode || "upload") === o.v)} onClick={() => set({ fileMode: o.v })}>{o.label}</button>
                {o.msg && (answers.fileMode || "upload") === o.v && <p className="hb-help" style={{ fontSize: 11.5, margin: "4px 0 0 2px" }}>{o.msg}</p>}
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* e. Indoor / Outdoor (only when product spans both). */}
      {spansIO && (
        <Section n="e" title="Indoor / outdoor">
          <div className="hb-toggle" style={{ maxWidth: 280 }}>
            <button className={ioValue === "indoor" ? "on" : ""} onClick={() => set({ io: "indoor" })}>Indoor</button>
            <button className={ioValue === "outdoor" ? "on" : ""} onClick={() => set({ io: "outdoor" })}>Outdoor</button>
          </div>
        </Section>
      )}

      {/* f. Finishing. */}
      <Section n="f" title="Finishing" optional>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {finishOptions.map((f) => {
            const sel = (answers.finishing || []).includes(f.id);
            return (
              <button key={f.id} type="button" style={chip(sel)} onClick={() => set({ finishing: sel ? (answers.finishing || []).filter((x) => x !== f.id) : [...(answers.finishing || []), f.id] })}>{f.name}</button>
            );
          })}
          <button type="button" style={chip((answers.finishing || []).length === 0)} onClick={() => set({ finishing: [] })}>No laminate</button>
        </div>
      </Section>

      {/* g. Install address + delivery (P1-E / P1-F). */}
      <Section n="g" title="Install address + delivery">
        {/* Multi-property hospitality: pick the property before showing the address. */}
        {hasProperties && (
          <div className="hb-field" style={{ maxWidth: 440, marginBottom: 12 }}>
            <label>Which property?</label>
            <select value={addrSource === "different" ? "__different" : String(propertyIdx)} onChange={(e) => pickProperty(e.target.value)}>
              {properties.map((p, i) => <option key={i} value={i}>{p.label} — {p.city}</option>)}
              <option value="__different">Use different address…</option>
            </select>
          </div>
        )}

        {/* Address: read-only summary (customer / property default) or editable fields. */}
        {!addrEdit ? (
          <div style={{ fontSize: 13 }}>
            <div style={{ marginBottom: 6 }}>{addrLine(installAddr) || <span style={{ color: "var(--ink2)" }}>No address on file.</span>}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12 }}>
              {addrSource === "customer" && <span style={{ color: "var(--ink2)" }}>Same as customer address.</span>}
              {addrSource === "property" && <span style={{ color: "var(--ink2)" }}>{properties[propertyIdx]?.label} property address.</span>}
              <button type="button" className="hb-btn ghost sm" onClick={() => set({ addrEdit: true, installAddr })}>Change</button>
            </div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1.4fr .6fr .9fr", gap: 8, maxWidth: 580 }}>
            <div className="hb-field"><label>Street</label><input value={installAddr.street} onChange={(e) => setAddrField({ street: e.target.value })} placeholder="Street address" /></div>
            <div className="hb-field"><label>City</label><input value={installAddr.city} onChange={(e) => setAddrField({ city: e.target.value })} placeholder="City" /></div>
            <div className="hb-field"><label>State</label><input value={installAddr.state} onChange={(e) => setAddrField({ state: e.target.value })} placeholder="HI" /></div>
            <div className="hb-field"><label>ZIP</label><input value={installAddr.zip} onChange={(e) => setAddrField({ zip: e.target.value })} placeholder="96815" /></div>
          </div>
        )}

        {/* Secondary escape hatch for single-address customers (hospitality has it in the dropdown). */}
        {!hasProperties && addrSource !== "different" && (
          <button type="button" className="hb-btn ghost sm" style={{ marginTop: 8 }} onClick={() => set({ addrSource: "different", addrEdit: true, installAddr: { ...EMPTY_ADDR } })}>
            Different address for this product →
          </button>
        )}

        {/* Delivery method — KB fulfillment entries, smart-defaulted by island + composition. */}
        <div className="hb-field" style={{ maxWidth: 440, marginTop: 16 }}>
          <label>Delivery method</label>
          {fulfillmentOptions.length === 0 ? (
            <p className="hb-help" style={{ fontSize: 12 }}>Couldn't load delivery options from the KB.</p>
          ) : (
            <>
              <select value={fulfillmentId} onChange={(e) => set({ fulfillmentId: e.target.value })}>
                {fulfillmentOptions.map((f) => <option key={f.id} value={f.id}>{f.displayName}</option>)}
              </select>
              {!answers.fulfillmentId && (
                <p className="hb-help" style={{ fontSize: 11.5, marginTop: 4 }}>
                  {isNeighborIsland(installAddr)
                    ? "Pre-selected: neighbor-island install address → freight."
                    : compFulfillment.includes("install-fulfillment-oahu")
                      ? "Pre-selected: this product installs on-site (O'ahu)."
                      : "Pre-selected: customer pickup."} Change if needed.
                </p>
              )}
            </>
          )}
        </div>
      </Section>
      {/* h. Scheduling (P1-D / P1-D2). Prominence now follows the resolved fulfillment:
            install → inline calendar by default (rep usually captures live on the call);
            will-call / freight → suppressed (no on-site visit);
            unset / ambiguous → the original skip-default accordion as fallback. */}
      <Section n="h" title="Scheduling" optional>
        {(() => {
          const slots = answers.schedSlots || [];
          // Shared on-site + access fields, reused by the install + accordion branches.
          const onsiteFields = (
            <>
              <div className="hb-field" style={{ marginTop: 10, maxWidth: 420 }}><label>On-site contact for install day</label><input value={answers.schedOnsite || ""} onChange={(e) => set({ schedOnsite: e.target.value })} placeholder="Name + phone" /></div>
              <div className="hb-field" style={{ marginTop: 8, maxWidth: 420 }}><label>Access notes</label><textarea value={answers.schedAccess || ""} onChange={(e) => set({ schedAccess: e.target.value })} placeholder="e.g. Gate code 4421 · check in at security desk" style={{ minHeight: 50 }} /></div>
            </>
          );

          // "Send a link" confirmation — reachable from any branch via the skip link.
          if (answers.schedulingMode === "send_link") {
            return (
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13 }}>
                <span style={{ color: "#1B5E20", fontWeight: 600 }}>✓ Scheduling will be sent to customer.</span>
                {!NO_INSTALL_FULFILLMENTS.includes(fulfillmentId) && (
                  <button type="button" style={linkBtn} onClick={() => set({ schedulingMode: undefined })}>Edit scheduling now →</button>
                )}
              </div>
            );
          }

          // Will-call / freight → no on-site install; suppress the scheduling block.
          if (NO_INSTALL_FULFILLMENTS.includes(fulfillmentId)) {
            return <p className="hb-help" style={{ fontSize: 12.5, margin: 0 }}>No on-site install for this part — scheduling handled separately.</p>;
          }

          // Install fulfillment → inline calendar, always expanded (the default state).
          if (INSTALL_FULFILLMENTS.includes(fulfillmentId)) {
            return (
              <>
                <SchedulePicker
                  mode="rep_capture"
                  value={slots}
                  onChange={(v) => set({ schedSlots: v, schedulingMode: v.length ? "rep_specified" : undefined })}
                  maxDate={job?.targetDate || ""}
                />
                {onsiteFields}
                {/* Secondary text link BELOW the picker (not a button). */}
                <div style={{ marginTop: 12 }}>
                  <button type="button" style={linkBtn} onClick={() => set({ schedulingMode: "send_link" })}>Or skip — send scheduling link to customer</button>
                </div>
              </>
            );
          }

          // Fulfillment unset / ambiguous → original skip-default accordion.
          return (
            <>
              <button type="button" onClick={() => setSchedOpen((o) => !o)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", textAlign: "left", background: "none", border: "none", padding: "8px 0", cursor: "pointer", color: "var(--ink2)", fontSize: 12.5 }}>
                <span style={{ transform: schedOpen ? "rotate(90deg)" : "none", transition: "transform .15s" }}>›</span>
                <span>Add scheduling details (optional) — or skip and we'll send a scheduling link to the customer</span>
              </button>
              {schedOpen && (
                <div style={{ marginTop: 8 }}>
                  <SchedulePicker
                    mode="rep_capture"
                    value={slots}
                    onChange={(v) => set({ schedSlots: v, schedulingMode: v.length ? "rep_specified" : undefined })}
                    maxDate={job?.targetDate || ""}
                  />
                  {onsiteFields}
                </div>
              )}
              {slots.length === 0 && (
                <button type="button" className="hb-btn ghost sm" style={{ marginTop: 8 }} onClick={() => { setSchedOpen(false); set({ schedulingMode: "send_link", schedSlots: [] }); }}>
                  Skip — send scheduling to customer
                </button>
              )}
            </>
          );
        })()}
      </Section>

      {/* i. Notes to planner / production. */}
      <Section n="i" title="Notes to planner / production" optional>
        <textarea value={answers.notes || ""} onChange={(e) => set({ notes: e.target.value })} placeholder="Internal notes for production / planning (not shown to the customer)." style={{ width: "100%", minHeight: 60 }} />
      </Section>

      <div className="hb-nav">
        <button className="hb-btn ghost" onClick={onBack}>← Back</button>
        <button className="hb-btn" disabled={!canAdd} onClick={add}>✓ Add this part</button>
      </div>
    </div>
  );
}
