import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className="font-display text-2xl font-medium tracking-editorial text-bordeaux">
        Sassalbini
      </span>
      <span className="hidden text-[0.6rem] uppercase tracking-eyebrow text-stone sm:inline">
        Dal 1968
      </span>
    </div>
  );
};

export default Logo;
