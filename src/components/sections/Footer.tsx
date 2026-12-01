import { company, navLinks } from "@/lib/company";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-elevated">
      <div className="section-pad grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p
            className="font-display text-2xl tracking-[0.2em]"
            style={{ fontWeight: 800 }}
          >
            {company.wordmark}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground-muted">
            {company.legalName}
            <br />
            Interstate for-hire property carrier
            <br />
            {company.locationLabel}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="space-y-3 text-sm text-foreground-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow mb-4">Company</p>
          <ul className="space-y-3 text-sm leading-relaxed text-foreground-muted">
            <li>{company.address.full}</li>
            <li>
              <a href={company.phoneHref} className="hover:text-foreground">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={company.emailHref} className="hover:text-foreground">
                {company.email}
              </a>
            </li>
            <li>
              USDOT {company.usdot} · MC {company.mc}
            </li>
          </ul>
        </div>
      </div>

      <div className="section-pad flex flex-col gap-2 border-t border-border py-6 text-xs text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {company.legalName}. All rights reserved.</p>
        <p>Saint-Laurent, Montreal, Quebec, Canada</p>
      </div>
    </footer>
  );
}
