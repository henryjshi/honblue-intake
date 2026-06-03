import { SignOutButton, useUser } from "@clerk/clerk-react";

// Placeholder landing page for the SME review console. The dashboard arrives in R5.
export default function Home() {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  return (
    <div style={styles.center}>
      <div style={styles.card}>
        <div style={styles.title}>HONBLUE SME Review</div>
        <p style={styles.body}>
          Signed in as <strong>{email}</strong>
        </p>
        <p style={styles.muted}>Review console — dashboard coming in R5.</p>
        <SignOutButton redirectUrl="/review/sign-in">
          <button style={styles.button}>Sign out</button>
        </SignOutButton>
      </div>
    </div>
  );
}

const styles = {
  center: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
  },
  card: {
    background: "#fff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    width: "360px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: { fontSize: "20px", fontWeight: 600, color: "#0f172a" },
  body: { fontSize: "14px", color: "#334155", margin: 0 },
  muted: { fontSize: "13px", color: "#64748b", margin: 0 },
  button: {
    padding: "10px 14px",
    fontSize: "15px",
    fontWeight: 500,
    background: "#0f172a",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    alignSelf: "flex-start",
  },
};
