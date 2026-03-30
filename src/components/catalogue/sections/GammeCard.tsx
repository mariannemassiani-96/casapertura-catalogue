import Image from 'next/image'

interface GammeCardProps {
  id: string
  num: string
  name: string
  sub: string
  badge: string
  philo: string
  points: string[]
  idealPour: string
  idealLabel?: string
  svgDecor: React.ReactNode
  imageSrc?: string
  imageAlt?: string
  reverse?: boolean
  extraContent?: React.ReactNode
}

export default function GammeCard({
  id, num, name, sub, badge, philo, points, idealPour, idealLabel = 'Idéale pour',
  svgDecor, imageSrc, imageAlt, reverse = false, extraContent
}: GammeCardProps) {
  return (
    <div id={id} data-section>
      <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} min-h-[400px]`}>
        {/* Zone image */}
        <div className="relative w-full lg:w-2/5 min-h-[240px] bg-[var(--vert-fonce)] flex items-center justify-center overflow-hidden">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={imageAlt || name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-24 h-24 opacity-30">{svgDecor}</div>
          )}
          <div className="absolute top-4 left-4 text-[0.6rem] tracking-widest uppercase text-white/80 border border-white/30 px-2 py-1">
            {badge}
          </div>
          <div className="absolute bottom-4 right-4 font-['Cormorant_Garamond'] text-5xl text-white/20 font-light">
            {num}
          </div>
        </div>

        {/* Zone texte */}
        <div className="flex-1 p-8 lg:p-12 bg-white flex flex-col justify-center">
          <div className="font-['Cormorant_Garamond'] text-3xl font-light text-[var(--vert-fonce)] mb-1">
            {name}
          </div>
          <div className="text-xs tracking-widest uppercase text-[var(--terre)] mb-6">
            {sub}
          </div>
          <p className="text-sm leading-relaxed text-gray-600 mb-6 italic font-['Cormorant_Garamond'] text-base">
            {philo}
          </p>
          <ul className="space-y-2 mb-6">
            {points.map((p, i) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-[var(--terre)] mt-0.5">—</span>
                <span dangerouslySetInnerHTML={{ __html: p }} />
              </li>
            ))}
          </ul>
          <div className="text-xs border-t border-gray-100 pt-4 text-gray-500">
            <strong className="text-[var(--vert-fonce)]">{idealLabel}</strong>{' '}
            {idealPour}
          </div>
        </div>
      </div>
      {extraContent}
    </div>
  )
}
