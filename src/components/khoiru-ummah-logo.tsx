
import { cn } from "@/lib/utils";

export function KhoiruUmmahLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center rounded-full bg-primary p-2", className)} style={{
        background: 'linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)))'
    }}>
        <svg
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-label="Khoiru Ummah Logo"
        >
            <text x="50" y="68" fontFamily="sans-serif" fontSize="50" fontWeight="bold" fill="hsl(var(--primary-foreground))" textAnchor="middle">
                KU
            </text>
        </svg>
    </div>
  );
}
