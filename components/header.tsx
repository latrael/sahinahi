import Link from "next/link";
import { getUser } from "@/lib/auth";
import { logout } from "@/app/actions";
import { SearchIcon } from "./icons";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="SahiNahi home">
      <span className="s">Sahi</span>
      <span className="n">Nahi</span>
    </Link>
  );
}

export async function Header() {
  const user = await getUser();
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Logo />
        <nav className="nav">
          <Link href="/browse?kind=Film">Films</Link>
          <Link href="/browse?kind=Series">Series</Link>
          <Link href="/browse?certified=1">Certified Sahi</Link>
          <Link href="/browse">Browse</Link>
        </nav>
        <div className="header-right">
          <form action="/browse" className="search" role="search">
            <SearchIcon />
            <input name="q" type="search" placeholder="Search titles, cast, directors" aria-label="Search" />
          </form>
          {user ? (
            <>
              <Link href="/me" className="user-chip" title="Your ratings">
                <span className="avatar">{user.name.slice(0, 1)}</span>
                <span className="user-name">{user.name.split(" ")[0]}</span>
              </Link>
              <form action={logout} className="user-name">
                <button className="linkish">Sign out</button>
              </form>
            </>
          ) : (
            <Link href="/login" className="btn btn-dark">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
