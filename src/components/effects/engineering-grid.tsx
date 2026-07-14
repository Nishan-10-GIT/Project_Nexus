export function EngineeringGrid() {
  return (
    <div
      className="absolute inset-0 opacity-[0.22]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(circle at center, black 0%, black 48%, transparent 82%)",
        WebkitMaskImage: "radial-gradient(circle at center, black 0%, black 48%, transparent 82%)",
      }}
    />
  );
}