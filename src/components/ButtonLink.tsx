import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  className?: string;
  external?: boolean;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
  onClick,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-sunset text-white hover:bg-[#b04e33] shadow-[0_10px_24px_rgba(196,92,62,0.28)]",
    secondary:
      "bg-ocean text-white hover:bg-ocean-mid shadow-[0_10px_24px_rgba(11,61,74,0.22)]",
    ghost: "bg-white/15 text-white ring-1 ring-white/35 hover:bg-white/25",
    whatsapp: "bg-[#128C7E] text-white hover:bg-[#0e7a6e]",
  }[variant];

  const classNames = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-200",
    styles,
    className,
  );

  if (external) {
    return (
      <a href={href} className={classNames} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames} onClick={onClick}>
      {children}
    </Link>
  );
}
