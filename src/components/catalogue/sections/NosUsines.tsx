import Image from 'next/image'

export default function NosUsines() {
  return (
    <div id="nos-usines" data-section className="p-10 lg:p-16 bg-white">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Fabriqué en Corse
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        Nos usines
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        Vos menuiseries ne viennent pas d&apos;un catalogue continental. Elles sont fabriquées sur mesure à Biguglia, par deux ateliers du Groupe SIAL — à moins de 200 km de la plupart des chantiers corses.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-8" />

      {/* Les deux entités */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-10">
        <div className="border border-black/10 overflow-hidden">
          <div className="bg-[var(--vert)] text-white px-5 py-4">
            <div className="text-[0.62rem] tracking-wider uppercase opacity-70 mb-1">Atelier menuiseries</div>
            <div className="text-xl font-bold">SIAL</div>
          </div>
          <div className="p-5 text-sm text-gray-600 leading-relaxed">
            Fabrication de toutes les menuiseries aluminium et PVC sur mesure. Coupe des profils, usinage à commande numérique, soudure PVC, assemblage, pose de la quincaillerie et contrôle final — tout en interne, sur un seul site.
          </div>
        </div>
        <div className="border border-black/10 overflow-hidden">
          <div className="bg-[var(--noir)] text-white px-5 py-4">
            <div className="text-[0.62rem] tracking-wider uppercase opacity-70 mb-1">Atelier vitrages</div>
            <div className="text-xl font-bold">ISULA Vitrage</div>
          </div>
          <div className="p-5 text-sm text-gray-600 leading-relaxed">
            Fabrication des unités de vitrage isolant (doubles vitrages, feuilletés, acoustiques, contrôle solaire). Les vitrages sont assemblés sur place et intégrés directement dans les menuiseries SIAL — même site, même chaîne.
          </div>
        </div>
      </div>

      {/* Image + chiffres */}
      <div className="grid grid-cols-5 gap-0 mb-8">
        <div className="col-span-3 relative aspect-[3/2] overflow-hidden">
          <Image
            src="/images/usines/extracted-0.jpg"
            alt="Atelier de fabrication SIAL — Biguglia, Corse"
            fill
            className="object-cover"
          />
        </div>
        <div className="col-span-2 bg-[var(--vert)] text-white p-8 flex flex-col justify-around">
          <div>
            <div className="text-4xl font-bold">100%</div>
            <div className="text-sm opacity-80 mt-1 leading-relaxed">sur mesure<br />Aucun article standard</div>
          </div>
          <div>
            <div className="text-4xl font-bold">1 site</div>
            <div className="text-sm opacity-80 mt-1 leading-relaxed">Biguglia, Corse<br />profil → vitrage → contrôle</div>
          </div>
          <div>
            <div className="text-4xl font-bold">&lt; 200 km</div>
            <div className="text-sm opacity-80 mt-1 leading-relaxed">de la majorité<br />des chantiers corses</div>
          </div>
        </div>
      </div>

      {/* Deux arguments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <div className="p-6 border-t-2 border-[var(--vert)] bg-[var(--vert)]/[0.05]">
          <div className="text-[0.72rem] font-bold text-[var(--vert)] uppercase tracking-wider mb-3">
            Fabriqué ici — ce que ça change pour vous
          </div>
          <ul className="text-sm text-gray-600 leading-loose list-none">
            <li>→ Délais maîtrisés — pas d&apos;aléas import</li>
            <li>→ Suivi direct avec l&apos;atelier en cas de modification</li>
            <li>→ SAV réactif : la pièce est à 200 km, pas en Europe</li>
            <li>→ Emplois et savoir-faire locaux préservés</li>
          </ul>
        </div>
        <div className="p-6 border-t-2 border-[var(--noir)] bg-black/[0.03]">
          <div className="text-[0.72rem] font-bold text-[var(--noir)] uppercase tracking-wider mb-3">
            Précision — ce que ça garantit
          </div>
          <ul className="text-sm text-gray-600 leading-loose list-none">
            <li>→ Usinage CNC : cotes exactes à chaque pièce</li>
            <li>→ Vitrage assemblé sur le même site que la menuiserie</li>
            <li>→ Chaque produit tracé par puce Window ID dès l&apos;atelier</li>
            <li>→ Contrôle qualité avant expédition</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
