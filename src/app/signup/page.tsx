import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create account — ElectriSave",
  description:
    "Create a free ElectriSave account to follow area-wise load shedding, register your appliances, and get lower-watt swap ideas.",
};

export default function SignupPage() {
  return (
    <AuthShell variant="signup">
      <SignupForm />
    </AuthShell>
  );
}
