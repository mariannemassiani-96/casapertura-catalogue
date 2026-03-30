import Image from 'next/image'

const produits = [
  {
    id: 'volet-roulant',
    name: 'Volet roulant',
    badge: 'ALU · PVC',
    desc: 'Motorisé ou manuel, intégré en tunnel ou en coffre apparent. Protection solaire, thermique et sécuritaire. Commande filaire, radio ou domotique compatible.',
    points: [
      'Coffre intégré en tableau ou en applique',
      'Motorisation radio Somfy ou filaire en option',
      'Lames aluminium double paroi avec isolation',
      'Compatible toutes gammes Cas\'Apertura',
    ],
    imageSrc: null,
    svg: (
      <svg viewBox="0 0 100 80" fill="none" className="w-full h-full opacity-40">
        <rect x="5" y="5" width="90" height="15" stroke="white" strokeWidth="1.5" fill="none"/>
        <rect x="5" y="20" width="90" height="8" stroke="white" strokeWidth="0.8" fill="white" fillOpacity="0.1"/>
        <rect x="5" y="28" width="90" height="8" stroke="white" strokeWidth="0.8" fill="white" fillOpacity="0.1"/>
        <rect x="5" y="36" width="90" height="8" stroke="white" strokeWidth="0.8" fill="white" fillOpacity="0.1"/>
        <rect x="5" y="44" width="90" height="8" stroke="white" strokeWidth="0.8" fill="white" fillOpacity="0.08"/>
        <rect x="5" y="52" width="90" height="8" stroke="white" strokeWidth="0.8" fill="white" fillOpacity="0.06"/>
        <rect x="5" y="60" width="90" height="15" stroke="white" strokeWidth="1" fill="none" strokeDasharray="3 2"/>
      </svg>
    ),
  },
  {
    id: 'volet-battant',
    name: 'Volet battant',
    badge: 'ALU · PVC',
    desc: 'Traditionnel ou contemporain, en applique ou en feuillure. Lames persiennées, pleines ou à battants. Solution sur mesure assortie à votre menuiserie.',
    points: [
      'Aluminium thermolaqué RAL sur mesure',
      'Lames Z, persiennées ou panneau plein',
      'Crémone et barres de fermeture ALU',
      'Finitions coordonnées à vos fenêtres',
    ],
    imageSrc: null,
    svg: (
      <svg viewBox="0 0 100 80" fill="none" className="w-full h-full opacity-40">
        <rect x="8" y="5" width="38" height="70" stroke="white" strokeWidth="1.5"/>
        <rect x="54" y="5" width="38" height="70" stroke="white" strokeWidth="1.5"/>
        <line x1="8" y1="15" x2="46" y2="15" stroke="white" strokeWidth="0.6"/>
        <line x1="8" y1="25" x2="46" y2="25" stroke="white" strokeWidth="0.6"/>
        <line x1="8" y1="35" x2="46" y2="35" stroke="white" strokeWidth="0.6"/>
        <line x1="8" y1="45" x2="46" y2="45" stroke="white" strokeWidth="0.6"/>
        <line x1="8" y1="55" x2="46" y2="55" stroke="white" strokeWidth="0.6"/>
        <line x1="8" y1="65" x2="46" y2="65" stroke="white" strokeWidth="0.6"/>
        <line x1="54" y1="15" x2="92" y2="15" stroke="white" strokeWidth="0.6"/>
        <line x1="54" y1="25" x2="92" y2="25" stroke="white" strokeWidth="0.6"/>
        <line x1="54" y1="35" x2="92" y2="35" stroke="white" strokeWidth="0.6"/>
        <line x1="54" y1="45" x2="92" y2="45" stroke="white" strokeWidth="0.6"/>
        <line x1="54" y1="55" x2="92" y2="55" stroke="white" strokeWidth="0.6"/>
        <line x1="54" y1="65" x2="92" y2="65" stroke="white" strokeWidth="0.6"/>
        <circle cx="44" cy="40" r="2" fill="white" opacity="0.6"/>
        <circle cx="56" cy="40" r="2" fill="white" opacity="0.6"/>
      </svg>
    ),
  },
  {
    id: 'porte-garage',
    name: 'Porte de garage',
    badge: 'ALU · Motorisé',
    desc: 'Sectionnelle plafond, basculante ou latérale. Aluminium avec isolation intégrée. Motorisation standard incluse, commande par badge, télécommande ou smartphone.',
    points: [
      'Sectionnelle plafond ou basculante sur mesure',
      'Panneaux ALU isolés, finitions RAL au choix',
      'Motorisation LiftMaster ou Somfy de série',
      'Vitrage en bandeau disponible',
    ],
    imageSrc: null,
    svg: (
      <svg viewBox="0 0 100 80" fill="none" className="w-full h-full opacity-40">
        <rect x="5" y="10" width="90" height="65" stroke="white" strokeWidth="1.5"/>
        <line x1="5" y1="26" x2="95" y2="26" stroke="white" strokeWidth="0.8"/>
        <line x1="5" y1="42" x2="95" y2="42" stroke="white" strokeWidth="0.8"/>
        <line x1="5" y1="58" x2="95" y2="58" stroke="white" strokeWidth="0.8"/>
        <rect x="35" y="13" width="30" height="10" stroke="white" strokeWidth="0.6" fill="white" fillOpacity="0.15"/>
        <rect x="35" y="29" width="30" height="10" stroke="white" strokeWidth="0.6" fill="white" fillOpacity="0.15"/>
        <circle cx="50" cy="5" r="3" stroke="white" strokeWidth="0.8"/>
        <line x1="50" y1="8" x2="50" y2="12" stroke="white" strokeWidth="0.8"/>
      </svg>
    ),
  },
  {
    id: 'moustiquaire',
    name: 'Moustiquaire',
    badge: 'Sur mesure',
    desc: 'Cadre fixe, enroulable latéral ou plissé. S\'adapte à toutes les menuiseries Cas\'Apertura. Fibre de verre ou polyester, profils ALU discrets.',
    points: [
      'Cadre fixe ou enroulable selon l\'ouverture',
      'Moustiquaire plissée pour portes-fenêtres',
      'Profils ALU thermolaqués assortis à la menuiserie',
      'Fibre de verre standard ou antiallergène',
    ],
    imageSrc: null,
    svg: (
      <svg viewBox="0 0 100 80" fill="none" className="w-full h-full opacity-40">
        <rect x="5" y="5" width="90" height="70" stroke="white" strokeWidth="1.5"/>
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1="5" y1={14 + i * 9} x2="95" y2={14 + i * 9} stroke="white" strokeWidth="0.3" opacity="0.5"/>
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={14 + i * 8} y1="5" x2={14 + i * 8} y2="75" stroke="white" strokeWidth="0.3" opacity="0.5"/>
        ))}
      </svg>
    ),
  },
  {
    id: 'store-interieur',
    name: 'Store intérieur',
    badge: 'Intérieur · Sur mesure',
    desc: 'Store enrouleur, vénitien ou jour/nuit. Pose en applique ou en feuillure. Large choix de tissus tamisant, occultant ou screen.',
    points: [
      'Store enrouleur tamisant, occultant ou screen solaire',
      'Store vénitien aluminium lames 25 ou 50 mm',
      'Store jour/nuit pour lumière et intimité modulables',
      'Motorisation Somfy disponible sur tous modèles',
    ],
    imageSrc: '/images/gamme-interieure/interieur-a.jpg',
    svg: null,
  },
  {
    id: 'garde-corps-barreau',
    name: 'Garde-corps barreaudé',
    badge: 'ALU · NF P01-012',
    desc: 'Barreaudage vertical aluminium, conforme norme NF P01-012. Fixation sur dalle ou en about de plancher. Profils ALU thermolaqués, poteaux ronds ou carrés.',
    points: [
      'Barreaudage vertical ALU, écartement ≤ 11 cm (norme)',
      'Poteaux ronds Ø50 ou carrés 50×50 mm',
      'Main courante plate ou ronde, hauteur 100/110 cm',
      'Finitions RAL coordonnées à vos menuiseries',
    ],
    imageSrc: '/images/garde-corps/photo-1695106180868-b10e7cea0189.avif',
    svg: null,
  },
  {
    id: 'garde-corps-vitre',
    name: 'Garde-corps vitré',
    badge: 'Verre feuilleté · ALU',
    desc: 'Verre feuilleté sécurit 44.2 ou 55.2, encadrement aluminium ou système à pince. Vue panoramique préservée, confort et sécurité.',
    points: [
      'Verre feuilleté 44.2 (8 mm) ou 55.2 (10 mm)',
      'Système à pince inox ou encadrement ALU discret',
      'Main courante ALU plate ou bois sur option',
      'Adapté balcons, terrasses, escaliers intérieurs',
    ],
    imageSrc: '/images/garde-corps/photo-1695106180868-b10e7cea0189.avif',
    svg: null,
  },
]

export default function ProduitsComplementaires() {
  return (
    <div id="produits-complementaires" data-section className="p-10 lg:p-16 bg-[var(--creme)]">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Nos produits
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        Produits<br />complémentaires
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        Au-delà des menuiseries, Cas&apos;Apertura propose une gamme complète de produits complémentaires — volets, protections solaires, occultations, garde-corps — tous fabriqués ou sélectionnés avec la même exigence.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-10" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[var(--vert)]/[0.08]">
        {produits.map((p) => (
          <div key={p.id} id={p.id} data-section className="flex flex-col sm:flex-row bg-white min-h-[220px]">
            {/* Image / SVG */}
            <div className="relative w-full sm:w-48 flex-shrink-0 min-h-[160px] bg-[var(--vert-fonce)] flex items-center justify-center overflow-hidden">
              {p.imageSrc ? (
                <Image
                  src={p.imageSrc}
                  alt={p.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-3/4 h-2/3">{p.svg}</div>
              )}
              <div className="absolute top-3 left-3 text-[0.55rem] tracking-widest uppercase text-white/70 border border-white/25 px-1.5 py-0.5">
                {p.badge}
              </div>
            </div>

            {/* Contenu */}
            <div className="flex-1 p-6">
              <div className="font-['Cormorant_Garamond'] text-xl font-light text-[var(--vert-fonce)] mb-1">
                {p.name}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.points.map((pt, i) => (
                  <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-[var(--terre)] mt-0.5 flex-shrink-0">—</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-5 bg-white border-l-4 border-[var(--vert)] text-sm text-gray-600 leading-relaxed">
        <strong className="text-[var(--noir)]">Ces produits sont posés et garantis par Cas&apos;Apertura.</strong>{' '}
        Un interlocuteur unique pour l&apos;ensemble de votre projet — menuiseries, protections solaires, garde-corps. Demandez un devis global lors de votre rendez-vous.
      </div>
    </div>
  )
}
