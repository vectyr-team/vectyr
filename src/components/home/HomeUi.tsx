import type { MouseEventHandler, ReactNode } from "react";

// Large price with a raised, smaller dollar sign
export const Big = ({ n }: { n: number }) => (
  <span className="inline-flex items-start">
    <span className="text-[0.46em] leading-none mt-[0.1em] mr-[0.06em]">$</span>
    {n.toLocaleString("en-US")}
  </span>
);

export const Tick = ({ className = "w-5 h-5 text-flame" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={"shrink-0 " + className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Plus = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

// The brand's slanted button
export const Cta = ({ href, children, className = "" }: LinkButtonProps) => (
  <a
    href={href}
    className={
      "home-btn home-skew inline-flex items-center justify-center bg-flame hover:bg-flame-hot text-paper font-bold text-[19px] px-8 min-h-[56px] rounded-[6px] " +
      className
    }
  >
    <span>
      {children} <Arrow />
    </span>
  </a>
);

export const Ghost = ({
  href,
  children,
  className = "",
  light = false,
  onClick,
}: LinkButtonProps & { light?: boolean }) => (
  <a
    href={href}
    onClick={onClick}
    className={
      "home-btn home-skew inline-flex items-center justify-center border-2 " +
      (light ? "border-void/25 hover:border-void text-void" : "border-mist/30 hover:border-mist text-mist") +
      " font-semibold text-[17px] px-7 min-h-[56px] rounded-[6px] " +
      className
    }
  >
    <span>{children}</span>
  </a>
);

// A full-bleed brand background with a legibility wash
export const Bg = ({
  src,
  className = "",
  wash = "bg-void/70",
}: {
  src: string;
  className?: string;
  wash?: string;
}) => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
    <img data-home-motion="background" src={src} alt="" className={"w-full h-full object-cover " + className} />
    <div className={"absolute inset-0 " + wash} />
  </div>
);
