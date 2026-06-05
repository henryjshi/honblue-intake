import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App.jsx";
import PasswordGate from "./PasswordGate.jsx";
import "./styles/tokens.css"; // Design system tokens + shared classes (P-DS1)
import ReviewApp from "./routes/review/ReviewApp.jsx";

// Shared React Query client. KB data is effectively static per deploy, so cache
// generously and don't refetch on window focus.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
  </React.StrictMode>
);
