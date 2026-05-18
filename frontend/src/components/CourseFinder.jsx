import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { GraduationCap, Wallet, MapPin, Search, ArrowRight, Star, Building2, Sparkles } from "lucide-react";
import { apiGet } from "@/lib/api";
import { COURSE_TYPES, BUDGETS, DESTINATIONS } from "@/lib/constants";
import { fadeUp, stagger } from "@/lib/motion";

const SectionKicker = ({ children }) => (
    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">
        <span className="h-px w-6 bg-[var(--gd-emerald)]/60" />
        {children}
    </div>
);

const budgetLabel = (b) => BUDGETS.find((x) => x.value === b)?.label || b;
const courseLabel = (c) => COURSE_TYPES.find((x) => x.value === c)?.label || c;

const UniversityCard = ({ uni, onApply }) => (
    <motion.div variants={fadeUp} className="group" data-testid="finder-university-card">
        <Card className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[rgba(16,185,129,0.30)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.08)]">
            <div className="relative h-36 w-full overflow-hidden">
                <img
                    src={uni.image_url}
                    alt={uni.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    <Badge className="rounded-full border-0 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--gd-navy)]">
                        {uni.destination_label}
                    </Badge>
                    <Badge className="rounded-full border-0 bg-[var(--gd-emerald)]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {budgetLabel(uni.budget)}
                    </Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center gap-1 text-[11px] font-medium opacity-90">
                        <MapPin className="h-3 w-3" /> {uni.country}
                    </div>
                </div>
            </div>
            <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-[15px] font-semibold leading-tight text-[var(--gd-ink)]">
                        {uni.name}
                    </h3>
                    <div className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <Star className="h-3 w-3 fill-emerald-500 text-emerald-500" />
                        {uni.rating}
                    </div>
                </div>
                <div className="mt-2 text-[12px] text-slate-600">
                    <span className="font-semibold text-[var(--gd-navy)]">{uni.fee_range}</span> · {uni.duration} · {uni.language}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                    {uni.highlights.slice(0, 3).map((h) => (
                        <span
                            key={h}
                            className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-medium text-slate-700"
                        >
                            {h}
                        </span>
                    ))}
                </div>
                <Button
                    onClick={() => onApply(uni)}
                    className="mt-4 h-10 w-full rounded-xl bg-[var(--gd-navy)] text-sm font-semibold text-white hover:bg-[var(--gd-navy-2)]"
                    data-testid="finder-check-eligibility-button"
                >
                    Check Eligibility <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
    </motion.div>
);

export const CourseFinder = ({ onApplyEligibility }) => {
    const [courseType, setCourseType] = useState("all");
    const [budget, setBudget] = useState("all");
    const [destination, setDestination] = useState("all");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [touched, setTouched] = useState(false);

    const fetchResults = async () => {
        setLoading(true);
        try {
            const data = await apiGet("/universities", {
                course_type: courseType,
                budget,
                destination,
            });
            setResults(data || []);
        } catch (e) {
            console.error("finder fetch failed", e);
            setResults([]);
        } finally {
            setLoading(false);
            setTouched(true);
        }
    };

    // initial load on mount
    useEffect(() => {
        fetchResults();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // refetch on selection change
    useEffect(() => {
        fetchResults();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [courseType, budget, destination]);

    return (
        <section id="finder" className="relative py-16 sm:py-20" data-testid="course-finder-section">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="flex flex-col items-start gap-3 lg:flex-row lg:items-end lg:justify-between"
                >
                    <div>
                        <motion.div variants={fadeUp}>
                            <SectionKicker>Interactive Finder</SectionKicker>
                        </motion.div>
                        <motion.h2
                            variants={fadeUp}
                            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--gd-ink)] sm:text-4xl"
                        >
                            Find your <span className="text-[var(--gd-navy)]">course</span>, <span className="text-[var(--gd-emerald)]">budget</span> & <span className="text-[var(--gd-navy)]">destination</span>
                        </motion.h2>
                        <motion.p variants={fadeUp} className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                            Filter through 700+ certified universities curated by our counselors. Results update in real time.
                        </motion.p>
                    </div>
                    <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[12px] font-semibold text-emerald-700">
                        <Sparkles className="h-3.5 w-3.5" /> Live results: {results.length} matches
                    </motion.div>
                </motion.div>

                {/* Filter panel */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-card-strong mt-8 grid grid-cols-1 gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 lg:p-5"
                    data-testid="course-finder-panel"
                >
                    <FilterControl
                        icon={GraduationCap}
                        label="Course Type"
                        value={courseType}
                        onChange={setCourseType}
                        options={COURSE_TYPES}
                        testid="finder-course-type-select"
                    />
                    <FilterControl
                        icon={Wallet}
                        label="Budget"
                        value={budget}
                        onChange={setBudget}
                        options={BUDGETS}
                        testid="finder-budget-select"
                    />
                    <FilterControl
                        icon={MapPin}
                        label="Destination"
                        value={destination}
                        onChange={setDestination}
                        options={DESTINATIONS}
                        testid="finder-destination-select"
                    />
                    <Button
                        onClick={fetchResults}
                        className="h-12 w-full rounded-xl bg-[var(--gd-emerald)] text-sm font-semibold text-white hover:bg-[var(--gd-emerald-2)] lg:mt-[22px]"
                        data-testid="finder-search-button"
                    >
                        <Search className="mr-2 h-4 w-4" /> Find Universities
                    </Button>
                </motion.div>

                {/* Results grid */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={stagger}
                    className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    data-testid="finder-results-grid"
                >
                    {loading && (
                        <div className="col-span-full flex items-center justify-center py-10 text-sm text-slate-500">Loading matches…</div>
                    )}
                    {!loading && results.length === 0 && touched && (
                        <div
                            className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"
                            data-testid="finder-empty-state"
                        >
                            <Building2 className="mx-auto h-8 w-8 text-slate-400" />
                            <h3 className="mt-3 font-display text-lg font-semibold text-[var(--gd-ink)]">No exact matches</h3>
                            <p className="mt-1 text-sm text-slate-600">
                                Try widening your budget or destination — our counselors can usually find a path.
                            </p>
                            <Button
                                onClick={() => onApplyEligibility?.({ name: "All programs" })}
                                className="mt-4 h-10 rounded-xl bg-[var(--gd-navy)] text-sm font-semibold text-white hover:bg-[var(--gd-navy-2)]"
                            >
                                Talk to a counselor
                            </Button>
                        </div>
                    )}
                    {!loading &&
                        results.map((uni) => (
                            <UniversityCard key={uni.id} uni={uni} onApply={onApplyEligibility} />
                        ))}
                </motion.div>

                {/* Current filter summary chips (helpful for mobile) */}
                {(courseType !== "all" || budget !== "all" || destination !== "all") && (
                    <div className="mt-6 flex flex-wrap items-center gap-2 text-[12px] text-slate-600">
                        <span className="font-semibold uppercase tracking-wider text-slate-500">Filters:</span>
                        {courseType !== "all" && <Chip onClear={() => setCourseType("all")}>Course: {courseLabel(courseType)}</Chip>}
                        {budget !== "all" && <Chip onClear={() => setBudget("all")}>Budget: {budgetLabel(budget)}</Chip>}
                        {destination !== "all" && (
                            <Chip onClear={() => setDestination("all")}>
                                Destination: {DESTINATIONS.find((d) => d.value === destination)?.label}
                            </Chip>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

const FilterControl = ({ icon: Icon, label, value, onChange, options, testid }) => (
    <div>
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Icon className="h-3.5 w-3.5 text-[var(--gd-navy)]" /> {label}
        </div>
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger
                className="h-12 rounded-xl border-slate-200 bg-white text-sm font-medium"
                data-testid={testid}
            >
                <SelectValue placeholder={`Select ${label}`} />
            </SelectTrigger>
            <SelectContent>
                {options.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value} data-testid={`${testid}-option-${opt.value}`}>
                        {opt.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    </div>
);

const Chip = ({ children, onClear }) => (
    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1">
        {children}
        <button
            onClick={onClear}
            className="ml-1 rounded-full px-1 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Clear filter"
        >
            ×
        </button>
    </span>
);
