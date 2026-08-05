import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { AuthLayout, authAppearance } from "@/components/auth/auth-layout";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignUpPage() {
  return <AuthLayout mode="cadastro"><SignUp appearance={authAppearance} routing="path" path="/sign-up" signInUrl="/sign-in" fallbackRedirectUrl="/conta"/></AuthLayout>;
}
