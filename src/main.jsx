import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import PasswordGate from "./PasswordGate.jsx";
import ReviewApp from "./routes/review/ReviewApp.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* SME review console — Clerk auth, @honblue.com allowlist. */}
        <Route path="/review/*" element={<ReviewApp />} />
        {/* Existing sales intake prototype — unchanged, password-gated. */}
        <Route
          path="/*"
          element={
            <PasswordGate>
              <App />
            </PasswordGate>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
