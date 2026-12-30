import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BrandMark } from "@/components/brand/mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SignedIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

const NAV = [
  { to: "/developments", label: "Developments" },
  { to: "/decide", label: "Now or wait" },
  { to: "/guide", label: "Living here" },
  { to: "/whats-new", label: "The latest" },
] as const;
const MORE = [
  { to: "/palatka-new-construction", label: "New construction" },
  { to: "/east-palatka-developments", label: "East Palatka" },
  { to: "/putnam-county-development-tracker", label: "Putnam FL tracker" },
  { to: "/address", label: "Check an address" },
  { to: "/house", label: "Shop essentials" },
  { to: "/faq", label: "Common questions" },
  { to: "/about", label: "Sources & approach" },
] as const;

function AuthSlot() {
  const { user, isPending } = useCurrentUserState();
  if (isPending || !user) return null;
  return (
    <div className="auth-slot">
      <Link to="/admin">Admin</Link>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="edition">
        <div className="wrap">
          <span>Independent local intelligence</span>
          <span>Palatka · East Palatka · Putnam County, FL</span>
          <span>Public records. Local perspective.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap site-header-row">
          <Link to="/" className="brand" aria-label="Palatka Homes Report home">
            <BrandMark className="brand-mark" />
            <span className="brand-name">
              Palatka <span>Homes Report</span>
            </span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <AuthSlot />
          </nav>
          <div className="site-header-tools">
            <Link className="shop-link" to="/house">
              <ShoppingBag aria-hidden="true" />
              Shop essentials
            </Link>
            <ThemeToggle />
            <button
              type="button"
              className="icon-button menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="report-mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav
          id="report-mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
          hidden={!open}
        >
          <div className="wrap">
            <ul className="mobile-nav-main">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mobile-nav-more">
              {MORE.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <AuthSlot />
          </div>
        </nav>
      </header>
    </>
  );
}
