import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { AuthLayout, authAppearance } from "@/components/auth/auth-layout";

export const metadata: Metadata = { title: "Entrar" };

export default function SignInPage() {
  return <AuthLayout mode="entrar"><SignIn appearance={authAppearance} routing="path" path="/sign-in" signUpUrl="/sign-up" fallbackRedirectUrl="/conta"/></AuthLayout>;
}
