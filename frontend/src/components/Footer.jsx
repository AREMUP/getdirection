import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin, Send, MessageCircle, Linkedin, Instagram, Youtube } from "lucide-react";
import { toast } from "sonner";
import { apiPost } from "@/lib/api";
import { CONTACT, WHATSAPP_HREF, INTAKES } from "@/lib/constants";
import { Logo } from "@/components/Logo";
import { fadeUp, stagger } from "@/lib/motion";

// Telegram inline SVG (lucide doesn't ship it)
const TelegramIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M9.04 15.47l-.39 4.41c.56 0 .8-.24 1.09-.53l2.62-2.5 5.43 3.97c1 .55 1.71.26 1.96-.92l3.55-16.66h.01c.31-1.49-.54-2.07-1.51-1.71L1.16 9.59c-1.46.57-1.44 1.39-.25 1.76l5.13 1.6 11.92-7.51c.56-.35 1.07-.16.65.2L9.04 15.47z" />
    </svg>
);

const SocialLink = ({ href, label, icon: Icon }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/15"
        data-testid={`social-${label.toLowerCase()}`}
    >
        <Icon className="h-4.5 w-4.5" />
    </a>
);

export const Footer = () => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [intake, setIntake] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !phone.trim()) {
            toast.error("Please enter your name and phone");
            return;
        }
        setSubmitting(true);
        try {
            await apiPost("/leads", {
                name: name.trim(),
                phone: phone.trim(),
                intake: intake || null,
                source: "footer",
            });
            toast.success("Thanks! Our counselor will call you soon.");
            setName("");
            setPhone("");
            setIntake("");
        } catch (err) {
            console.error(err);
            toast.error("Couldn’t submit. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <footer
            id="contact"
            className="relative mt-10 overflow-hidden bg-[var(--gd-navy)] text-white"
            data-testid="footer-section"
        >
            {/* subtle pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

            {/* Callback form panel */}
            <div className="relative mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6 sm:pt-16">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
                >
                    <motion.div variants={fadeUp} className="lg:col-span-5">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gd-emerald)]">Conversational Callback</div>
                        <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                            Tell us your dream. We’ll call within 24 hours.
                        </h2>
                        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-white/75">
                            Drop your number and preferred intake. A senior counselor will walk you through universities, fees and visa timelines — obligation-free.
                        </p>
                        <div className="mt-6 space-y-2 text-[13.5px] text-white/80">
                            <div className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-[var(--gd-emerald)]" /> <a href={`tel:${CONTACT.phoneRaw}`} className="hover:text-white">{CONTACT.phone}</a></div>
                            <div className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-[var(--gd-emerald)]" /> <a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></div>
                            <div className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-[var(--gd-emerald)]" /> {CONTACT.address}</div>
                        </div>
                    </motion.div>

                    <motion.form
                        variants={fadeUp}
                        onSubmit={submit}
                        className="glass-card-strong relative !rounded-2xl !border-white/15 !bg-white/10 p-5 text-white shadow-[0_18px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-6 lg:col-span-7"
                        data-testid="footer-callback-form"
                    >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="sm:col-span-1">
                                <Label htmlFor="cb-name" className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Full Name</Label>
                                <Input
                                    id="cb-name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Aanya Mehta"
                                    className="mt-1 h-12 rounded-xl border-white/25 bg-white/5 text-white placeholder:text-white/45 focus-visible:ring-[var(--gd-emerald)]"
                                    data-testid="footer-callback-name-input"
                                />
                            </div>
                            <div className="sm:col-span-1">
                                <Label htmlFor="cb-phone" className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Phone</Label>
                                <Input
                                    id="cb-phone"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="+91 9XXXX XXXXX"
                                    type="tel"
                                    className="mt-1 h-12 rounded-xl border-white/25 bg-white/5 text-white placeholder:text-white/45 focus-visible:ring-[var(--gd-emerald)]"
                                    data-testid="footer-callback-phone-input"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <Label className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Desired Intake</Label>
                                <Select value={intake} onValueChange={setIntake}>
                                    <SelectTrigger
                                        className="mt-1 h-12 rounded-xl border-white/25 bg-white/5 text-white placeholder:text-white/45"
                                        data-testid="footer-callback-intake-input"
                                    >
                                        <SelectValue placeholder="Pick an intake" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {INTAKES.map((i) => (
                                            <SelectItem key={i} value={i}>{i}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <Button
                            type="submit"
                            disabled={submitting}
                            className="mt-4 h-12 w-full rounded-xl bg-[var(--gd-emerald)] text-sm font-semibold text-white hover:bg-[var(--gd-emerald-2)] disabled:opacity-70"
                            data-testid="footer-callback-submit-button"
                        >
                            {submitting ? "Submitting…" : (<><Send className="mr-2 h-4 w-4" /> Request a Free Callback</>)}
                        </Button>
                        <p className="mt-2 text-[11.5px] text-white/60">
                            By submitting, you agree to receive a one-time call from Get Direction Global. No spam.
                        </p>
                    </motion.form>
                </motion.div>
            </div>

            {/* Bottom strip */}
            <div className="relative mt-14 border-t border-white/10">
                <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex items-center gap-3">
                        <Logo size={36} />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <SocialLink href={WHATSAPP_HREF} label="WhatsApp" icon={MessageCircle} />
                        <SocialLink href="https://t.me/getdirectionglobal" label="Telegram" icon={TelegramIcon} />
                        <SocialLink href="https://www.linkedin.com/company/getdirectionglobal" label="LinkedIn" icon={Linkedin} />
                        <SocialLink href="https://www.instagram.com/getdirectionglobal" label="Instagram" icon={Instagram} />
                        <SocialLink href="https://www.youtube.com/@getdirectionglobal" label="YouTube" icon={Youtube} />
                    </div>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-2 px-4 py-4 text-[12px] text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <div>© {new Date().getFullYear()} Get Direction Global Portal. All rights reserved.</div>
                        <div className="flex items-center gap-4">
                            <a href="#hero" className="hover:text-white">Privacy</a>
                            <a href="#hero" className="hover:text-white">Terms</a>
                            <a href="/admin/leads" className="hover:text-white" data-testid="footer-admin-link">Admin</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
