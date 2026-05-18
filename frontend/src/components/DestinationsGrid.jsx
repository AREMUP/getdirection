import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Clock, Wallet, MapPin } from "lucide-react";
import { apiGet } from "@/lib/api";
import { fadeUp, stagger } from "@/lib/motion";

const SectionKicker = ({ children }) => (
    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">
        <span className="h-px w-6 bg-[var(--gd-emerald)]/60" />
        {children}
    </div>
);

export const DestinationsGrid = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let alive = true;
        apiGet("/destinations")
            .then((d) => {
                if (alive) setItems(d || []);
            })
            .catch((e) => console.error("destinations fetch failed", e))
            .finally(() => alive && setLoading(false));
        return () => {
            alive = false;
        };
    }, []);

    return (
        <section
            id="destinations"
            className="section-soft-bg relative py-16 sm:py-20"
            data-testid="destinations-section"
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
                            <SectionKicker>Popular Destinations</SectionKicker>
                        </motion.div>
                        <motion.h2 variants={fadeUp} className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--gd-ink)] sm:text-4xl">
                            29+ countries. <span className="text-[var(--gd-emerald)]">One curated path.</span>
                        </motion.h2>
                        <motion.p variants={fadeUp} className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                            Hover any destination to see live visa success and quick facts curated by our 10-year-strong counseling network.
                        </motion.p>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={stagger}
                    className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
                    data-testid="destinations-grid"
                >
                    {loading && (
                        <div className="col-span-full text-center text-sm text-slate-500">Loading destinations…</div>
                    )}
                    {items.map((d) => (
                        <DestinationCard key={d.id} d={d} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const DestinationCard = ({ d }) => {
    return (
        <motion.div
            variants={fadeUp}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[rgba(16,185,129,0.30)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.08)]"
            data-testid="destination-card"
        >
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl leading-none" aria-hidden>
                        {d.flag}
                    </span>
                    <div>
                        <div className="font-display text-[15px] font-semibold leading-tight text-[var(--gd-ink)]">
                            {d.country}
                        </div>
                        <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin className="h-3 w-3" /> Code: {d.code.toUpperCase()}
                        </div>
                    </div>
                </div>
                <Badge
                    className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700"
                    data-testid="destination-visa-success-badge"
                >
                    <ShieldCheck className="mr-1 h-3 w-3" />
                    {d.visa_success_rate}% Visa
                </Badge>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                <div className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3 text-[var(--gd-navy)]" /> {d.processing}
                </div>
                <div className="flex items-center gap-1.5">
                    <Wallet className="h-3 w-3 text-[var(--gd-navy)]" /> {d.avg_tuition}
                </div>
            </div>

            {/* Hover reveal panel */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-6 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="m-3 rounded-xl border border-emerald-100 bg-emerald-50/90 p-3 backdrop-blur">
                    <div className="text-[10.5px] font-semibold uppercase tracking-wider text-emerald-800">
                        Quick checklist
                    </div>
                    <ul className="mt-1 space-y-0.5 text-[11.5px] text-emerald-900">
                        {d.quick_facts.map((q) => (
                            <li key={q}>• {q}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
};
