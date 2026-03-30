import Image from 'next/image'

const steps = [
  {
    num: '01',
    icon: '💬',
    name: 'Rendez-vous projet',
    desc: 'Découverte de vos besoins via le Mur des Besoins. Conseil gamme et vitrage.',
  },
  {
    num: '02',
    icon: '📐',
    name: 'Étude technique',
    desc: 'Relevé de cotes, plan de pose, coupes et détails. Coordination avec votre chantier.',
  },
  {
    num: '03',
    icon: '🏭',
    name: 'Fabrication',
    desc: 'Sur mesure en atelier en Corse. Chaque pièce identifiée par son Window ID.',
  },
  {
    num: '04',
    icon: '🏗️',
    name: 'Pose & contrôle',
    desc: 'Mise en œuvre par nos équipes. Vérification des étanchéités et finitions.',
  },
  {
    num: '05',
    icon: '✅',
    name: 'Réception & SAV',
    desc: 'Visite de réception, formation à la prise en main, suivi dans le temps.',
  },
]

export default function Processus() {
  return (
    <div id="processus" data-section className="p-10 lg:p-16 bg-[var(--creme)]">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Processus
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        De la conception<br />à la réception
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        Un accompagnement structuré, à chaque étape. Vous n&apos;avez pas à coordonner — nous le faisons pour vous.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-8" />

      {/* Steps */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-[var(--vert)]/[0.08] mb-8">
        {steps.map((step) => (
          <div key={step.num} className="bg-white p-6 text-center">
            <div className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--terre)] mb-3">{step.num}</div>
            <div className="text-2xl mb-3">{step.icon}</div>
            <div className="text-sm font-medium text-[var(--vert-fonce)] mb-2">{step.name}</div>
            <div className="text-xs text-[var(--gris)] leading-relaxed">{step.desc}</div>
          </div>
        ))}
      </div>

      {/* Photos */}
      <div className="grid grid-cols-3 gap-0">
        <div className="relative min-h-40 overflow-hidden">
          <Image
            src="/images/sial/IN%20CASA%20CALVI/IN%20CASA%201.jpg"
            alt="Rendez-vous projet Cas'Apertura"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative min-h-40 overflow-hidden">
          <Image
            src="/images/fabrication-materiau/gamme-seconda-vita.jpg"
            alt="Atelier de fabrication Cas'Apertura"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative min-h-40 overflow-hidden">
          <Image
            src="/images/sensation-ressenti/H10.png"
            alt="Pose menuiseries Cas'Apertura"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  )
}
