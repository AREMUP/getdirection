import React from "react";

export const Logo = ({ size = 36, className = "", showWordmark = true }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`} data-testid="brand-logo">
            <svg
                width={size}
                height={size}
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Get Direction Global Portal"
            >
                {/* Outer rounded badge */}
                <rect
                    x="2"
                    y="2"
                    width="44"
                    height="44"
                    rx="12"
                    fill="#1e3a8a"
                />
                {/* Compass / paper plane mark */}
                <path
                    d="M14 28L34 14L29 34L23 26L14 28Z"
                    fill="#ffffff"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                {/* Emerald accent dot (north star) */}
                <circle cx="36" cy="12" r="3.2" fill="#10b981" />
            </svg>
            {showWordmark && (
                <div className="flex flex-col leading-none">
                    <span className="font-display text-[15px] font-bold tracking-tight text-[var(--gd-ink)]">
                        Get Direction
                    </span>
                    <span className="font-display text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--gd-emerald)]">
                        Global Portal
                    </span>
                </div>
            )}
        </div>
    );
};
