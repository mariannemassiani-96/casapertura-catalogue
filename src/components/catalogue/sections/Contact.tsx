export default function Contact() {
  return (
    <div id="contact" data-section className="relative bg-[var(--vert-fonce)] min-h-[400px]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/usines/extracted-1.jpg')" }}
      />

      <div className="relative z-10 p-10 lg:p-16 flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-1">
          <h2 className="font-['Cormorant_Garamond'] text-5xl font-light text-[var(--creme)] mb-8">
            Parlons de<br />votre projet.
          </h2>
          <div className="space-y-3 mb-8">
            {[
              { label: 'Showroom', value: 'Campo Vallone · 20620 BIGUGLIA' },
              { label: 'Téléphone', value: '04 95 58 80 35' },
              { label: 'Email', value: 'contact@casapertura.fr', href: 'mailto:contact@casapertura.fr' },
              { label: 'Web', value: 'www.apertura.corsica' },
              { label: 'Groupe', value: 'SIAL · Isula Vitrage' },
            ].map((line) => (
              <div key={line.label} className="flex gap-4 text-sm text-[var(--creme)]/80">
                <strong className="text-[var(--creme)] w-24 flex-shrink-0">{line.label}</strong>
                {line.href ? (
                  <a href={line.href} className="hover:text-[var(--terre)] transition-colors">
                    {line.value}
                  </a>
                ) : (
                  <span>{line.value}</span>
                )}
              </div>
            ))}
          </div>
          <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[var(--terre)] border border-[var(--terre)]/50 px-3 py-1.5">
            Sur rendez-vous · Particuliers &amp; professionnels
          </span>
        </div>

        <div className="lg:w-64">
          <div className="bg-white/10 border border-white/20 p-8 text-center">
            <p className="font-['Cormorant_Garamond'] text-xl text-[var(--creme)] mb-2">
              Cas&apos;Apertura
            </p>
            <p className="text-xs text-[var(--creme)]/60 leading-relaxed mb-4">
              Campo Vallone<br />
              20620 BIGUGLIA · Corse<br />
              04 95 58 80 35
            </p>
            <div className="text-[0.6rem] tracking-widest uppercase text-[var(--terre)]">
              Catalogue 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
