import Image from 'next/image'
import GammeCard from './GammeCard'

const svgEssentielle = (
  <svg viewBox="0 0 100 100" fill="none">
    <rect x="10" y="10" width="80" height="80" stroke="white" strokeWidth="1"/>
    <line x1="50" y1="10" x2="50" y2="90" stroke="white" strokeWidth="0.8"/>
    <line x1="10" y1="50" x2="90" y2="50" stroke="white" strokeWidth="0.8"/>
  </svg>
)

const svgHarmoniosa = (
  <svg viewBox="0 0 100 100" fill="none">
    <rect x="5" y="5" width="90" height="90" stroke="white" strokeWidth="0.5"/>
    <line x1="50" y1="5" x2="50" y2="95" stroke="white" strokeWidth="1.5"/>
    <circle cx="50" cy="50" r="3" fill="white" opacity="0.5"/>
  </svg>
)

const svgVista = (
  <svg viewBox="0 0 100 100" fill="none">
    <rect x="5" y="20" width="90" height="60" stroke="white" strokeWidth="1"/>
    <line x1="5" y1="20" x2="50" y2="5" stroke="white" strokeWidth="0.5"/>
    <line x1="95" y1="20" x2="50" y2="5" stroke="white" strokeWidth="0.5"/>
  </svg>
)

const svgLumi = (
  <svg viewBox="0 0 100 100" fill="none">
    <line x1="50" y1="5" x2="50" y2="95" stroke="white" strokeWidth="2"/>
    <rect x="10" y="20" width="35" height="60" stroke="white" strokeWidth="0.8"/>
    <rect x="55" y="20" width="35" height="60" stroke="white" strokeWidth="0.8"/>
  </svg>
)

const svgPrima = (
  <svg viewBox="0 0 100 100" fill="none">
    <rect x="20" y="10" width="60" height="80" rx="2" stroke="white" strokeWidth="1.5"/>
    <rect x="25" y="15" width="22" height="30" rx="1" stroke="white" strokeWidth="0.8"/>
    <rect x="53" y="15" width="22" height="30" rx="1" stroke="white" strokeWidth="0.8"/>
    <circle cx="68" cy="52" r="2" fill="white" opacity="0.6"/>
  </svg>
)

export default function Gammes() {
  return (
    <>
      {/* Section intro gammes */}
      <div id="gammes" data-section className="p-10 lg:p-16 bg-[var(--creme)]">
        <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
          Nos gammes
        </p>
        <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
          Une réponse<br />pour chaque projet
        </h2>
        <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-8">
          Six gammes de menuiseries, toutes fabriquées sur mesure en Corse. Des lignes simples à l&apos;exception architecturale — Essentielle, Harmoniosa, VISTA, LUMI ou PRIMA — il existe une gamme Cas&apos;Apertura pour chaque ambition.
        </p>
        <div className="relative w-full aspect-[16/6] overflow-hidden">
          <Image
            src="/images/gamme-harmoniosa/hero-vision-web.jpg"
            alt="Menuiseries sur mesure — Cas'Apertura"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Gamme Essentielle */}
      <GammeCard
        id="g-essentielle"
        num="01"
        name="Essentielle"
        sub="Sobriété · Fiabilité · Durabilité"
        badge="ALU · PVC"
        philo="Des lignes simples, des solutions éprouvées, une fabrication rigoureuse. L'Essentielle privilégie l'efficacité, la justesse et la pérennité."
        points={[
          'Aluminium ou PVC selon votre projet',
          'Performances thermiques et acoustiques au niveau des exigences actuelles',
          'Design sobre et intemporel',
          'Fabrication locale en Corse',
        ]}
        idealPour="Résidentiel courant · Rénovation maîtrisée · Logements collectifs · Là où l'essentiel suffit"
        svgDecor={svgEssentielle}
        imageSrc="/images/gammes/extracted-bg-0.jpg"
        imageAlt="Gamme Essentielle — Cas'Apertura"
      />

      {/* Gamme Harmoniosa */}
      <GammeCard
        id="g-harmoniosa"
        num="02"
        name="Harmoniosa"
        sub="Architecture · Finesse · Sur mesure"
        badge="ALU · PVC"
        philo="Une gamme d'une grande flexibilité : large choix de coloris RAL, finitions mat, satiné ou laqué, multiples configurations. Harmoniosa s'adapte à chaque projet, chaque style, chaque contrainte."
        points={[
          'Aluminium à rupture de pont thermique ou PVC haute performance',
          'Profils fins, cadres discrets, présence architecturale maîtrisée',
          'Frappes, coulissants 2 et 3 rails, galandages',
          'Fabrication sur mesure en Corse',
        ]}
        idealPour="Villas contemporaines · Rénovation énergétique · Extensions qualitatives · Projets architecturaux"
        svgDecor={svgHarmoniosa}
        imageSrc="/images/gammes/extracted-bg-1.jpg"
        imageAlt="Gamme Harmoniosa — Cas'Apertura"
        reverse
      />

      {/* Gamme VISTA */}
      <GammeCard
        id="g-premium"
        num="03"
        name="VISTA"
        sub="Exigence · Détail · Accompagnement"
        badge="ALU · Haute performance"
        philo="Ici, tout est question de mesure, de détail et d'intention. La technique s'efface derrière l'usage et la lumière."
        points={[
          'Profils aluminium hautes performances',
          'Configurations et dimensions sur mesure complexes',
          'Finitions poussées, quincaillerie premium',
          'Accompagnement projet personnalisé de A à Z',
        ]}
        idealPour="Villas d'exception · Bâtiments tertiaires qualitatifs · Projets architecturaux exigeants"
        svgDecor={svgVista}
        imageSrc="/images/gammes/extracted-bg-2.jpg"
        imageAlt="Gamme VISTA — Cas'Apertura"
      />

      {/* Gamme LUMI */}
      <GammeCard
        id="g-lumi"
        num="04"
        name="LUMI"
        sub="Cloisons · Portes · Séparations"
        badge="Cloisons · Portes"
        philo="Créer des séparations sans rompre les volumes. Laisser circuler la lumière tout en structurant les usages."
        points={[
          'Cloisons vitrées et portes aluminium / verre',
          'Cohérence esthétique avec les menuiseries extérieures',
          'Transparence, seuils et lumière intérieure maîtrisés',
          'Fabrication sur mesure',
        ]}
        idealPour="Aménagements intérieurs contemporains · Espaces de vie ouverts · Projets architecturaux"
        svgDecor={svgLumi}
        imageSrc="/images/gammes/extracted-bg-3.jpg"
        imageAlt="Gamme LUMI — Cas'Apertura"
        reverse
      />

      {/* Gamme PRIMA */}
      <GammeCard
        id="g-prima"
        num="05"
        name="PRIMA"
        sub="Gamme portes · Service · Résidentiel · Tertiaire"
        badge="Portes · ALU"
        philo="&quot;La porte est le premier seuil architectural. Elle doit rassurer, résister et représenter.&quot;"
        points={[
          'Porte de service — accès secondaire, garage, local technique. Robustesse et étanchéité, serrure multipoints standard.',
          'Prima résidentielle — premier seuil architectural. Sécurité, isolation et esthétique traitées ensemble. Large palette de finitions ALU.',
          'Prima lourde tertiaire — ERP, immeuble, magasin. ALU uniquement, ferme-porte, contrôle d\'accès, gâche électrique.',
          'Niveaux de sécurité configurables : kit standard · kit renforcé · accès connecté Bluetooth/RFID',
          '<strong>Prima Pivot</strong> — porte à axe de rotation centré ou décentré. Grand format, impact visuel maximal. ALU uniquement, conçue sur mesure pour les entrées architecturales.',
        ]}
        idealPour="Toute entrée principale ou secondaire — du studio au bâtiment tertiaire. ALU uniquement."
        idealLabel="Adapté pour"
        svgDecor={svgPrima}
        imageSrc="/images/gamme-facade/photo-1761971976519-7e27a35c9c49.avif"
        imageAlt="Gamme PRIMA — Cas'Apertura"
        extraContent={
          <div className="grid grid-cols-3 gap-3 mt-4 px-0 bg-[var(--creme)]">
            <div className="p-3 bg-black/[0.04] text-sm text-gray-500">
              <strong className="text-[var(--noir)]">Sécurité</strong><br />
              Kit standard · Kit renforcé · Accès connecté (cylindre Bluetooth/RFID)
            </div>
            <div className="p-3 bg-black/[0.04] text-sm text-gray-500">
              <strong className="text-[var(--noir)]">Vitrage</strong><br />
              Standard · Feuilleté · Retardataire · Acoustique · Contrôle solaire
            </div>
            <div className="p-3 bg-black/[0.04] text-sm text-gray-500">
              <strong className="text-[var(--noir)]">Seuil</strong><br />
              Classique · PMR · Encastré (neuf uniquement)
            </div>
          </div>
        }
      />
    </>
  )
}
