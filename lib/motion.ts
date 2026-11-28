export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;

export const toneClasses = {
  field: { panel: "bg-field text-white", muted: "text-white/75", mark: "bg-white", dot: "bg-field" },
  sarson: { panel: "bg-sarson text-dark", muted: "text-dark/70", mark: "bg-dark", dot: "bg-sarson" },
  ink: { panel: "bg-ink text-paper", muted: "text-paper/70", mark: "bg-sarson", dot: "bg-ink" },
} as const;
