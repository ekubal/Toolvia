import { Icon, type IconName } from "./icons";

export function SectionHeading({
  id,
  icon,
  size = "md",
  children,
}: {
  id?: string;
  icon: IconName;
  size?: "md" | "lg";
  children: React.ReactNode;
}) {
  if (size === "lg") {
    return (
      <h2 id={id} className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-light text-accent">
          <Icon name={icon} className="size-5" />
        </span>
        {children}
      </h2>
    );
  }

  return (
    <h2 id={id} className="flex items-center gap-3 text-xl font-semibold text-foreground">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-light text-accent">
        <Icon name={icon} className="size-5" />
      </span>
      {children}
    </h2>
  );
}
