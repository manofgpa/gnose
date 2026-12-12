import { AudioAndVideoVault } from './components/AudioAndVideoVault'
import { LoreTimelineAndAwards } from './components/LoreTimelineAndAwards'
import { MembersDossier } from './components/MembersDossier'
import { NavbarHero } from './components/NavbarHero'
import { WhoSaidItQuiz } from './components/WhoSaidItQuiz'

export function App() {
  return (
    <div className="min-h-screen bg-[#0B141A] text-[#F7F3E9]">
      <NavbarHero />
      <main>
        <MembersDossier />
        <AudioAndVideoVault />
        <LoreTimelineAndAwards />
        <WhoSaidItQuiz />
      </main>
    </div>
  )
}

export default App
