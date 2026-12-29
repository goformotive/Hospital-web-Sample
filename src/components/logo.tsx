import { site } from "@/lib/site";

// Two capsules crossed into a medical cross, with one arm in the second colour.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={className} fill="currentColor">
      <rect x="13.5" width="13" height="40" rx="6.5" />
      <path d="M6.5 13.5H12v13H6.5a6.5 6.5 0 0 1 0-13z" />
      <path className="fill-pink" d="M28 13.5h5.5a6.5 6.5 0 0 1 0 13H28z" />
    </svg>
  );
}

export function Logo() {
  const words = site.name.split(" ");
  const last = words.length > 1 ? words.pop() : undefined;

  return (
    <span className="flex items-center gap-3">
      <LogoMark className="size-11 shrink-0" />
      <span className="text-[1.375rem] font-extrabold leading-[0.95] tracking-[-0.035em]">
        {words.join(" ")}
        {last && <span className="block">{last}</span>}
      </span>
    </span>
  );
}
