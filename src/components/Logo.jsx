import { Link } from "react-router-dom";

/* KIVO logo: a lowercase "k" tile with an amber full stop ("Make your work matter."), plus the wordmark "kivo." */
export function LogoMark({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#0d6b66" />
      <path fill="#ffffff" d="M13 12.5a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5V33l10.2-10.1a1.5 1.5 0 0 1 1.06-.44h9.1a.8.8 0 0 1 .56 1.37L32.3 35.2l12 14.5a.8.8 0 0 1-.6 1.3h-9.5a1.5 1.5 0 0 1-1.15-.54L23 37.9v11.6a1.5 1.5 0 0 1-1.5 1.5h-7a1.5 1.5 0 0 1-1.5-1.5z" />
      <rect x="45" y="42" width="9" height="9" rx="2.2" fill="#e9a55c" />
    </svg>
  );
}

export default function Logo({ size = "md", testId }) {
  const big = size === "lg";
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 shrink-0 group" data-testid={testId} aria-label="KIVO home">
      <LogoMark className={big ? "w-10 h-10" : "w-8 h-8"} />
      <span className={`font-display font-extrabold tracking-[-.035em] text-[var(--pf-text)] ${big ? "text-[1.8rem]" : "text-[1.35rem]"}`}>
        kivo<span style={{ color: "var(--pf-accent)" }}>.</span>
      </span>
    </Link>
  );
}
