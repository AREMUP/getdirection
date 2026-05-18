export const CONTACT = {
    phone: "+91 8015000900",
    phoneRaw: "918015000900",
    email: "info@getdirectionglobal.com",
    address: "Ganapathy Pudur, Coimbatore",
};

export const WHATSAPP_HREF = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(
    "Hi! I'm interested in studying abroad. Please connect with me for free counseling."
)}`;

export const COURSE_TYPES = [
    { value: "all", label: "Any course" },
    { value: "mbbs", label: "Medicine / MBBS" },
    { value: "engineering", label: "Engineering" },
    { value: "business", label: "Business" },
    { value: "pg_diploma", label: "PG Diploma" },
];

export const BUDGETS = [
    { value: "all", label: "Any budget" },
    { value: "affordable", label: "Affordable" },
    { value: "medium", label: "Medium" },
    { value: "premium", label: "Premium" },
];

export const DESTINATIONS = [
    { value: "all", label: "Any destination" },
    { value: "azerbaijan", label: "Study in Azerbaijan" },
    { value: "europe", label: "Study in Europe" },
    { value: "uk_us_ca", label: "Study in UK / USA / Canada" },
];

export const NAV_LINKS = [
    { href: "#hero", label: "Home" },
    { href: "#finder", label: "Course Finder" },
    { href: "#mbbs", label: "MBBS Abroad" },
    { href: "#destinations", label: "Destinations" },
    { href: "#visa", label: "Visa Checklist" },
    { href: "#services", label: "Services" },
    { href: "#reviews", label: "Reviews" },
];

export const INTAKES = [
    "Spring 2026",
    "Fall 2026",
    "Winter 2026",
    "Spring 2027",
    "Fall 2027",
    "Not sure yet",
];
