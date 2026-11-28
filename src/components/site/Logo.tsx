export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`grid place-items-center rounded-xl bg-primary font-serif font-semibold text-primary-foreground ${large ? "size-11 text-2xl" : "size-9 text-xl"}`}>
        কা
      </span>
      <span className="leading-tight">
        <span className={`block font-serif font-semibold tracking-wide text-primary ${large ? "text-2xl" : "text-lg"}`}>
          KACHHE{large ? " (কাছে)" : ""}
        </span>
        {!large && <span className="block text-[11px] text-muted-foreground">কাছে • Sylhet Kiosk</span>}
      </span>
    </span>
  );
}
