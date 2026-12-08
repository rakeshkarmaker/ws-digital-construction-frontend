"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LoginDialog } from "./login-dialog";
import { NAV_ITEMS } from "./site-data";

export function Navbar() {
  const pathname = usePathname();
  const [hashSection, setHashSection] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  function isItemActive(href: string) {
    if (hashSection && href === hashSection) return true;
    if (href === "/") return pathname === "/" && !hashSection;
    if (!href.startsWith("#")) return pathname === href;
    return false;
  }

  function handleNavClick(href: string) {
    setHashSection(href.includes("#") ? href : null);
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-background shadow-[0px_0px_2px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex h-[90px] w-full max-w-[1920px] items-center justify-between px-4 sm:px-8 lg:px-16 xl:px-[150px]">
        <Link
          href="/"
          onClick={() => setHashSection(null)}
          className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          aria-label="WS Digital Construction home"
        >
          <Image
            src="/images/logo-dark.png"
            alt="WS Digital Construction"
            width={181}
            height={60}
            priority
            className="h-[52px] w-auto object-contain sm:h-[60px]"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={cn(
                  "rounded-md p-3 text-lg leading-[1.5] transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active ? "font-medium text-primary" : "text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <LoginDialog
              trigger={
                <Button size="xl" className="w-[133px] text-lg font-medium">
                  Login
                </Button>
              }
            />
          </div>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>WS Digital Navigation</SheetTitle>
                <SheetDescription>
                  Explore services, process, and client portal access.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-2 px-4">
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        handleNavClick(item.href);
                        setMobileOpen(false);
                      }}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-base transition-colors hover:bg-secondary hover:text-primary",
                        active
                          ? "bg-secondary font-medium text-primary"
                          : "text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-4">
                  <LoginDialog
                    trigger={
                      <Button size="xl" className="w-full text-base">
                        Login
                      </Button>
                    }
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
