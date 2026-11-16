import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav } from "@/config/site";
import { useCart } from "@/lib/cart/cart-provider";
import { ThemeToggle } from "./ThemeToggle";

const accountLinks = [
  { to: "/my-maz", label: "My MAZ" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
] as const;

export function SiteHeader() {
  const { count, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <div className="container-maz flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
              activeProps={{ className: "!text-foreground bg-secondary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="relative" onClick={() => setOpen(true)} aria-label={`Open bag, ${count} items`}>
            <ShoppingBag />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-honey px-1 text-[0.65rem] font-bold text-honey-foreground">
                {count}
              </span>
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Account menu" className="hidden md:inline-flex">
                <UserRound />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 rounded-2xl">
              <DropdownMenuLabel className="text-xs text-muted-foreground">Your MAZ account</DropdownMenuLabel>
              {accountLinks.map((l) => (
                <DropdownMenuItem key={l.to} asChild>
                  <Link to={l.to}>{l.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/login">Log in</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/signup">Create account</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[85vw] flex-col gap-6 bg-background">
              <SheetHeader>
                <SheetTitle className="text-left font-display text-2xl">Where to?</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                <MobileLink to="/" onClick={() => setMobileOpen(false)}>Home</MobileLink>
                {mainNav.map((item) => (
                  <MobileLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </MobileLink>
                ))}
              </nav>
              <div className="border-t pt-4">
                <p className="eyebrow mb-2 text-muted-foreground">Account</p>
                <div className="flex flex-col gap-1">
                  {accountLinks.map((l) => (
                    <MobileLink key={l.to} to={l.to} onClick={() => setMobileOpen(false)} small>
                      {l.label}
                    </MobileLink>
                  ))}
                </div>
              </div>
              <div className="mt-auto flex gap-2">
                <Button asChild variant="outline" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Link to="/signup">Join MAZ</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileLink({ to, children, onClick, small }: { to: string; children: React.ReactNode; onClick: () => void; small?: boolean }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={small ? "rounded-xl px-3 py-2 text-base font-medium hover:bg-muted" : "rounded-2xl px-3 py-3 font-display text-2xl hover:bg-muted"}
      activeProps={{ className: "bg-secondary" }}
      activeOptions={{ exact: to === "/" }}
    >
      {children}
    </Link>
  );
}
