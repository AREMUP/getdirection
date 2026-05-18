import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS, WHATSAPP_HREF } from "@/lib/constants";

export const Navbar = ({ onOpenTalkToExpert }) => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleNavClick = (href) => {
        setOpen(false);
        if (href.startsWith("#")) {
            const el = document.querySelector(href);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 76;
                window.scrollTo({ top, behavior: "smooth" });
            }
        }
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
                scrolled ? "glass-nav-scrolled" : "glass-nav"
            }`}
            data-testid="site-navbar"
        >
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
                <a
                    href="#hero"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNavClick("#hero");
                    }}
                    className="flex items-center"
                    data-testid="nav-logo-link"
                >
                    <Logo size={34} />
                </a>

                <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => handleNavClick(link.href)}
                            className="rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-[rgba(30,58,138,0.06)] hover:text-[var(--gd-navy)]"
                            data-testid={`nav-link-${link.href.replace("#", "")}`}
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:-translate-y-0.5"
                        aria-label="Chat on WhatsApp"
                        data-testid="nav-whatsapp-link"
                    >
                        <MessageCircle className="h-5 w-5" />
                    </a>

                    <div className="pulse-ring rounded-full">
                        <Button
                            onClick={onOpenTalkToExpert}
                            className="relative h-10 rounded-full bg-[var(--gd-emerald)] px-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--gd-emerald-2)] sm:px-4"
                            data-testid="nav-talk-to-expert-button"
                        >
                            <span className="live-dot mr-2" />
                            <span className="hidden xs:inline sm:hidden">Live</span>
                            <span className="hidden sm:inline">Talk to Expert Live</span>
                            <span className="sm:hidden">Talk Live</span>
                        </Button>
                    </div>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <button
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(30,58,138,0.18)] bg-white text-[var(--gd-navy)] lg:hidden"
                                aria-label="Open menu"
                                data-testid="nav-menu-open-button"
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[86vw] sm:w-[380px]">
                            <SheetTitle className="sr-only">Navigation</SheetTitle>
                            <SheetDescription className="sr-only">Main navigation links</SheetDescription>
                            <div className="flex items-center justify-between">
                                <Logo size={34} />
                            </div>
                            <div className="mt-8 flex flex-col gap-1">
                                {NAV_LINKS.map((link) => (
                                    <button
                                        key={link.href}
                                        onClick={() => handleNavClick(link.href)}
                                        className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-left text-[15px] font-medium text-slate-800 transition-colors duration-200 hover:border-[rgba(30,58,138,0.12)] hover:bg-[rgba(30,58,138,0.04)]"
                                        data-testid={`mobile-nav-link-${link.href.replace("#", "")}`}
                                    >
                                        {link.label}
                                        <span className="text-xs text-slate-400">{`→`}</span>
                                    </button>
                                ))}
                                <a
                                    href="tel:+918015000900"
                                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-[rgba(30,58,138,0.16)] bg-white px-4 py-3 text-sm font-semibold text-[var(--gd-navy)]"
                                >
                                    <Phone className="h-4 w-4" /> +91 8015 000 900
                                </a>
                                <Button
                                    onClick={() => {
                                        setOpen(false);
                                        onOpenTalkToExpert?.();
                                    }}
                                    className="mt-2 h-12 rounded-xl bg-[var(--gd-emerald)] text-white hover:bg-[var(--gd-emerald-2)]"
                                    data-testid="mobile-nav-talk-to-expert"
                                >
                                    Talk to Expert Live
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
};
