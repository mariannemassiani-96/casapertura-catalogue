const besoins = [
  {
    icon: '🔒',
    title: 'Sécurité',
    desc: "Protection de votre intérieur. Niveaux de fermeture configurables, vitrage feuilleté, cylindres certifiés A2P.",
    tags: ['Toutes gammes'],
    accent: false,
  },
  {
    icon: '✨',
    title: 'Esthétique',
    desc: "La menuiserie fait partie de l'architecture. Profils fins, teintes RAL sur mesure, finitions premium ou discrètes.",
    tags: ['Harmoniosa', 'VISTA'],
    accent: false,
  },
  {
    icon: '🌡️',
    title: 'Confort thermique',
    desc: "Isolation contre le froid corse ou la chaleur estivale. Double vitrage basse émissivité, argon, seuils adaptés.",
    tags: ['Essentielle', 'Harmoniosa'],
    accent: false,
  },
  {
    icon: '🌟',
    title: 'Confort visuel',
    desc: "Lumière naturelle maîtrisée. Vitrages contrôle solaire, grandes surfaces vitrées, orientation des ouvrants.",
    tags: ['VISTA', 'LUMI'],
    accent: false,
  },
  {
    icon: '🔊',
    title: 'Confort acoustique',
    desc: "Vitrages acoustiques feuilletés pour les zones exposées au bruit. Réduction significative des nuisances extérieures.",
    tags: ['Harmoniosa', 'VISTA'],
    accent: false,
  },
  {
    icon: '🚪',
    title: 'Passage',
    desc: "Fluidité des circulations, largeurs adaptées, accessibilité PMR, seuils encastrés pour les constructions neuves.",
    tags: ['PRIMA', 'LUMI'],
    accent: false,
  },
  {
    icon: '🍃',
    title: 'Aération',
    desc: "Ventilation naturelle maîtrisée : sans aération, aération standard ou hygroréglable selon l'exposition et l'usage.",
    tags: ['Essentielle', 'Harmoniosa'],
    accent: false,
  },
  {
    icon: '💬',
    title: 'Notre méthode',
    desc: "Chaque projet commence par une écoute. Nous identifions vos priorités avant de proposer une solution.",
    tags: ['Rendez-vous sur mesure'],
    accent: true,
  },
]

export default function MurDesBesoins() {
  return (
    <div id="besoins" data-section className="p-10 lg:p-16 bg-[var(--creme)]">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Notre méthode
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        Le Mur<br />des Besoins
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        Avant de choisir une menuiserie, nous comprenons comment vous habitez. Chaque projet commence par une conversation — pas par un catalogue.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-8" />

      {/* Quote */}
      <div className="relative mb-8 p-6 lg:p-8 bg-[var(--vert-fonce)] overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-full bg-[var(--terre)]/[0.06]" />
        <p className="font-['Cormorant_Garamond'] text-xl lg:text-2xl font-light text-[var(--creme)] leading-relaxed relative z-10">
          « Chaque ouverture répond à un besoin. Nous commençons toujours par là. »
        </p>
      </div>

      {/* Grid besoins */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--vert)]/[0.08] mb-6">
        {besoins.map((b, i) => (
          <div
            key={i}
            className={`p-6 ${b.accent ? 'bg-[var(--vert)]/[0.04] border-l-4 border-[var(--terre)]' : 'bg-white'}`}
          >
            <div className="text-2xl mb-3">{b.icon}</div>
            <div className="font-['Cormorant_Garamond'] text-base text-[var(--vert)] mb-2">{b.title}</div>
            <p className="text-[0.72rem] text-[var(--gris)] leading-relaxed italic mb-3">{b.desc}</p>
            <div className="flex gap-1 flex-wrap">
              {b.tags.map((tag, j) => (
                <span
                  key={j}
                  className={`text-[0.55rem] tracking-wider uppercase px-2 py-0.5 ${
                    b.accent
                      ? 'bg-[var(--terre)]/20 text-[var(--terre)]'
                      : 'bg-[var(--vert)]/[0.08] text-[var(--vert)]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Note */}
      <div className="p-5 bg-white border-l-4 border-[var(--vert)] text-sm text-gray-600 leading-relaxed">
        <strong className="text-[var(--noir)]">Votre maison, pièce par pièce.</strong>{' '}
        Salon, chambre, cuisine, terrasse — chaque espace a ses contraintes et ses priorités. Notre méthode permet de définir le bon produit pour chaque ouverture, indépendamment. Découvrez notre approche en détail sur <strong>apertura.corsica/nos-besoins</strong>
      </div>
    </div>
  )
}
