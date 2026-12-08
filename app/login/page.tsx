import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next = "/" } = await searchParams;
  if (await getUser()) redirect(next.startsWith("/") ? next : "/");
  return (
    <div className="wrap">
      <div className="auth">
        <h1>Sign in</h1>
        <p>Rate titles Sahi or Nahi and write short reviews.</p>
        <AuthForm mode="login" next={next} />
      </div>
    </div>
  );
}
