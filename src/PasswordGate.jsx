import { useState, useEffect } from "react";

const PASSWORD = "H0nb1u3";
const STORAGE_KEY = "honblue-intake-unlocked";

export default function PasswordGate({ children }) {
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === "1") setUnlocked(true);
  }, []);

  if (unlocked) return children;

  const submit = (e) => {
    e.preventDefault();
    if (input === PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setUnlocked(true);
    } else {
      setError(true);
      setInput("");
    }
  };

  return (
    <div style={styles.wrap}>
      <form onSubmit={submit} style={styles.card}>
        <div style={styles.title}>HONBLUE Intake</div>
        <div style={styles.subtitle}>Enter password to continue</div>
        <input
          type="password"
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(false); }}
          autoFocus
          style={{ ...styles.input, borderColor: error ? "#c0392b" : "#cbd5e1" }}
          placeholder="Password"
        />
        {error && <div style={styles.error}>Incorrect password</div>}
        <button type="submit" style={styles.button}>Enter</button>
      </form>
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
  },
  card: {
    background: "#fff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: { fontSize: "20px", fontWeight: 600, color: "#0f172a" },
  subtitle: { fontSize: "14px", color: "#64748b", marginBottom: "8px" },
  input: {
    padding: "10px 12px",
    fontSize: "15px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    outline: "none",
  },
  error: { fontSize: "13px", color: "#c0392b" },
  button: {
    padding: "10px 14px",
    fontSize: "15px",
    fontWeight: 500,
    background: "#0f172a",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
