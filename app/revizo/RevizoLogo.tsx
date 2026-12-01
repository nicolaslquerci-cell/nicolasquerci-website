import "./brand.css";

export function RevizoLogo({ className = "", variant = "purple" }: { className?: string; variant?: "purple" | "mark" }) {
  return <span className={`revizo-brand${variant === "mark" ? " is-mark" : ""} ${className}`} role={variant === "mark" ? "img" : undefined} aria-label={variant === "mark" ? "Revizo" : undefined}>
    {variant === "purple" && <img src="/revizo-wordmark.svg" alt="Revizo" />}
    <span className="revizo-brand-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
  </span>;
}
