// Outsource partner display labels (P11 / Batch 5). Rep-facing only — partner names
// never appear on the Customer Quote (see src/lib/scrub.js).
export const PARTNER_LABELS = {
  orbus: "Orbus",
  ws_display: "WS Display",
  testrite: "Testrite",
  outwater_plastics: "Outwater Plastics",
  accent_signage: "Accent Signage",
  johnson_plastics_plus: "Johnson Plastics Plus",
  hyble: "Hyble",
  vista_system: "Vista System",
};
export function partnerLabel(partnerId) {
  if (!partnerId) return "partner (TBD)";
  return PARTNER_LABELS[partnerId] || partnerId;
}
