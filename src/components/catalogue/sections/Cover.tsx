export default function Cover() {
  return (
    <div
      id="cover"
      data-section
      className="relative min-h-screen flex flex-col"
      style={{ background: 'var(--vert-fonce)' }}
    >
      {/* Photo background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/paysage-corse/story-2-web.jpg')" }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[var(--vert-fonce)]/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen p-16 lg:p-20">
        <div className="flex justify-between items-start">
          <div>
            <div className="font-['Cormorant_Garamond'] text-2xl font-light tracking-widest text-[var(--creme)]">
              Cas&apos;Apertura
            </div>
            <div className="text-[0.62rem] tracking-[0.2em] uppercase text-[var(--terre)] mt-1">
              Groupe SIAL · Fabrication Corse
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center py-12">
          <p className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--creme)]/50 mb-6">
            Catalogue · 2026
          </p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl lg:text-6xl font-light text-[var(--creme)] leading-tight mb-6">
            Chaque ouverture<br />
            est une <em>décision</em><br />
            d&apos;architecture.
          </h1>
          <p className="text-sm text-[var(--creme)]/70 leading-relaxed max-w-lg">
            Menuiseries sur mesure fabriquées en Corse. Cinq gammes, une exigence — du premier rendez-vous à la réception de chantier.
          </p>
          <div className="mt-10 flex gap-6 items-center">
            <div className="h-px w-10 bg-[var(--terre)]" />
            <span className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--creme)]/40">
              Essentielle · Harmoniosa · VISTA · LUMI · PRIMA
            </span>
          </div>
        </div>

        <div className="flex justify-between items-end">
          <div className="text-[0.7rem] text-[var(--creme)]/50 leading-relaxed">
            Cas&apos;Apertura · Campo Vallone · 20620 BIGUGLIA<br />
            04 95 58 80 35 · contact@casapertura.fr · www.apertura.corsica
          </div>
          <div className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--creme)]/30">
            Catalogue 2026 · Menuiseries Corse
          </div>
        </div>
      </div>
    </div>
  )
}
