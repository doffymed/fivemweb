'use client'

import { useEffect, useState } from 'react'

export default function Stats() {
  const [stats, setStats] = useState([
    { number: '156+', label: 'ACTIVE PLAYERS' },
    { number: '99.8%', label: 'SERVER UPTIME' },
    { number: '2847+', label: 'DISCORD MEMBERS' },
  ])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats')
        const data = await response.json()
        setStats([
          { number: `${data.activePlayers}+`, label: 'ACTIVE PLAYERS' },
          { number: `${data.serverUptime}%`, label: 'SERVER UPTIME' },
          { number: `${data.discordMembers}+`, label: 'DISCORD MEMBERS' },
        ])
      } catch (error) {
        console.error('[v0] Failed to fetch stats:', error)
      }
    }
    fetchStats()
  }, [])

  return (
    <section className="py-20 px-6 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-neutral-500 uppercase tracking-widest text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
