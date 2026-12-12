import clsx from "clsx";

export default function Icon({
  name,
  className,
  filled = false,
  size = 20,
}: {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}) {
  return (
    <span
      className={clsx("material-symbols-outlined select-none", className)}
      style={{
        fontSize: size,
        fontVariationSettings: `"FILL" ${filled ? 1 : 0}, "wght" 400, "GRAD" 0, "opsz" 24`,
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
