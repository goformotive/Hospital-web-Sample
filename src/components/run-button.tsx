// Pauses or restarts a section that moves by itself. Hidden when the visitor prefers reduced motion.
export function RunButton({
  playing,
  name,
  onToggle,
  className,
}: {
  playing: boolean;
  name: string;
  onToggle: () => void;
  className: string;
}) {
  return (
    <button
      type="button"
      aria-label={playing ? `Pause the ${name}` : `Run the ${name}`}
      onClick={onToggle}
      className={`ml-auto grid size-11 shrink-0 place-items-center rounded-full border-2 md:size-12 motion-reduce:hidden ${className}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="currentColor">
        <path d={playing ? "M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" : "M7 3.5v17L20.5 12z"} />
      </svg>
    </button>
  );
}
