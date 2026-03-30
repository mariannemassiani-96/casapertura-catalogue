export default function Reseau() {
  return (
    <div id="reseau" data-section className="p-10 lg:p-16 bg-white">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Notre réseau
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        Nos agences
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        Cas&apos;Apertura, c&apos;est un réseau d&apos;agences adossées à la fabrication Apertura en Corse, toutes engagées sur la même exigence de service.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div>
          <p className="text-[0.65rem] tracking-widest uppercase text-[var(--terre)] mb-3">Déjà ouvert</p>
          <h3 className="font-['Cormorant_Garamond'] text-2xl font-light text-[var(--vert)] mb-3">
            Cas&apos;Apertura<br />
            <em>Biguglia, Corse</em>
          </h3>
          <p className="text-sm text-[var(--gris)] leading-relaxed">
            Le showroom de référence. Un parcours immersif conçu pour comprendre, ressentir et choisir. Ouvert sur rendez-vous pour les particuliers, architectes et professionnels.
          </p>
        </div>
        <div className="border border-[var(--vert)]/20 p-6">
          <div className="text-[0.6rem] tracking-widest uppercase text-[var(--terre)] mb-1">Agence · Showroom</div>
          <div className="font-['Cormorant_Garamond'] text-xl text-[var(--vert)] mb-3">Cas&apos;Apertura Biguglia</div>
          <div className="text-xs text-[var(--gris)] mb-4">Campo Vallone · 20620 BIGUGLIA · Corse</div>
          <div className="text-sm leading-loose text-[var(--noir)]">
            <span className="font-semibold">T.</span> 04 95 58 80 35<br />
            <span className="font-semibold">E.</span> contact@casapertura.fr<br />
            <span className="font-semibold">W.</span> www.apertura.corsica<br />
            <span className="font-semibold">Responsable :</span> Laurent Deveze
          </div>
        </div>
      </div>
    </div>
  )
}
