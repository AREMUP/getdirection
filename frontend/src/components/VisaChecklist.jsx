import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
} from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { FileCheck2, FileText, ShieldCheck } from "lucide-react";
import { apiGet } from "@/lib/api";
import { fadeUp, stagger } from "@/lib/motion";

const SectionKicker = ({ children }) => (
    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">
        <span className="h-px w-6 bg-[var(--gd-emerald)]/60" />
        {children}
    </div>
);

export const VisaChecklist = () => {
    const [lists, setLists] = useState([]);
    const [active, setActive] = useState("az");
    const [checks, setChecks] = useState({}); // { country_code: Set of item names }

    useEffect(() => {
        apiGet("/visa-checklists")
            .then((d) => {
                setLists(d || []);
                if ((d || []).length && !d.find((x) => x.country_code === active)) {
                    setActive(d[0].country_code);
                }
            })
            .catch((e) => console.error("checklists fetch failed", e));
        // eslint-disable-next-line
    }, []);

    const current = useMemo(() => lists.find((l) => l.country_code === active), [lists, active]);

    const itemKey = (code, name) => `${code}::${name}`;
    const toggle = (code, name) => {
        const key = itemKey(code, name);
        setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const stats = useMemo(() => {
        if (!current) return { total: 0, done: 0, pct: 0 };
        const all = current.categories.flatMap((c) => c.items);
        const total = all.length;
        const done = all.filter((i) => checks[itemKey(current.country_code, i.name)]).length;
        return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
    }, [current, checks]);

    return (
        <section
            id="visa"
            className="relative py-16 sm:py-20"
            data-testid="visa-checklist-section"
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
                        <SectionKicker>Smart Visa Document Checklist</SectionKicker>
                    </motion.div>
                    <motion.h2 variants={fadeUp} className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--gd-ink)] sm:text-4xl">
                        Switch a country, get an instant <span className="text-[var(--gd-emerald)]">document plan</span>.
                    </motion.h2>
                    <motion.p variants={fadeUp} className="mt-2 text-sm text-slate-600 sm:text-base">
                        Curated by our visa team — tick what you’ve done, track your readiness in real-time.
                    </motion.p>
                </motion.div>

                <div className="mt-8">
                    <Tabs value={active} onValueChange={setActive} data-testid="visa-checklist-tabs">
                        <div className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-2">
                            <TabsList className="flex w-max gap-1 rounded-2xl bg-[rgba(30,58,138,0.06)] p-1.5">
                                {lists.map((l) => (
                                    <TabsTrigger
                                        key={l.country_code}
                                        value={l.country_code}
                                        className="rounded-xl px-3 py-2 text-[12.5px] font-semibold text-slate-700 data-[state=active]:bg-white data-[state=active]:text-[var(--gd-navy)] data-[state=active]:shadow-sm"
                                        data-testid={`visa-checklist-tab-${l.country_code}`}
                                    >
                                        <span className="mr-1.5" aria-hidden>{l.flag}</span>
                                        {l.country}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </div>

                        {lists.map((l) => (
                            <TabsContent key={l.country_code} value={l.country_code} className="mt-5">
                                <Card className="overflow-hidden rounded-2xl border-slate-200">
                                    <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl" aria-hidden>{l.flag}</span>
                                            <div>
                                                <div className="font-display text-[16px] font-semibold text-[var(--gd-ink)]">
                                                    {l.country} Student Visa
                                                </div>
                                                <div className="text-[12px] text-slate-500">
                                                    {stats.done} of {stats.total} items prepared
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Progress value={stats.pct} className="h-2 w-44 bg-slate-200" data-testid="visa-checklist-progress" />
                                            <Badge className="rounded-full border-0 bg-emerald-50 text-emerald-700">
                                                {stats.pct}% Ready
                                            </Badge>
                                        </div>
                                    </div>
                                    <CardContent className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
                                        {l.categories.map((cat) => (
                                            <div key={cat.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                                                <div className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[var(--gd-navy)]">
                                                    {cat.label === "Identity" && <ShieldCheck className="h-3.5 w-3.5" />}
                                                    {cat.label === "Academics" && <FileText className="h-3.5 w-3.5" />}
                                                    {cat.label === "Finance" && <FileCheck2 className="h-3.5 w-3.5" />}
                                                    {cat.label === "Language" && <FileCheck2 className="h-3.5 w-3.5" />}
                                                    {cat.label}
                                                </div>
                                                <ul className="space-y-2">
                                                    {cat.items.map((item) => {
                                                        const key = itemKey(l.country_code, item.name);
                                                        const checked = !!checks[key];
                                                        return (
                                                            <li key={item.name} className="flex items-start gap-2">
                                                                <Checkbox
                                                                    id={key}
                                                                    checked={checked}
                                                                    onCheckedChange={() => toggle(l.country_code, item.name)}
                                                                    className="mt-0.5 data-[state=checked]:border-[var(--gd-emerald)] data-[state=checked]:bg-[var(--gd-emerald)]"
                                                                    data-testid={`visa-checklist-item-checkbox-${l.country_code}`}
                                                                />
                                                                <label
                                                                    htmlFor={key}
                                                                    className={`text-[13px] leading-snug ${checked ? "text-slate-400 line-through" : "text-slate-700"}`}
                                                                >
                                                                    {item.name}
                                                                    {!item.required && (
                                                                        <span className="ml-1 rounded-full bg-slate-100 px-1.5 py-0.5 align-middle text-[10px] font-medium text-slate-500">optional</span>
                                                                    )}
                                                                </label>
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </div>
        </section>
    );
};
