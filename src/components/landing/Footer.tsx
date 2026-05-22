import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2 text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary/15 ring-1 ring-primary/30">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          </span>
          <span className="font-semibold">Certified <span className="text-primary">Freelancer</span></span>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 Certified Freelancer. All rights reserved.</p>
      </div>
    </footer>
  );
}
