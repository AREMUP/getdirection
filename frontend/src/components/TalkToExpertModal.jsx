import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Headphones, Send, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { apiPost } from "@/lib/api";
import { COURSE_TYPES, DESTINATIONS } from "@/lib/constants";

export const TalkToExpertModal = ({ open, onOpenChange, initial }) => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [destination, setDestination] = useState("");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (open && initial) {
            const note = `Interested in: ${initial.name || ""}`;
            setMessage((prev) => (prev ? prev : note));
            if (initial.destination_label) {
                // soft hint; user can still change
                const d = DESTINATIONS.find((x) => x.label.toLowerCase().includes((initial.destination_label || "").toLowerCase()));
                if (d) setDestination(d.value);
            }
        }
        if (!open) {
            // optional: keep values across re-opens
        }
    }, [open, initial]);

    const submit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !phone.trim()) {
            toast.error("Please enter your name and phone");
            return;
        }
        setSubmitting(true);
        try {
            await apiPost("/consult-requests", {
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim() || null,
                course_interest: course || null,
                destination_interest: destination || null,
                message: message.trim() || null,
            });
            toast.success("Booked! Our expert will reach out shortly.");
            onOpenChange(false);
            setName("");
            setPhone("");
            setEmail("");
            setCourse("");
            setDestination("");
            setMessage("");
        } catch (err) {
            console.error(err);
            toast.error("Couldn’t book. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-w-lg overflow-hidden rounded-2xl p-0"
                data-testid="talk-to-expert-modal"
            >
                <div className="relative bg-[var(--gd-navy)] px-6 pb-5 pt-6 text-white">
                    <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                            <Headphones className="h-5 w-5 text-[var(--gd-emerald)]" />
                        </span>
                        <div>
                            <DialogTitle className="font-display text-[18px] font-semibold">
                                Talk to a Senior Counselor
                            </DialogTitle>
                            <DialogDescription className="text-[12.5px] text-white/70">
                                Free 20-min session • No obligation
                            </DialogDescription>
                        </div>
                    </div>
                </div>

                <form onSubmit={submit} className="px-6 py-5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="sm:col-span-1">
                            <Label htmlFor="tte-name" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Name</Label>
                            <Input
                                id="tte-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your full name"
                                className="mt-1 h-11 rounded-xl border-slate-200"
                                data-testid="talk-to-expert-name-input"
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <Label htmlFor="tte-phone" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Phone</Label>
                            <Input
                                id="tte-phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+91 9XXXX XXXXX"
                                className="mt-1 h-11 rounded-xl border-slate-200"
                                data-testid="talk-to-expert-phone-input"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="tte-email" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Email (optional)</Label>
                            <Input
                                id="tte-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="mt-1 h-11 rounded-xl border-slate-200"
                                data-testid="talk-to-expert-email-input"
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <Label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Course Interest</Label>
                            <Select value={course} onValueChange={setCourse}>
                                <SelectTrigger className="mt-1 h-11 rounded-xl border-slate-200" data-testid="talk-to-expert-course-select">
                                    <SelectValue placeholder="Pick a course" />
                                </SelectTrigger>
                                <SelectContent>
                                    {COURSE_TYPES.filter((c) => c.value !== "all").map((c) => (
                                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="sm:col-span-1">
                            <Label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Destination Interest</Label>
                            <Select value={destination} onValueChange={setDestination}>
                                <SelectTrigger className="mt-1 h-11 rounded-xl border-slate-200" data-testid="talk-to-expert-destination-select">
                                    <SelectValue placeholder="Pick a region" />
                                </SelectTrigger>
                                <SelectContent>
                                    {DESTINATIONS.filter((d) => d.value !== "all").map((d) => (
                                        <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="tte-msg" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Anything else?</Label>
                            <Textarea
                                id="tte-msg"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Share any specific universities or timelines"
                                rows={3}
                                className="mt-1 rounded-xl border-slate-200"
                                data-testid="talk-to-expert-message-input"
                            />
                        </div>
                    </div>

                    <DialogFooter className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-1.5 text-[11.5px] text-slate-500">
                            <ShieldCheck className="h-3.5 w-3.5 text-[var(--gd-emerald)]" /> Your details stay private • secure transmission
                        </div>
                        <Button
                            type="submit"
                            disabled={submitting}
                            className="h-11 rounded-xl bg-[var(--gd-emerald)] px-5 text-sm font-semibold text-white hover:bg-[var(--gd-emerald-2)] disabled:opacity-70"
                            data-testid="talk-to-expert-submit-button"
                        >
                            {submitting ? "Booking…" : (<><Send className="mr-2 h-4 w-4" /> Book Free Session</>)}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};
