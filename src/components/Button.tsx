import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface ButtonProps {
  label: string;
  to?: string;
  href?: string;
  variant?: "primary" | "secondary" | "soft";
  size?: "sm" | "md" | "lg" | "hero";
  showArrow?: boolean;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  download?: string | boolean;
}

export function Button({
  label,
  to,
  href,
  variant = "secondary",
  size = "md",
  showArrow = true,
  icon,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  download,
}: ButtonProps) {
  const classes = `lento-btn lento-btn--${variant} lento-btn--${size} ${className}`.trim();
  const content = (
    <>
      {icon}
      <span className="lento-btn__roll">
        <span className="lento-btn__roll-track">
          <span className="lento-btn__roll-text">{label}</span>
          <span className="lento-btn__roll-text" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
      {showArrow && <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noreferrer"}
        download={download === true ? "" : download || undefined}
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
