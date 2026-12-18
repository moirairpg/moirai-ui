type StatusBadgeProps = {
  label: string;
};

export function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-destructive/10 px-1.5 text-[10px] font-medium leading-4 text-destructive">
      {label}
    </span>
  );
}
