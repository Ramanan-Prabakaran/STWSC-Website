"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Clock, MapPin, Mail, ShieldCheck } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const desktopRoutes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/models", label: "Models" },
  { href: "/achievements", label: "Achievements" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const mobileRoutes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/models", label: "Models" },
  { href: "/achievements", label: "Achievements" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col shadow-sm">
      {/* TOP BAR (Option 1) */}
      <div className="w-full bg-[#0f172a] text-white/90 py-2 border-b border-white/5 hidden md:block">
        <div className="container mx-auto px-4 flex justify-center gap-6 md:gap-10 items-center text-[13px] font-medium tracking-wide">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <span>Mon-Sat: 7:30 AM – 8:30 PM <span className="text-white/50 ml-1 hidden sm:inline">| Sun: Closed</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-1.5 border-l border-white/20 pl-6 md:pl-10">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>Pondicherry, India</span>
          </div>
          <a href="mailto:shankartwowheelerservice@gmail.com" className="hidden lg:flex items-center gap-1.5 border-l border-white/20 pl-6 md:pl-10 hover:text-primary transition-colors">
            <Mail className="w-3.5 h-3.5 text-primary" />
            <span>shankartwowheelerservice@gmail.com</span>
          </a>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="w-full bg-background border-b">
        <div className="w-full flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Left Side: Logo + Info + Nav (Option 2 & Option 3) */}
          <div className="flex items-center gap-4 xl:gap-6">
            <Link href="/" className="flex items-center shrink-0">
              <img src="/images/logo-cropped.png" alt="STWSC Logo" className="h-16 w-auto object-contain mix-blend-multiply" />
            </Link>

            {/* Certification / Status Badge Group */}
            <div className="hidden lg:flex items-center gap-3.5">
              <div className="w-[2px] h-[28px] bg-primary/80 rounded-full shrink-0" />
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-primary fill-primary/10 mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <div className="text-sm font-bold text-foreground leading-tight">
                    Certified Specialists
                  </div>
                  <span className="text-xs text-muted-foreground font-medium tracking-wide leading-tight mt-0.5">
                    Serving since 2009
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Nav (Option 3 - Left Aligned) */}
            <nav className="hidden xl:flex items-center gap-6 xl:gap-8 ml-2 xl:ml-4">
              {desktopRoutes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`text-[15px] font-medium tracking-wide transition-colors hover:text-primary relative group py-2 ${pathname === route.href ? "text-primary font-semibold" : "text-foreground/80"
                    }`}
                >
                  {route.label}
                  {/* Hover underline effect */}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-300 ${pathname === route.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}></span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Side: CTAs */}
          <div className="hidden xl:flex items-center gap-4 ml-auto">
            <Link href="tel:+919345425790" className={buttonVariants({ variant: "outline", size: "default", className: "border-primary/20 hover:bg-primary/5" })}>
              <Phone className="mr-2 h-4 w-4 text-primary" /> <span className="font-semibold">Call Now</span>
            </Link>
            <Link href="/contact" className={buttonVariants({ size: "default", className: "shadow-md hover:shadow-lg transition-all" })}>
              Book Service
            </Link>
          </div>

          {/* Mobile Nav */}
          <div className="xl:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger className="xl:hidden" render={<Button variant="ghost" size="icon" aria-label="Menu" />}>
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {mobileRoutes.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium transition-colors hover:text-primary ${pathname === route.href ? "text-primary" : "text-foreground/80"
                        }`}
                    >
                      {route.label}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-3 mt-6 pt-6 border-t">
                    <Link href="/contact" onClick={() => setIsOpen(false)} className={buttonVariants({ className: "w-full" })}>
                      Book Service
                    </Link>
                    <Link href="tel:+919345425790" onClick={() => setIsOpen(false)} className={buttonVariants({ variant: "outline", className: "w-full" })}>
                      <Phone className="mr-2 h-4 w-4" /> Call Now
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  );
}
