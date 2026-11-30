export function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 opacity-[0.03]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(237, 232, 223, 0.75) 0.5px, transparent 0.5px), radial-gradient(rgba(237, 232, 223, 0.45) 0.5px, transparent 0.5px)",
        backgroundSize: "4px 4px",
        backgroundPosition: "0 0, 2px 2px",
      }}
    />
  );
}
