import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: "gold" | "blue" | "coral" | "cream";
  full?: boolean;
};

const tones = {
  gold: "bg-sunshine text-ink border-[#f39b11]",
  blue: "bg-royal text-white border-[#08419b]",
  coral: "bg-coral text-white border-[#c9423d]",
  cream: "bg-cream text-ink border-[#ead8ad]",
};

export function PrimaryButton({ children, tone = "gold", full = false, className = "", ...props }: Props) {
  return (
    <button
      {...props}
      className={`min-h-14 rounded-2xl border-b-[5px] px-6 py-3 text-lg font-black shadow-soft transition-transform hover:-translate-y-0.5 active:translate-y-1 active:border-b-2 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-55 ${tones[tone]} ${full ? "w-full" : ""} ${className}`}
    >
      {children}
    </button>
  );
}
