import type { ReactNode } from "react";

import { images } from "@/assets/images";
import { LogoMark } from "@/components/brand/Logo";
import { DemoNotice } from "@/components/common/DemoNotice";

/** Shared split layout for sign up / log in / forgot password screens. */
export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="container-maz grid min-h-[calc(100vh-4rem)] items-center gap-10 py-10 lg:grid-cols-2">
      <div className="relative hidden h-full max-h-[720px] overflow-hidden rounded-4xl lg:block">
        <img src={images.sweatshirtLifestyle.src} alt={images.sweatshirtLifestyle.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
        <p className="absolute bottom-10 left-10 right-10 font-display text-4xl italic leading-tight text-espresso-foreground">One MAZ account for Zen Space and the Shop.</p>
      </div>
      <div className="mx-auto w-full max-w-md space-y-6">
        <LogoMark className="h-12 w-12" />
        <div>
          <h1 className="font-display text-4xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
        </div>
        {children}
        <DemoNotice>MAZ accounts are coming soon. These screens are a preview — nothing you enter is sent or stored.</DemoNotice>
        {footer && <div className="text-sm text-muted-foreground">{footer}</div>}
      </div>
    </div>
  );
}

export function FormField({ id, label, ...props }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <input id={id} className="flex h-12 w-full rounded-xl border border-input bg-card px-4 text-base outline-none transition focus-visible:border-honey focus-visible:ring-2 focus-visible:ring-ring/40" {...props} />
    </div>
  );
}
