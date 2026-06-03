import Navigation from '@/components/navigation'
import Rules from '@/components/rules'

export const metadata = {
  title: 'Server Rules | Sirius RP',
  description: 'Read the complete server rules for Sirius RP before joining our premium FiveM roleplay community',
}

export default function RulesPage() {
  return (
    <main className="bg-neutral-950">
      <Navigation />
      <Rules />
    </main>
  )
}
