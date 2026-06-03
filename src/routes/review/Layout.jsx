import { Outlet } from "react-router-dom";
import { ClerkLoading, ClerkLoaded } from "@clerk/clerk-react";

// Outlet wrapper for every /review route. ClerkLoading/ClerkLoaded suppress the
// unauthenticated flicker before Clerk has resolved the session.
export default function Layout() {
  return (
    <div style={styles.shell}>
      <ClerkLoading>
        <div style={styles.center}>
          <div style={styles.muted}>Loading…</div>
        </div>
      </ClerkLoading>
      <ClerkLoaded>
        <Outlet />
      </ClerkLoaded>
    </div>
  );
}

const styles = {
  shell: {
    minHeight: "100vh",
    background: "#0f172a",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  center: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  muted: { color: "#94a3b8", fontSize: "14px" },
};
