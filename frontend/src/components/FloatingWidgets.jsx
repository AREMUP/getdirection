import React from "react";
import { MessageCircle, Headphones } from "lucide-react";
import { WHATSAPP_HREF } from "@/lib/constants";

export const FloatingWidgets = ({ onOpenTalkToExpert }) => {
    return (
        <>
            {/* WhatsApp floating button (bottom-left on mobile, bottom-right on desktop) */}
            <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="group fixed bottom-4 left-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:left-6"
                data-testid="floating-whatsapp-button"
            >
                <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366] opacity-30 blur-md transition-opacity duration-300 group-hover:opacity-50" />
                <MessageCircle className="h-6 w-6" />
            </a>

            {/* Register for Live Counseling - bottom-right pill */}
            <button
                onClick={onOpenTalkToExpert}
                className="pulse-ring group fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--gd-emerald)] px-4 py-3 text-[12.5px] font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5 sm:text-sm"
                aria-label="Register for Live Counseling"
                data-testid="floating-register-button"
            >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                    <Headphones className="h-4 w-4" />
                </span>
                <span className="hidden sm:inline">Live Counseling</span>
                <span className="sm:hidden">Live</span>
            </button>
        </>
    );
};
