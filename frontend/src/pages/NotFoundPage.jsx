import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function NotFoundPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--gd-surface-2)] px-4 text-center">
            <Logo size={42} />
            <h1 className="mt-6 font-display text-5xl font-bold text-[var(--gd-navy)] sm:text-6xl">404</h1>
            <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                The page you’re looking for has wandered off. Let’s get you back on course.
            </p>
            <Link to="/" className="mt-6">
                <Button className="h-11 rounded-xl bg-[var(--gd-navy)] px-5 text-sm font-semibold text-white hover:bg-[var(--gd-navy-2)]">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                </Button>
            </Link>
        </div>
    );
}
