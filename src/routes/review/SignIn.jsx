import { SignIn as ClerkSignIn } from "@clerk/clerk-react";

// Email magic-link only / no social providers is configured in the Clerk Dashboard
// (User & Authentication → Email, Phone, Username → enable "Email verification link",
// disable social connections). The component renders whatever the instance enables.
export default function SignIn() {
  return (
    <div style={styles.center}>
      <ClerkSignIn
        routing="path"
        path="/review/sign-in"
        signUpUrl="/review/sign-in"
        fallbackRedirectUrl="/review"
      />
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
};
