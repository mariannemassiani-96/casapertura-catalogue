'use client'
import { useEffect, useState } from 'react'

const NAV_SECTIONS = [
  {
    label: null,
    links: [{ id: 'cover', label: 'Accueil', sub: false }]
  },
  {
    label: 'Nos gammes',
    links: [
      { id: 'gammes', label: "Vue d'ensemble", sub: false },
      { id: 'g-essentielle', label: '↳ Essentielle', sub: true },
      { id: 'g-harmoniosa', label: '↳ Harmoniosa', sub: true },
      { id: 'g-premium', label: '↳ VISTA', sub: true },
      { id: 'g-lumi', label: '↳ LUMI', sub: true },
      { id: 'g-prima', label: '↳ PRIMA', sub: true },
    ]
  },
  {
    label: 'Produits complémentaires',
    links: [
      { id: 'produits-complementaires', label: 'Vue d\'ensemble', sub: false },
      { id: 'volet-roulant', label: '↳ Volet roulant', sub: true },
      { id: 'volet-battant', label: '↳ Volet battant', sub: true },
      { id: 'porte-garage', label: '↳ Porte de garage', sub: true },
      { id: 'moustiquaire', label: '↳ Moustiquaire', sub: true },
      { id: 'store-interieur', label: '↳ Store intérieur', sub: true },
      { id: 'garde-corps-barreau', label: '↳ Garde-corps barreaudé', sub: true },
      { id: 'garde-corps-vitre', label: '↳ Garde-corps vitré', sub: true },
    ]
  },
  {
    label: 'Notre méthode',
    links: [
      { id: 'besoins', label: 'Le Mur des Besoins', sub: false },
      { id: 'finitions-securite', label: 'Finitions & Sécurité', sub: false },
      { id: 'processus', label: 'Processus de pose', sub: false },
    ]
  },
  {
    label: 'Nos engagements',
    links: [
      { id: 'nos-usines', label: 'Nos usines', sub: false },
      { id: 'garanties', label: 'Garanties & SAV', sub: false },
    ]
  },
  {
    label: 'Notre réseau',
    links: [
      { id: 'reseau', label: 'Nos agences', sub: false },
      { id: 'contact', label: 'Contact', sub: false },
    ]
  },
]

export default function Sidebar() {
  const [active, setActive] = useState('cover')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('[data-section]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <>
      <button
        className="fixed top-4 left-4 z-50 lg:hidden bg-[var(--vert-fonce)] text-[var(--creme)] px-3 py-2 text-sm"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰ Menu'}
      </button>

      <aside className={`
        fixed top-0 left-0 h-screen w-64 bg-[var(--vert-fonce)] text-[var(--creme)]
        flex flex-col overflow-y-auto z-40 transition-transform duration-300
        lg:translate-x-0
        ${menuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 pb-4">
          <div className="font-['Cormorant_Garamond'] text-xl font-light tracking-widest text-[var(--creme)]">
            Cas&apos;Apertura
          </div>
          <div className="text-[0.65rem] tracking-[0.2em] uppercase opacity-50 mt-1">
            Catalogue 2026
          </div>
        </div>

        <nav className="flex-1 px-6 pb-4">
          {NAV_SECTIONS.map((section, i) => (
            <div key={i} className="mb-4">
              {section.label && (
                <div className="text-[0.6rem] tracking-[0.15em] uppercase opacity-40 mb-2 mt-4">
                  {section.label}
                </div>
              )}
              {section.links.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`
                    block w-full text-left py-1.5 text-sm transition-all
                    ${link.sub ? 'pl-4 text-xs opacity-70' : ''}
                    ${active === link.id
                      ? 'text-[var(--terre)] font-medium opacity-100'
                      : 'opacity-60 hover:opacity-100'}
                  `}
                >
                  {link.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10 text-xs opacity-60 leading-relaxed">
          <strong className="opacity-100">Cas&apos;Apertura</strong><br />
          Campo Vallone · 20620 BIGUGLIA<br />
          contact@casapertura.fr<br />
          04 95 58 80 35
        </div>
      </aside>

      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  )
}
