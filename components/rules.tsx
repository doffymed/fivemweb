import { Shield, Zap, Heart, Users, AlertCircle, Lock, Siren, Scale } from 'lucide-react'

export default function Rules() {
  const rules = [
    {
      icon: Shield,
      title: '1. RDM & VDM',
      description:
        'Random Deathmatch and Vehicle Deathmatch are strictly prohibited. You must have a valid RP reason to harm another player.'
    },
    {
      icon: Users,
      title: '2. Respect & Toxicity',
      description:
        'We maintain a zero-tolerance policy for harassment, hate speech, and discriminatory behavior. Treat all players and staff with respect at all times.'
    },
    {
      icon: AlertCircle,
      title: '3. Metagaming',
      description:
        'Using out-of-character (OOC) information for in-character (IC) gain is strictly forbidden (e.g., stream sniping).'
    },
    {
      icon: Zap,
      title: '4. Powergaming',
      description:
        'Forcing roleplay on others without giving them a fair chance to react, or roleplaying unrealistic abilities is not permitted.'
    },
    {
      icon: Lock,
      title: '5. Stay in Character',
      description:
        'You must remain in character at all times. If there is an issue, handle it through the Discord ticket system.'
    },
    {
      icon: Heart,
      title: '6. Value of Life (NVL)',
      description:
        'You must realistically value your character\'s life. If someone has a gun to your head, you must comply. Your character\'s survival matters.'
    },
    {
      icon: AlertCircle,
      title: '7. Exploit/Bug Abuse',
      description:
        'Using game bugs, duplicate glitches, or exploits to gain an unfair advantage will result in a permanent ban.'
    },
    {
      icon: Siren,
      title: '8. Combat Logging',
      description:
        'Disconnecting from the server to avoid a roleplay scenario, police chase, or robbery is strictly prohibited.'
    },
    {
      icon: Scale,
      title: '9. New Life Rule (NLR)',
      description:
        'If you respawn at the hospital, your character forgets the events leading to death. Don\'t return to the scene for 15 minutes.'
    },
    {
      icon: AlertCircle,
      title: '10. Fail RP',
      description:
        'Unrealistic driving (sports cars off-road) or performing impossible stunts falls under Fail RP and is not permitted.'
    },
    {
      icon: Lock,
      title: '11. Safe Zones',
      description:
        'Hospitals and Police Stations are Safe Zones. Criminal activity or trolling in these areas is strictly prohibited.'
    },
    {
      icon: AlertCircle,
      title: '12. Robbery Rules',
      description:
        'Robberies must be conducted with proper RP. You cannot force a player to empty their entire bank account or sell assets.'
    },
  ]

  return (
    <section className="min-h-screen pt-28 pb-20 px-6 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-white">Server </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Rules
            </span>
          </h1>
          <p className="text-neutral-400 text-lg">
            Please read all rules carefully before joining the server.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((rule, index) => {
            const Icon = rule.icon
            return (
              <div
                key={index}
                className="bg-neutral-900/50 border border-neutral-800 rounded-lg p-6 hover:border-neutral-700 transition"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-blue-600/30 rounded-lg flex items-center justify-center mb-4 border border-blue-500/50">
                  <Icon className="w-6 h-6 text-cyan-400" />
                </div>

                {/* Title */}
                <h3 className="text-white font-bold mb-2">
                  {rule.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {rule.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-16 p-6 bg-blue-900/20 border border-blue-800/50 rounded-lg">
          <p className="text-neutral-300 text-center">
            Failure to follow these rules may result in warnings, temporary bans, or permanent removal from the server. Our staff team has the final say on all rule enforcement decisions.
          </p>
        </div>
      </div>
    </section>
  )
}
