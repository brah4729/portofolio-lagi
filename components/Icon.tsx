const PATHS = {
  close: "M5 5l14 14M19 5 5 19",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  out: "M6 18 18 6M8 6h10v10",
  swap: "M12 3a9 9 0 0 0 0 18Z",
} as const;

export default function Icon({ name, size = 22 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      {name === "swap" && <circle cx="12" cy="12" r="9" />}
      <path d={PATHS[name]} fill={name === "swap" ? "currentColor" : undefined} />
    </svg>
  );
}
