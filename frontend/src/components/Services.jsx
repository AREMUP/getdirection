import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
    Compass,
    GraduationCap,
    ClipboardCheck,
    Plane,
    Banknote,
    BookOpenCheck,
} from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

const SectionKicker = ({ children }) => (
    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">
        <span className="h-px w-6 bg-[var(--gd-emerald)]/60" />
        {children}
    </div>
);

const SERVICES = [
    {
        icon: Compass,
        title: "Career Mapping",
        desc: "Personalised pathway from psychometric profiling to dream university shortlisting.",
    },
    {
        icon: BookOpenCheck,
        title: "Exam Prep Dashboards",
        desc: "IELTS • SAT • GMAT • PTE — coaching, mock tests and analytics in a single dashboard.",
    },
    {
        icon: GraduationCap,
        title: "Admissions & SOP",
        desc: "University applications, essay reviews, scholarship hunts and interview prep.",
    },
    {
        icon: ClipboardCheck,
        title: "Visa Application Lodging",
        desc: "From DS-160 to GTE — our visa team handles every form, every interview rehearsal.",
    },
    {
        icon: Plane,
        title: "Pre-Departure Briefing",
        desc: "Travel, accommodation, SIM, weather kits — leave the country fully prepared.",
    },
    {
        icon: Banknote,
        title: "Forex & Education Loan",
        desc: "Best-rate forex, GIC, tuition transfers and tie-ups with leading lenders.",
    },
];

export const Services = () => {
    return (
        <section
            id="services"
            className="relative py-16 sm:py-20"
            data-testid="services-section"
        >
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <motion.div variants={fadeUp}>
                            <SectionKicker>Services</SectionKicker>
                        </motion.div>
                        <motion.h2 variants={fadeUp} className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--gd-ink)] sm:text-4xl">
                            One partner. <span className="text-[var(--gd-navy)]">End-to-end</span> support.
                        </motion.h2>
                        <motion.p variants={fadeUp} className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                            From profile mapping to landing in your new city — every step is handled by our specialist teams.
                        </motion.p>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={stagger}
                    className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    data-testid="services-grid"
                >
                    {SERVICES.map((s) => (
                        <motion.div key={s.title} variants={fadeUp}>
                            <Card
                                className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[rgba(16,185,129,0.30)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.08)]"
                                data-testid="service-card"
                            >
                                <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[var(--gd-emerald)] transition-transform duration-300 group-hover:scale-x-100" />
                                <CardContent className="p-5">
                                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--gd-navy)] text-white">
                                        <s.icon className="h-5 w-5" />
                                    </span>
                                    <h3 className="mt-4 font-display text-[17px] font-semibold text-[var(--gd-ink)]">{s.title}</h3>
                                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{s.desc}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
