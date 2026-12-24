import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in — ElectriSave",
  description:
    "Log in to ElectriSave to check your area's load-shedding schedule, manage your appliances, and keep cutting your electricity bill.",
};

export default function LoginPage() {
  return (
    <AuthShell variant="login">
      <LoginForm />
    </AuthShell>
  );
}
