import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Globe2, GraduationCap, Stethoscope, BookOpenCheck, Award, MapPin, ArrowRight } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

const AMU_IMG =
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1400&auto=format&fit=crop";

const trustBullets = [
    { icon: Globe2, label: "WHO Recognized", sub: "Listed on World Directory of Medical Schools" },
    { icon: BookOpenCheck, label: "100% English-medium MD", sub: "No language barrier from day one" },
    { icon: ShieldCheck, label: "Safe Campus & Hostels", sub: "24/7 student support and security" },
    { icon: GraduationCap, label: "NMC Eligible Curriculum", sub: "Aligned with FMGE / NEXT exam paths" },
];

export const MBBSFocus = ({ onApply }) => {
    return (
        <section
            id="mbbs"
            className="relative overflow-hidden py-16 sm:py-20"
            data-testid="mbbs-section"
        >
            {/* soft accent backdrop */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_85%_20%,rgba(16,185,129,0.10),transparent_55%),radial-gradient(900px_500px_at_10%_80%,rgba(30,58,138,0.10),transparent_55%)]" />

            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="lg:col-span-6"
                >
                    <motion.div variants={fadeUp} className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">
                        <Stethoscope className="h-3.5 w-3.5" /> Premium MBBS Focus
                    </motion.div>
                    <motion.h2
                        variants={fadeUp}
                        className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--gd-ink)] sm:text-4xl"
                    >
                        Study Medicine / MBBS Abroad with confidence
                    </motion.h2>
                    <motion.p variants={fadeUp} className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
                        Our spotlight partner — <span className="font-semibold text-[var(--gd-navy)]">Azerbaijan Medical University (AMU)</span> — has been training international doctors for over a century. English-medium MD, WHO-listed, internationally affordable.
                    </motion.p>

                    <motion.div variants={fadeUp} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {trustBullets.map((t) => (
                            <div
                                key={t.label}
                                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors duration-200 hover:border-[rgba(16,185,129,0.30)]"
                            >
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--gd-navy)] text-white">
                                    <t.icon className="h-4 w-4" />
                                </span>
                                <div className="leading-tight">
                                    <div className="text-[13.5px] font-semibold text-[var(--gd-ink)]">{t.label}</div>
                                    <div className="mt-0.5 text-[12px] text-slate-600">{t.sub}</div>
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div variants={fadeUp} className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <Button
                            onClick={() => onApply?.({ name: "Azerbaijan Medical University (AMU)", destination_label: "Azerbaijan" })}
                            className="h-12 rounded-xl bg-[var(--gd-emerald)] px-5 text-sm font-semibold text-white hover:bg-[var(--gd-emerald-2)]"
                            data-testid="amu-primary-cta-button"
                        >
                            Request AMU Counseling <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <a
                            href="#finder"
                            className="inline-flex h-12 items-center justify-center rounded-xl border border-[rgba(30,58,138,0.18)] bg-white px-5 text-sm font-semibold text-[var(--gd-ink)] hover:bg-slate-50"
                        >
                            See more MBBS options
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6"
                >
                    <div className="relative">
                        <div className="relative overflow-hidden rounded-3xl border border-[rgba(30,58,138,0.10)] shadow-[var(--gd-shadow)]">
                            <img
                                src={AMU_IMG}
                                alt="Azerbaijan Medical University campus"
                                className="h-[360px] w-full object-cover sm:h-[440px]"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(30,58,138,0.55)] via-[rgba(30,58,138,0.18)] to-transparent" />
                            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[var(--gd-navy)] backdrop-blur">
                                <Award className="h-3.5 w-3.5 text-[var(--gd-emerald)]" /> Featured Partner Since 2012
                            </div>
                            <div className="absolute bottom-5 left-5 right-5 text-white">
                                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80">Spotlight</div>
                                <div className="mt-1 font-display text-xl font-semibold leading-tight sm:text-2xl">Azerbaijan Medical University — Baku</div>
                                <div className="mt-1 inline-flex items-center gap-1 text-[12px] opacity-90"><MapPin className="h-3 w-3" /> Baku, Azerbaijan</div>
                            </div>
                        </div>

                        <div className="glass-card-strong absolute -bottom-6 right-3 hidden w-[220px] rounded-2xl p-4 sm:block sm:right-6">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Tuition</div>
                            <div className="font-display text-xl font-bold text-[var(--gd-navy)]">$4,500 / year</div>
                            <Badge className="mt-1 rounded-full border-0 bg-emerald-100 text-emerald-700">English-medium MD</Badge>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
