import { Routes, Route, useNavigate } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import Layout from "./Layout.jsx";
import SignIn from "./SignIn.jsx";
import AccessDenied from "./AccessDenied.jsx";
import Home from "./Home.jsx";
import RequireSMEAccess from "./RequireSMEAccess.jsx";

// Publishable key is injected at build by Vite. Scoped to the /review subtree so the
// existing intake app at "/" runs even before Clerk keys are configured.
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function ReviewApp() {
  const navigate = useNavigate();

  if (!PUBLISHABLE_KEY) return <MissingKeyNotice />;

  return (
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      // Route Clerk's internal navigations through React Router.
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
      signInUrl="/review/sign-in"
      afterSignOutUrl="/review/sign-in"
    >
      {/* Paths here resolve relative to /review (this tree is mounted at /review/*). */}
      <Routes>
        <Route element={<Layout />}>
          {/* Unguarded */}
          <Route path="sign-in/*" element={<SignIn />} />
          <Route path="access-denied" element={<AccessDenied />} />
          {/* @honblue.com only */}
          <Route element={<RequireSMEAccess />}>
            <Route index element={<Home />} />
          </Route>
        </Route>
      </Routes>
    </ClerkProvider>
  );
}

function MissingKeyNotice() {
  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.title}>SME review not configured</div>
        <p style={styles.body}>
          <code>VITE_CLERK_PUBLISHABLE_KEY</code> is not set. Add it to{" "}
          <code>.env.local</code> (see <code>.env.example</code>) and restart the dev
          server to enable the review console.
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0f172a",
    fontFamily: "system-ui, -apple-system, sans-serif",
    padding: "24px",
  },
  card: {
    background: "#fff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    maxWidth: "420px",
  },
  title: { fontSize: "18px", fontWeight: 600, color: "#0f172a", marginBottom: "8px" },
  body: { fontSize: "14px", color: "#334155", lineHeight: 1.5 },
};
