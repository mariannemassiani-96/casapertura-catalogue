import Sidebar from '@/components/catalogue/Sidebar'
import Cover from '@/components/catalogue/sections/Cover'
import Gammes from '@/components/catalogue/sections/Gammes'
import MurDesBesoins from '@/components/catalogue/sections/MurDesBesoins'
import FinitionsSecurite from '@/components/catalogue/sections/FinitionsSecurite'
import Processus from '@/components/catalogue/sections/Processus'
import NosUsines from '@/components/catalogue/sections/NosUsines'
import Garanties from '@/components/catalogue/sections/Garanties'
import ProduitsComplementaires from '@/components/catalogue/sections/ProduitsComplementaires'
import Reseau from '@/components/catalogue/sections/Reseau'
import Contact from '@/components/catalogue/sections/Contact'

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="lg:ml-64 flex-1 overflow-x-hidden">
        <Cover />
        <Gammes />
        <ProduitsComplementaires />
        <MurDesBesoins />
        <FinitionsSecurite />
        <Processus />
        <NosUsines />
        <Garanties />
        <Reseau />
        <Contact />
      </main>
    </div>
  )
}
