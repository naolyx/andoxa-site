const FOOTER_LINKS = ["Conditions", "Confidentialité", "Support"];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-12">
      <div className="mx-auto max-w-7xl text-center">
        <div className="mb-1.5 text-lg font-bold">Andoxa</div>
        <div className="mb-5 text-sm text-muted-foreground">
          La plateforme de prospection B2B pour Junior-Entreprises
        </div>
        <div className="flex justify-center gap-7">
          {FOOTER_LINKS.map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
