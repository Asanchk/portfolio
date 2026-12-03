import type { ReactNode } from "react";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  /** main = filled mint button, otherwise an outlined one */
  main?: boolean;
}

export default function LinkButton({ href, children, main = false }: LinkButtonProps) {
  const base = "inline-flex min-h-[46px] items-center rounded-full border px-5 font-semibold transition-colors";
  const style = main
    ? "border-mint bg-mint text-[#04140a] hover:bg-[#86f6a8]"
    : "border-line bg-[rgba(10,31,25,.7)] text-ink hover:border-mint";

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${style}`}>
      {children}
    </a>
  );
}
