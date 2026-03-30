export default function FinitionsSecurite() {
  return (
    <div id="finitions-securite" data-section className="p-10 lg:p-16 bg-white">
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[var(--terre)] mb-3">
        Détails qui font la différence
      </p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--vert-fonce)] mb-4">
        Finitions &amp; Sécurité
      </h2>
      <p className="text-sm text-[var(--gris)] leading-relaxed max-w-2xl mb-6">
        La poignée que vous touchez chaque jour. La serrure qui vous rassure chaque soir. Ces détails font partie du projet au même titre que le profil ou le vitrage.
      </p>
      <div className="h-px bg-[var(--vert)]/20 mb-8" />

      {/* Poignées */}
      <div className="mb-10">
        <div className="text-[0.7rem] tracking-[0.14em] uppercase text-[var(--gris)] mb-5">
          Poignées selon votre gamme
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="border border-black/10 p-6">
            <div className="text-[0.65rem] tracking-wider uppercase text-[var(--vert)] mb-1">Gamme Essentielle</div>
            <div className="text-lg font-semibold text-[var(--noir)] mb-3">Fonctionnelle</div>
            <p className="text-sm text-gray-500 leading-relaxed">Béquille sobre, coordonnée à la menuiserie. Discrète, solide, sans superflu. Fait exactement ce qu&apos;on lui demande.</p>
            <div className="text-xs text-[var(--gris)] mt-3">Blanc · Noir</div>
          </div>
          <div className="border border-black/10 p-6 bg-[var(--creme)]">
            <div className="text-[0.65rem] tracking-wider uppercase text-[var(--vert)] mb-1">Gamme Harmoniosa</div>
            <div className="text-lg font-semibold text-[var(--noir)] mb-3">Design ou Signature</div>
            <p className="text-sm text-gray-500 leading-relaxed">Deux niveaux au choix : une béquille fine et contemporaine, ou une poignée décorative à part entière en chrome, laiton ou bronze.</p>
            <div className="text-xs text-[var(--gris)] mt-3">Blanc · Noir · Laqué · Chrome · Laiton · Bronze</div>
          </div>
          <div className="border border-[var(--noir)] p-6 bg-[var(--noir)] text-white">
            <div className="text-[0.65rem] tracking-wider uppercase text-white/50 mb-1">Gamme VISTA</div>
            <div className="text-lg font-semibold text-white mb-3">Intégrée au système</div>
            <p className="text-sm text-white/75 leading-relaxed">La poignée s&apos;efface dans le profil. Encastrée, invisible, elle fait partie de l&apos;architecture de la menuiserie.</p>
            <div className="text-xs text-white/40 mt-3">Caractéristique produit Vista — non optionnelle</div>
          </div>
        </div>
      </div>

      {/* Sécurité */}
      <div className="mb-10">
        <div className="text-[0.7rem] tracking-[0.14em] uppercase text-[var(--gris)] mb-5">
          Options sécurité
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-5 border-l-4 border-[var(--vert)] bg-[var(--vert)]/[0.04]">
            <div className="text-base font-semibold text-[var(--noir)] mb-2">Sécurité Standard</div>
            <p className="text-sm text-gray-500 leading-relaxed">Fermeture à un point. Adaptée à l&apos;usage courant, incluse de série sur la gamme Essentielle.</p>
          </div>
          <div className="p-5 border-l-4 border-[var(--terre)] bg-[var(--terre)]/[0.04]">
            <div className="text-base font-semibold text-[var(--noir)] mb-2">Kit Sécurité Renforcée</div>
            <p className="text-sm text-gray-500 leading-relaxed">3 à 6 points de fermeture, galets champignon, anti-dégondage. Recommandé en rez-de-chaussée et résidences secondaires.</p>
          </div>
          <div className="p-5 border-l-4 border-[var(--noir)] bg-black/[0.03]">
            <div className="text-base font-semibold text-[var(--noir)] mb-2">Accès Connecté</div>
            <p className="text-sm text-gray-500 leading-relaxed">Cylindre Bluetooth ou badge RFID sur portes et coulissants. Ouverture par smartphone, gestion des accès à distance, historique. Clé mécanique de secours toujours disponible.</p>
          </div>
        </div>
        <p className="text-sm text-[var(--gris)] mt-4 italic">
          La sécurité est toujours mécanique en premier — le connecté ajoute du confort et du contrôle.
        </p>
      </div>

      {/* Guide vitrage */}
      <div className="mb-10">
        <div className="text-[0.7rem] tracking-[0.14em] uppercase text-[var(--gris)] mb-4">
          Quel vitrage choisir ?
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
          {[
            {
              title: 'Standard',
              desc: 'Double vitrage argon, basse émissivité. La base pour toutes les menuiseries Apertura. Répond à la réglementation thermique.',
              when: 'Pour la grande majorité des projets',
              accent: false,
            },
            {
              title: 'Feuilleté sécurité',
              desc: 'Deux verres + film intermédiaire. En cas de bris, les éclats restent solidaires du film. Obligatoire en garde-corps.',
              when: 'Rez-de-chaussée · Résidence secondaire · Garde-corps',
              accent: false,
            },
            {
              title: 'Acoustique',
              desc: 'Verres asymétriques pour casser la résonance sonore. Réduction du bruit extérieur mesurable. Idéal si votre projet est exposé au bruit de la route ou du voisinage.',
              when: 'Proximité route · Centre urbain · Zone bruyante',
              accent: true,
            },
            {
              title: 'Contrôle solaire',
              desc: "Limite les apports de chaleur en été sans réduire la lumière visible. Particulièrement utile en Corse sur les façades exposées sud et ouest.",
              when: 'Façades sud · Ouest · Grandes baies exposées',
              accent: true,
            },
          ].map((v, i) => (
            <div key={i} className={`p-4 border-l-2 ${v.accent ? 'border-[var(--terre)] bg-[var(--terre)]/[0.04]' : 'border-[var(--vert)] bg-[var(--vert)]/[0.04]'}`}>
              <div className="text-sm font-bold text-[var(--noir)] mb-1">{v.title}</div>
              <div className="text-[0.78rem] text-gray-500 leading-relaxed mb-2">{v.desc}</div>
              <div className="text-[0.72rem] text-[var(--gris)] italic">{v.when}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Aération */}
      <div className="mb-8">
        <div className="text-[0.7rem] tracking-[0.14em] uppercase text-[var(--gris)] mb-4">
          Aération — une question réglementaire
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-4 border border-black/10">
            <div className="text-sm font-bold mb-1">Sans aération</div>
            <div className="text-[0.79rem] text-gray-500 leading-relaxed">Uniquement si réglementation l&apos;autorise. Cas spécifiques à valider avec votre conseil Apertura.</div>
          </div>
          <div className="p-4 border border-[var(--vert)]/30 bg-[var(--vert)]/[0.03]">
            <div className="text-sm font-bold mb-1">Aération standard</div>
            <div className="text-[0.79rem] text-gray-500 leading-relaxed">Entrée d&apos;air à débit fixe, intégrée dans la menuiserie. Renouvellement d&apos;air constant.</div>
          </div>
          <div className="p-4 border border-[var(--vert)]/30 bg-[var(--vert)]/[0.06]">
            <div className="text-sm font-bold mb-1">Aération hygroréglable</div>
            <div className="text-[0.79rem] text-gray-500 leading-relaxed">Débit variable selon le taux d&apos;humidité de la pièce. Plus performante, recommandée en neuf RE2020.</div>
          </div>
        </div>
      </div>

      {/* Contraintes réglementaires */}
      <div className="bg-[var(--terre)]/[0.06] border-l-4 border-[var(--terre)] p-5">
        <div className="text-[0.78rem] font-bold text-[var(--terre)] uppercase tracking-wider mb-3">
          Contraintes réglementaires à signaler lors du RDV
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-sm text-gray-500">
          <div><strong className="text-[var(--noir)]">Allège &lt; 90 cm</strong><br />Un dispositif de sécurité enfant est obligatoire. La hauteur exacte détermine la position de la poignée.</div>
          <div><strong className="text-[var(--noir)]">Garde-corps requis</strong><br />Si votre ouverture donne sur une hauteur (balcon, étage). Norme NF P01-012 applicable.</div>
          <div><strong className="text-[var(--noir)]">Logement collectif / ERP</strong><br />Réglementations spécifiques accessibilité et sécurité. À signaler pour adapter la conception.</div>
          <div><strong className="text-[var(--noir)]">Bord de mer</strong><br />Traitement de surface anti-corrosion adapté aux zones salines. Mention obligatoire pour garantie.</div>
        </div>
      </div>
    </div>
  )
}
