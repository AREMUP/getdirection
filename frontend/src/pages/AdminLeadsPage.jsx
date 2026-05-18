import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Table,
    TableHeader,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw, Search, Users } from "lucide-react";
import { apiGet } from "@/lib/api";
import { Logo } from "@/components/Logo";

const formatDate = (iso) => {
    if (!iso) return "";
    try {
        const d = new Date(iso);
        return d.toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    } catch {
        return iso;
    }
};

export default function AdminLeadsPage() {
    const [data, setData] = useState({ total: 0, leads_count: 0, consult_count: 0, items: [] });
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState("");
    const [filter, setFilter] = useState("all"); // all | callback | consult

    const load = async () => {
        setLoading(true);
        try {
            const d = await apiGet("/admin/leads");
            setData(d);
        } catch (e) {
            console.error("admin leads fetch failed", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const filtered = useMemo(() => {
        const ql = q.trim().toLowerCase();
        return (data.items || []).filter((row) => {
            if (filter !== "all" && row.type !== filter) return false;
            if (!ql) return true;
            return [row.name, row.phone, row.email, row.intake, row.course_interest, row.destination_interest, row.message]
                .filter(Boolean)
                .some((v) => String(v).toLowerCase().includes(ql));
        });
    }, [data, q, filter]);

    return (
        <div className="min-h-screen bg-[var(--gd-surface-2)] py-10" data-testid="admin-leads-page">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                <div className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:bg-slate-100" aria-label="Back" data-testid="admin-back-link">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                        <Logo size={32} />
                        <div className="ml-1">
                            <div className="font-display text-xl font-bold text-[var(--gd-ink)]">Admin — Leads</div>
                            <div className="text-[12.5px] text-slate-500">All callbacks & expert consult requests</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" onClick={load} className="h-10 rounded-xl border-slate-200 bg-white" data-testid="admin-refresh-button">
                            <RefreshCw className="mr-2 h-4 w-4" /> Refresh
                        </Button>
                    </div>
                </div>

                <div className="mb-4 grid grid-cols-3 gap-3">
                    {[
                        { label: "Total", value: data.total, badge: "all" },
                        { label: "Callback Leads", value: data.leads_count, badge: "callback" },
                        { label: "Consult Requests", value: data.consult_count, badge: "consult" },
                    ].map((s) => (
                        <button
                            key={s.label}
                            onClick={() => setFilter(s.badge)}
                            className={`rounded-2xl border bg-white p-4 text-left transition-colors duration-200 ${
                                filter === s.badge ? "border-[var(--gd-emerald)] bg-emerald-50/40" : "border-slate-200 hover:bg-slate-50"
                            }`}
                            data-testid={`admin-stat-${s.badge}`}
                        >
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{s.label}</div>
                            <div className="mt-1 flex items-center gap-2">
                                <div className="font-display text-2xl font-bold text-[var(--gd-navy)]">{s.value}</div>
                                <Users className="h-4 w-4 text-[var(--gd-emerald)]" />
                            </div>
                        </button>
                    ))}
                </div>

                <div className="mb-3 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search by name, phone, intake, message…"
                            className="h-11 rounded-xl border-slate-200 bg-white pl-9"
                            data-testid="admin-search-input"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        {["all", "callback", "consult"].map((k) => (
                            <button
                                key={k}
                                onClick={() => setFilter(k)}
                                className={`rounded-full px-3 py-1.5 text-[12.5px] font-semibold capitalize transition-colors duration-200 ${
                                    filter === k
                                        ? "bg-[var(--gd-navy)] text-white"
                                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                                }`}
                                data-testid={`admin-filter-${k}`}
                            >
                                {k}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="overflow-x-auto">
                        <Table data-testid="admin-leads-table">
                            <TableHeader>
                                <TableRow className="bg-slate-50/80">
                                    <TableHead className="min-w-[160px]">Created</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Phone</TableHead>
                                    <TableHead>Intake / Course</TableHead>
                                    <TableHead>Destination</TableHead>
                                    <TableHead className="min-w-[240px]">Notes</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading && (
                                    <TableRow>
                                        <TableCell colSpan={7} className="py-10 text-center text-sm text-slate-500">
                                            Loading…
                                        </TableCell>
                                    </TableRow>
                                )}
                                {!loading && filtered.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} className="py-10 text-center text-sm text-slate-500">
                                            No leads yet. Once visitors submit forms, they'll appear here.
                                        </TableCell>
                                    </TableRow>
                                )}
                                {!loading && filtered.map((row, idx) => (
                                    <TableRow key={`${row.id || idx}-${row.type}`}> 
                                        <TableCell className="whitespace-nowrap text-[12.5px] text-slate-600">{formatDate(row.created_at)}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={`rounded-full border-0 ${
                                                    row.type === "consult"
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : "bg-blue-50 text-blue-700"
                                                }`}
                                            >
                                                {row.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-semibold text-[var(--gd-ink)]">{row.name}</TableCell>
                                        <TableCell className="font-mono text-[12.5px]">{row.phone}</TableCell>
                                        <TableCell className="text-[13px]">{row.intake || row.course_interest || "—"}</TableCell>
                                        <TableCell className="text-[13px]">{row.destination_interest || "—"}</TableCell>
                                        <TableCell className="max-w-[320px] truncate text-[13px] text-slate-600">
                                            {row.message || row.note || "—"}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
        </div>
    );
}
