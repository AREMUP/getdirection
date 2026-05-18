import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, BadgeCheck } from "lucide-react";
import { apiGet } from "@/lib/api";
import { fadeUp, stagger } from "@/lib/motion";

const SectionKicker = ({ children }) => (
    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">
        <span className="h-px w-6 bg-[var(--gd-emerald)]/60" />
        {children}
    </div>
);

const initials = (name) =>
    name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

export const Reviews = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        apiGet("/reviews")
            .then((d) => setItems(d || []))
            .catch((e) => console.error("reviews fetch failed", e));
    }, []);

    return (
        <section
            id="reviews"
            className="relative py-16 sm:py-20"
            data-testid="reviews-section"
        >
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="max-w-2xl"
                >
                    <motion.div variants={fadeUp}>
                        <SectionKicker>Verified Student Stories</SectionKicker>
                    </motion.div>
                    <motion.h2 variants={fadeUp} className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--gd-ink)] sm:text-4xl">
                        Real journeys. <span className="text-[var(--gd-emerald)]">Real outcomes.</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="mt-2 text-sm text-slate-600 sm:text-base">
                        Stories from doctors, engineers and PG students who started their international chapter with us.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={stagger}
                    className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3"
                    data-testid="reviews-grid"
                >
                    {items.map((r, i) => (
                        <motion.div key={r.id} variants={fadeUp} className="mb-4 break-inside-avoid">
                            <Card
                                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[rgba(16,185,129,0.30)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.08)]"
                                data-testid="review-card"
                            >
                                <Quote className="absolute right-4 top-4 h-7 w-7 text-[rgba(30,58,138,0.08)]" />
                                <CardContent className="p-5">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-11 w-11 border border-slate-200">
                                            <AvatarImage src={r.photo_url} alt={r.name} />
                                            <AvatarFallback className="bg-[var(--gd-navy)] text-white">{initials(r.name)}</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <span className="font-display text-[14.5px] font-semibold text-[var(--gd-ink)]">{r.name}</span>
                                                <BadgeCheck className="h-4 w-4 text-[var(--gd-emerald)]" />
                                            </div>
                                            <div className="truncate text-[12px] text-slate-500">{r.course}</div>
                                        </div>
                                    </div>

                                    <div className="mt-3 flex items-center gap-1">
                                        {Array.from({ length: r.rating }).map((_, k) => (
                                            <Star key={k} className="h-3.5 w-3.5 fill-[var(--gd-emerald)] text-[var(--gd-emerald)]" />
                                        ))}
                                        <span className="ml-1 text-[11px] font-semibold text-slate-500">{r.rating}.0</span>
                                    </div>

                                    <p className="mt-3 text-[13.5px] leading-relaxed text-slate-700">
                                        “{r.text}”
                                    </p>

                                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                                        <Badge className="rounded-full border-0 bg-[rgba(30,58,138,0.08)] text-[var(--gd-navy)]">
                                            {r.university}
                                        </Badge>
                                        <Badge className="rounded-full border-0 bg-emerald-50 text-emerald-700">
                                            {r.country}
                                        </Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
