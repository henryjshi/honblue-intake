import { SignOutButton, useUser } from "@clerk/clerk-react";

// Shown when a signed-in user's email is outside the @honblue.com allowlist.
export default function AccessDenied() {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  return (
    <div style={styles.center}>
      <div style={styles.card}>
        <div style={styles.title}>Access restricted</div>
        <p style={styles.body}>
          Access restricted to HONBLUE SMEs. Contact{" "}
          <a href="mailto:henry@honblue.com" style={styles.link}>
            henry@honblue.com
          </a>{" "}
          for access.
        </p>
        {email && <div style={styles.muted}>Signed in as {email}</div>}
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
  body: { fontSize: "14px", color: "#334155", lineHeight: 1.5, margin: 0 },
  link: { color: "#2563eb", textDecoration: "none" },
  muted: { fontSize: "13px", color: "#64748b" },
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
