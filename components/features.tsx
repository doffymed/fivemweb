import { Users, Zap, Code } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Users,
      title: 'Player-Driven Story',
      description:
        'Every decision you make impacts the frontier. Build your reputation as an officer, a lawyer, or a simple merchant.',
    },
    {
      icon: Zap,
      title: 'Dynamic Economy',
      description:
        'A fully balanced, realistic economic system where player-owned businesses, crafting, and trading matter.',
    },
    {
      icon: Code,
      title: 'Custom Framework',
      description:
        'Running on highly optimized, custom-developed FiveM scripts to ensure a smooth and lag-free experience.',
    },
  ]

  return (
    <section className="py-20 px-6 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-white">Why Join </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Sirius RP?
            </span>
          </h2>
          <p className="text-neutral-500 text-lg">
            A premium framework designed for serious roleplayers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-neutral-900/30 border border-neutral-800 rounded-lg p-8 hover:border-neutral-700 transition"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-blue-600/30 rounded-lg flex items-center justify-center mb-6 border border-blue-500/50">
                  <Icon className="w-8 h-8 text-cyan-400" />
                </div>

                {/* Title */}
                <h3 className="text-white text-xl font-bold mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
