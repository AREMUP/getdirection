import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CourseFinder } from "@/components/CourseFinder";
import { MBBSFocus } from "@/components/MBBSFocus";
import { DestinationsGrid } from "@/components/DestinationsGrid";
import { VisaChecklist } from "@/components/VisaChecklist";
import { Services } from "@/components/Services";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { TalkToExpertModal } from "@/components/TalkToExpertModal";

export default function LandingPage() {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalInitial, setModalInitial] = useState(null);

    const openModal = (initial = null) => {
        setModalInitial(initial);
        setModalOpen(true);
    };

    const scrollTo = (href) => {
        const el = document.querySelector(href);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 76;
            window.scrollTo({ top, behavior: "smooth" });
        }
    };

    return (
        <div className="min-h-screen bg-[var(--gd-surface-2)]">
            <Navbar onOpenTalkToExpert={() => openModal()} />
            <main>
                <Hero onOpenTalkToExpert={() => openModal()} onScrollTo={scrollTo} />
                <CourseFinder onApplyEligibility={(uni) => openModal(uni)} />
                <MBBSFocus onApply={(uni) => openModal(uni)} />
                <DestinationsGrid />
                <VisaChecklist />
                <Services />
                <Reviews />
            </main>
            <Footer />
            <FloatingWidgets onOpenTalkToExpert={() => openModal()} />
            <TalkToExpertModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                initial={modalInitial}
            />
        </div>
    );
}
