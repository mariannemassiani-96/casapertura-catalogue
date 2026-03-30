const garanties = [
  {
    icon: '🛡️',
    title: 'Garantie fabrication',
    duree: '10 ans',
    desc: 'Défauts de fabrication sur l\'ensemble des profils, soudures et assemblages. Couvre la totalité de la menuiserie telle que livrée.',
  },
  {
    icon: '🪟',
    title: 'Garantie vitrage',
    duree: '10 ans',
    desc: 'Perte d\'étanchéité du double ou triple vitrage isolant. Remplacement pris en charge sans discussion sur les pièces concernées.',
  },
  {
    icon: '⚙️',
    title: 'Garantie quincaillerie',
    duree: '5 ans',
    desc: 'Ferco standard et options premium. Couvre le fonctionnement des crémones, charnières, poignées et systèmes de fermeture.',
  },
  {
    icon: '🎨',
    title: 'Garantie finition',
    duree: '10 ans',
    desc: 'Tenue des laques, thermolaqués et anodisations. Validée selon les normes QUALICOAT et QUALANOD pour l\'aluminium.',
  },
  {
    icon: '🔧',
    title: 'SAV réactif',
    duree: 'Toujours',
    desc: 'Chaque menuiserie est identifiée par son Window ID. Intervention rapide, identification immédiate de la pièce, prise en charge sans paperasse.',
  },
  {
    icon: '📞',
    title: 'Interlocuteur unique',
    duree: 'De A à Z',
    desc: 'Un seul contact pour votre projet, de la conception à la réception. Pas de transfert entre services, pas de perte d\'information.',
  },
]

export default function Garanties() {
  return (
    <div id="garanties" data-section className="p-10 lg:p-16 bg-[var(--creme)]">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Nos engagements
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        Garanties &amp; SAV
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        Choisir Cas&apos;Apertura, c&apos;est choisir une menuiserie qui dure. Nos engagements sont concrets, documentés et traçables grâce au Window ID.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[var(--vert)]/[0.08] mb-8">
        {garanties.map((g, i) => (
          <div key={i} className="bg-white p-6">
            <div className="text-3xl mb-4">{g.icon}</div>
            <div className="text-sm font-medium text-[var(--vert-fonce)] mb-1">{g.title}</div>
            <div className="font-['Cormorant_Garamond'] text-2xl text-[var(--terre)] mb-3">{g.duree}</div>
            <p className="text-sm text-gray-500 leading-relaxed">{g.desc}</p>
          </div>
        ))}
      </div>

      <div className="p-5 bg-white border-l-4 border-[var(--vert)] text-sm text-gray-600 leading-relaxed">
        <strong className="text-[var(--noir)]">Traçabilité Window ID :</strong>{' '}
        Chaque menuiserie porte une étiquette individuelle avec son numéro unique, ses caractéristiques et un QR code. En cas d&apos;intervention SAV, un simple scan suffit pour identifier la pièce, retrouver son historique et commander les pièces adaptées.
      </div>
    </div>
  )
}
