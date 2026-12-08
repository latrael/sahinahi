import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Create account" };

export default async function Signup({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next = "/" } = await searchParams;
  if (await getUser()) redirect(next.startsWith("/") ? next : "/");
  return (
    <div className="wrap">
      <div className="auth">
        <h1>Create account</h1>
        <p>Your verdicts count toward every title&apos;s audience score.</p>
        <AuthForm mode="signup" next={next} />
      </div>
    </div>
  );
}
