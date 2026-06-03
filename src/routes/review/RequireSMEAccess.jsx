import { Navigate, Outlet } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";

// App-level allowlist: only HONBLUE email addresses may reach the SME console.
// (Belt-and-suspenders — the API re-checks server-side in later prompts.)
const ALLOWED_DOMAIN = "@honblue.com";

export default function RequireSMEAccess() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  // Layout already gates rendering behind <ClerkLoaded>, but guard defensively.
  if (!isLoaded) return null;

  if (!isSignedIn) return <Navigate to="/review/sign-in" replace />;

  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  if (!email.toLowerCase().endsWith(ALLOWED_DOMAIN)) {
    return <Navigate to="/review/access-denied" replace />;
  }

  return <Outlet />;
}
