import { monogram } from "@/lib/monogram";
import { cn } from "@/lib/utils";

export function BrandLogo({
  icon,
  id,
  name,
  small,
}: {
  icon: string | null;
  id: string;
  name: string;
  small?: boolean;
}) {
  const size = small ? "size-6! rounded-md! text-[10px]!" : "";
  if (icon) {
    return (
      <span aria-hidden="true" className={cn("brand-icon", size)}>
        <img
          alt=""
          className="size-[66%] object-contain"
          decoding="async"
          height="24"
          loading="lazy"
          src={icon}
          width="24"
        />
      </span>
    );
  }
  const logo = monogram(name, id);
  const [background, borderColor, color] = logo.style
    .split(";")
    .map((part) => part.split(":")[1]!.trim());
  return (
    <span
      aria-hidden="true"
      className={cn("monogram", size)}
      style={{ background, borderColor, color }}
    >
      {logo.initials}
    </span>
  );
}
