import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export const StatCounter = ({ value, suffix = "+", duration = 1.6 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const start = performance.now();
        const target = value;
        let raf;
        const tick = (now) => {
            const elapsed = (now - start) / 1000;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * target));
            if (progress < 1) raf = requestAnimationFrame(tick);
            else setDisplay(target);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, value, duration]);

    return (
        <motion.span
            ref={ref}
            className="font-display tabular-nums"
            data-testid="stat-counter"
        >
            {display}
            {suffix}
        </motion.span>
    );
};
