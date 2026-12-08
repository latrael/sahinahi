"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { createSession, destroySession, getUser, hashPassword, verifyPassword } from "@/lib/auth";
import { getTitle } from "@/lib/titles";

export type FormState = { error?: string; ok?: string } | undefined;

function safeNext(v: FormDataEntryValue | null) {
  const s = typeof v === "string" ? v : "";
  return s.startsWith("/") && !s.startsWith("//") ? s : "/";
}

export async function signup(_: FormState, form: FormData): Promise<FormState> {
  const username = String(form.get("username") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!/^[a-z0-9_.]{3,20}$/.test(username))
    return { error: "Username must be 3 to 20 letters, numbers, dots or underscores." };
  if (name.length < 1 || name.length > 40) return { error: "Please enter your name." };
  if (password.length < 6) return { error: "Password must be at least 6 characters." };

  const existing = await sql`select 1 from users where username = ${username}`;
  if (existing.length) return { error: "That username is taken." };

  const hash = await hashPassword(password);
  const [row] = await sql`insert into users (username, name, password_hash) values (${username}, ${name}, ${hash}) returning id`;
  await createSession(row.id as number);
  redirect(safeNext(form.get("next")));
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const username = String(form.get("username") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const [row] = await sql`select id, password_hash from users where username = ${username} and not is_seed`;
  if (!row || !(await verifyPassword(password, row.password_hash as string)))
    return { error: "Wrong username or password." };
  await createSession(row.id as number);
  redirect(safeNext(form.get("next")));
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function rate(_: FormState, form: FormData): Promise<FormState> {
  const user = await getUser();
  if (!user) return { error: "Sign in to rate." };

  const slug = String(form.get("slug") ?? "");
  const verdict = String(form.get("verdict") ?? "");
  const review = String(form.get("review") ?? "").trim().slice(0, 280);

  if (!getTitle(slug)) return { error: "Unknown title." };
  if (verdict !== "sahi" && verdict !== "nahi") return { error: "Pick Sahi or Nahi." };

  await sql`
    insert into ratings (user_id, title_slug, sahi, review)
    values (${user.id}, ${slug}, ${verdict === "sahi"}, ${review || null})
    on conflict (user_id, title_slug)
    do update set sahi = excluded.sahi, review = excluded.review, updated_at = now()`;

  revalidatePath("/", "layout");
  return { ok: "Saved. Your verdict is counted in the audience score." };
}

export async function unrate(slug: string) {
  const user = await getUser();
  if (!user) return;
  await sql`delete from ratings where user_id = ${user.id} and title_slug = ${slug}`;
  revalidatePath("/", "layout");
}
