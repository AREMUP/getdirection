import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, GraduationCap, ShieldCheck, BookOpenCheck, Sparkles, Globe2, Star } from "lucide-react";
import { StatCounter } from "@/components/StatCounter";
import { fadeUp, stagger } from "@/lib/motion";

const HERO_IMG =
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop";

const FloatingBadge = ({ icon: Icon, label, sub, className, delayCls = "" }) => (
    <div
        className={`float-bob ${delayCls} glass-card-strong absolute z-10 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 ${className}`}
        data-testid="hero-floating-badge"
    >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gd-navy)] text-white">
            <Icon className="h-4.5 w-4.5" />
        </span>
        <div className="leading-tight">
            <div className="text-[13px] font-semibold text-[var(--gd-ink)]">{label}</div>
            <div className="text-[11px] text-slate-500">{sub}</div>
        </div>
    </div>
);

export const Hero = ({ onOpenTalkToExpert, onScrollTo }) => {
    return (
        <section
            id="hero"
            className="section-soft-bg relative overflow-hidden pt-24 sm:pt-28 lg:pt-32"
            data-testid="hero-section"
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:pb-24">
                {/* Left copy */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={stagger}
                    className="order-2 lg:order-1 lg:col-span-6"
                >
                    <motion.div variants={fadeUp}>
                        <Badge
                            variant="outline"
                            className="mb-4 rounded-full border-[rgba(30,58,138,0.18)] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-navy)]"
                        >
                            <Sparkles className="mr-1.5 h-3 w-3 text-[var(--gd-emerald)]" /> Premier Study Abroad Consultants
                        </Badge>
                    </motion.div>

                    <motion.h1
                        variants={fadeUp}
                        className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[var(--gd-ink)] sm:text-5xl lg:text-6xl"
                        data-testid="hero-headline"
                    >
                        Explore a New Way of Learning.
                        <br />
                        <span className="text-[var(--gd-navy)]">Your Global Education </span>
                        <span className="relative inline-block">
                            <span className="text-[var(--gd-emerald)]">Starts Here.</span>
                            <svg
                                viewBox="0 0 200 10"
                                preserveAspectRatio="none"
                                className="absolute left-0 -bottom-2 h-2 w-full"
                                aria-hidden
                            >
                                <path
                                    d="M2 7 C 50 1 150 1 198 6"
                                    stroke="#10b981"
                                    strokeWidth="2.6"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base"
                        data-testid="hero-subheadline"
                    >
                        Get Direction Global is your trusted partner for international admissions across Medicine/MBBS, Engineering, Business and PG programs. We craft your journey end-to-end — from university shortlisting and exam coaching to visa lodging and pre-departure.
                    </motion.p>

                    <motion.div variants={fadeUp} className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <Button
                            onClick={onOpenTalkToExpert}
                            className="h-12 rounded-xl bg-[var(--gd-navy)] px-6 text-base font-semibold text-white shadow-sm hover:bg-[var(--gd-navy-2)]"
                            data-testid="hero-primary-cta-button"
                        >
                            Talk to an Expert
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button
                            onClick={() => onScrollTo?.("#destinations")}
                            variant="outline"
                            className="h-12 rounded-xl border-[rgba(30,58,138,0.18)] bg-white/70 px-6 text-base font-semibold text-[var(--gd-ink)] hover:bg-white"
                            data-testid="hero-secondary-cta-button"
                        >
                            <Globe2 className="mr-2 h-4 w-4 text-[var(--gd-navy)]" />
                            Explore Destinations
                        </Button>
                    </motion.div>

                    {/* Stats counters */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-10 grid grid-cols-3 gap-3 sm:gap-5"
                        data-testid="hero-stats"
                    >
                        {[
                            { val: 29, suf: "+", label: "Global Destinations" },
                            { val: 700, suf: "+", label: "Certified Universities" },
                            { val: 10, suf: "+", label: "Years of Excellence" },
                        ].map((s, i) => (
                            <div
                                key={i}
                                className="glass-card flex flex-col items-start rounded-2xl p-3.5 sm:p-4"
                            >
                                <div className="text-2xl font-bold text-[var(--gd-navy)] sm:text-3xl">
                                    <StatCounter value={s.val} suffix={s.suf} />
                                </div>
                                <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-500 sm:text-xs">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right image with overlay + floating badges */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="order-1 lg:order-2 lg:col-span-6"
                >
                    <div className="relative">
                        <div className="hero-overlay relative overflow-hidden rounded-3xl border border-[rgba(30,58,138,0.10)] shadow-[var(--gd-shadow)]">
                            <img
                                src={HERO_IMG}
                                alt="Students walking on a global university campus"
                                className="h-[360px] w-full object-cover sm:h-[440px] lg:h-[520px]"
                                loading="eager"
                            />
                            {/* Inset trust pill on image */}
                            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[var(--gd-navy)] backdrop-blur">
                                <Star className="h-3.5 w-3.5 fill-[var(--gd-emerald)] text-[var(--gd-emerald)]" /> Trusted by 12,000+ students
                            </div>
                            <div className="absolute bottom-5 left-5 max-w-[80%] text-white">
                                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80">Since 2012</div>
                                <div className="mt-1 font-display text-xl font-semibold leading-tight sm:text-2xl">Personalized counseling for every international journey.</div>
                            </div>
                        </div>

                        <FloatingBadge
                            icon={GraduationCap}
                            label="Free Consulting"
                            sub="1:1 with experts"
                            className="-left-2 top-6 sm:-left-6"
                        />
                        <FloatingBadge
                            icon={ShieldCheck}
                            label="Visa Assistance"
                            sub="96% success rate"
                            className="-right-2 top-1/3 sm:-right-6"
                            delayCls="delay-1"
                        />
                        <FloatingBadge
                            icon={BookOpenCheck}
                            label="Exam Coaching"
                            sub="IELTS • SAT • GMAT"
                            className="-bottom-3 left-6 sm:left-10"
                            delayCls="delay-2"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
