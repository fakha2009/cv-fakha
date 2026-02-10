'use client'

import { motion } from 'framer-motion'
import { Code, Database, Users, Star, TrendingUp, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

interface Stat {
  label: string
  value: string
  icon: React.ComponentType<any>
  color: string
  suffix?: string
}

const stats: Stat[] = [
  { label: 'Projects Completed', value: '5', icon: Code, color: 'text-blue-600', suffix: '+' },
  { label: 'Lines of Code', value: '50', icon: Database, color: 'text-green-600', suffix: 'K+' },
  { label: 'Happy Clients', value: '3', icon: Users, color: 'text-purple-600', suffix: '+' },
  { label: 'GitHub Stars', value: '15', icon: Star, color: 'text-yellow-600', suffix: '+' },
  { label: 'Years Experience', value: '1', icon: TrendingUp, color: 'text-orange-600', suffix: '+' },
  { label: 'Coffee Cups', value: '500', icon: Zap, color: 'text-red-600', suffix: '+' }
]

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-24 px-4 bg-gradient-to-r from-primary/5 to-accent/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            By the <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey as a backend developer so far
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="card p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1 + 0.5,
                      type: "spring",
                      bounce: 0.5
                    }}
                    className="text-2xl md:text-3xl font-bold mb-2"
                  >
                    {isVisible ? (
                      <span className="gradient-text">
                        {stat.value}{stat.suffix}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </motion.div>
                  
                  <p className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="card p-6 text-center">
            <h3 className="font-bold text-lg mb-2">Clean Code</h3>
            <p className="text-muted-foreground">Best Practices</p>
          </div>
          <div className="card p-6 text-center">
            <h3 className="font-bold text-lg mb-2">Fast Learner</h3>
            <p className="text-muted-foreground">Always Improving</p>
          </div>
          <div className="card p-6 text-center">
            <h3 className="font-bold text-lg mb-2">Team Player</h3>
            <p className="text-muted-foreground">Collaborative</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
