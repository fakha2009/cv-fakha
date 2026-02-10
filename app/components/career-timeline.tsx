'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Award, Briefcase, GraduationCap, Code } from 'lucide-react'
import { useState } from 'react'

interface TimelineEvent {
  id: string
  date: string
  title: string
  organization: string
  location: string
  type: 'education' | 'work' | 'achievement' | 'project'
  description: string
  skills: string[]
  highlights: string[]
  icon: React.ComponentType<any>
  color: string
}

const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    date: '2024 - Present',
    title: 'Backend Developer',
    organization: 'ALIF Academy',
    location: 'Dushanbe, Tajikistan',
    type: 'work',
    description: 'Advanced backend development training focusing on Go, Python, and enterprise-level system design.',
    skills: ['Go', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: [
      'Completed advanced REST API design course',
      'Built microservices architecture project',
      'Achieved 95% score in system design assessment'
    ],
    icon: Briefcase,
    color: 'text-blue-600'
  },
  {
    id: '2',
    date: '2023',
    title: 'Finance Tracker API',
    organization: 'Personal Project',
    location: 'Remote',
    type: 'project',
    description: 'Financial tracking system with JWT authentication, CRUD operations, and Redis caching.',
    skills: ['Go', 'PostgreSQL', 'Redis', 'Docker', 'JWT'],
    highlights: [
      'Implemented secure authentication system',
      'Optimized database queries for performance',
      'Deployed with Docker containerization'
    ],
    icon: Code,
    color: 'text-green-600'
  },
  {
    id: '3',
    date: '2023',
    title: 'JYSK System Integration',
    organization: 'System Integration Project',
    location: 'Dushanbe, Tajikistan',
    type: 'project',
    description: 'Enterprise system integration for retail operations with focus on data processing and API connectivity.',
    skills: ['Python', 'PostgreSQL', 'API Design', 'Testing'],
    highlights: [
      'Integrated multiple retail systems',
      'Processed 10K+ transactions daily',
      'Reduced system latency by 40%'
    ],
    icon: Code,
    color: 'text-green-600'
  },
  {
    id: '4',
    date: '2025 - 2026',
    title: 'Backend Development Certificate',
    organization: 'ALIF Academy',
    location: 'Dushanbe, Tajikistan',
    type: 'education',
    description: 'Comprehensive backend development program covering modern technologies and best practices.',
    skills: ['Go', 'Python', 'REST API', 'Database Design', 'DevOps'],
    highlights: [
      'Graduated with distinction',
      'Completed 10+ practical projects',
      'Mentored junior developers'
    ],
    icon: GraduationCap,
    color: 'text-purple-600'
  },
  {
    id: '5',
    date: '2022',
    title: 'Hackathon Winner',
    organization: 'ALIF Hackathon 2022',
    location: 'Dushanbe, Tajikistan',
    type: 'achievement',
    description: 'First place in annual hackathon for building innovative financial technology solution.',
    skills: ['Go', 'System Design', 'Team Collaboration', 'Problem Solving'],
    highlights: [
      'Won 1st place out of 50+ teams',
      'Built MVP in 48 hours',
      'Received investment interest'
    ],
    icon: Award,
    color: 'text-yellow-600'
  },
  {
    id: '6',
    date: '2021 - 2022',
    title: 'Self-Taught Developer',
    organization: 'Independent Learning',
    location: 'Remote',
    type: 'education',
    description: 'Intensive self-study program focusing on backend technologies and computer science fundamentals.',
    skills: ['Go', 'Python', 'Data Structures', 'Algorithms', 'Web Development'],
    highlights: [
      'Completed 1000+ hours of coding',
      'Built 15+ personal projects',
      'Contributed to open source projects'
    ],
    icon: GraduationCap,
    color: 'text-purple-600'
  }
]

const typeConfig = {
  education: { icon: GraduationCap, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
  work: { icon: Briefcase, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
  project: { icon: Code, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
  achievement: { icon: Award, color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/20' }
}

export function CareerTimeline() {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Career <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey through education, projects, and professional development
          </p>
        </motion.div>

        {/* Type Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(typeConfig).map(([type, config]) => (
            <button
              key={type}
              className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                selectedEvent === type
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <config.icon className={`w-4 h-4 ${config.color}`} />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border" />

          {/* Timeline Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const config = typeConfig[event.type]
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    isLeft ? 'justify-start' : 'justify-end'
                  }`}
                >
                  {/* Event Card */}
                  <div className={`w-full md:w-5/12 ${isLeft ? 'pr-8 text-right' : 'pl-8'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                      className="card card-hover p-6 cursor-pointer"
                    >
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg ${config.bgColor}`}>
                          <event.icon className={`w-5 h-5 ${config.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold">{event.title}</h3>
                          <p className="text-sm text-muted-foreground">{event.organization}</p>
                        </div>
                      </div>

                      {/* Date and Location */}
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4">{event.description}</p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {event.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Expanded Content */}
                      {selectedEvent === event.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pt-4 border-t border-border"
                        >
                          <h4 className="font-semibold mb-2">Key Achievements:</h4>
                          <ul className="space-y-1">
                            {event.highlights.map((highlight, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-background border-4 border-primary rounded-full z-10" />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Years Experience', value: '3+', icon: Calendar },
            { label: 'Projects Completed', value: '20+', icon: Code },
            { label: 'Technologies', value: '15+', icon: Award },
            { label: 'Achievements', value: '5+', icon: Briefcase },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
