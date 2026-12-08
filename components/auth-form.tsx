"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, signup } from "@/app/actions";

export function AuthForm({ mode, next }: { mode: "login" | "signup"; next: string }) {
  const [state, action, pending] = useActionState(mode === "login" ? login : signup, undefined);
  const qs = next !== "/" ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <form action={action}>
      <input type="hidden" name="next" value={next} />
      {mode === "signup" && (
        <div className="field">
          <label htmlFor="name">Name</label>
          <input className="input" id="name" name="name" autoComplete="name" required maxLength={40} />
        </div>
      )}
      <div className="field">
        <label htmlFor="username">Username</label>
        <input
          className="input"
          id="username"
          name="username"
          autoComplete="username"
          autoCapitalize="none"
          required
          minLength={3}
          maxLength={20}
        />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          className="input"
          id="password"
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          minLength={6}
        />
      </div>
      {state?.error && <p className="error" style={{ margin: "4px 0 10px" }}>{state.error}</p>}
      <button className="btn btn-dark" disabled={pending}>
        {pending ? "One moment..." : mode === "login" ? "Sign in" : "Create account"}
      </button>
      <div className="auth-alt">
        {mode === "login" ? (
          <>
            New here? <Link href={`/signup${qs}`}>Create an account</Link>
          </>
        ) : (
          <>
            Already have an account? <Link href={`/login${qs}`}>Sign in</Link>
          </>
        )}
      </div>
    </form>
  );
}
