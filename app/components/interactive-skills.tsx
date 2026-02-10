'use client'

import { motion } from 'framer-motion'
import { Code, Database, Server, Terminal, Star, TrendingUp } from 'lucide-react'
import { useState } from 'react'

interface Skill {
  name: string
  level: number
  category: string
  description: string
  projects: number
  years: number
}

const skills: Skill[] = [
  // Backend & APIs
  { name: 'Go', level: 85, category: 'Backend & APIs', description: 'REST APIs, microservices, concurrent programming', projects: 12, years: 2 },
  { name: 'Python', level: 80, category: 'Backend & APIs', description: 'Django, FastAPI, data processing', projects: 8, years: 3 },
  { name: 'REST API', level: 90, category: 'Backend & APIs', description: 'Design, documentation, testing', projects: 20, years: 3 },
  { name: 'HTTP/JSON', level: 85, category: 'Backend & APIs', description: 'Protocol optimization, data structures', projects: 15, years: 3 },
  
  // Data & Storage
  { name: 'PostgreSQL', level: 75, category: 'Data & Storage', description: 'Complex queries, optimization, migrations', projects: 10, years: 2 },
  { name: 'Redis', level: 70, category: 'Data & Storage', description: 'Caching, pub/sub, data structures', projects: 6, years: 1 },
  { name: 'SQL', level: 80, category: 'Data & Storage', description: 'Advanced queries, performance tuning', projects: 12, years: 3 },
  { name: 'GORM', level: 75, category: 'Data & Storage', description: 'ORM patterns, relationships', projects: 8, years: 2 },
  
  // Tools & DevOps
  { name: 'Docker', level: 70, category: 'Tools & DevOps', description: 'Containerization, Docker Compose', projects: 6, years: 1 },
  { name: 'Git', level: 85, category: 'Tools & DevOps', description: 'Version control, workflows', projects: 25, years: 3 },
  { name: 'Testing', level: 75, category: 'Tools & DevOps', description: 'Unit tests, integration tests', projects: 15, years: 2 },
  { name: 'CI/CD', level: 65, category: 'Tools & DevOps', description: 'GitHub Actions, deployment', projects: 4, years: 1 },
  
  // Core Skills
  { name: 'Problem Solving', level: 90, category: 'Core Skills', description: 'Algorithm design, optimization', projects: 30, years: 3 },
  { name: 'Clean Code', level: 85, category: 'Core Skills', description: 'Best practices, maintainability', projects: 25, years: 3 },
  { name: 'Team Work', level: 80, category: 'Core Skills', description: 'Collaboration, communication', projects: 20, years: 3 },
  { name: 'Documentation', level: 75, category: 'Core Skills', description: 'API docs, technical writing', projects: 15, years: 2 },
]

const categories = [
  { name: 'Backend & APIs', icon: Code, color: 'text-blue-600' },
  { name: 'Data & Storage', icon: Database, color: 'text-green-600' },
  { name: 'Tools & DevOps', icon: Server, color: 'text-purple-600' },
  { name: 'Core Skills', icon: Terminal, color: 'text-orange-600' },
]

export function InteractiveSkills() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const filteredSkills = selectedCategory
    ? skills.filter(skill => skill.category === selectedCategory)
    : skills

  const getSkillColor = (level: number) => {
    if (level >= 80) return 'bg-green-500'
    if (level >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <section className="py-24 px-4 bg-accent/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Interactive skill visualization with experience levels and project counts
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              !selectedCategory
                ? 'bg-primary text-primary-foreground shadow-lg'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            All Skills
          </button>
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                selectedCategory === category.name
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <category.icon className={`w-4 h-4 ${category.color}`} />
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              onHoverStart={() => setHoveredSkill(skill.name)}
              onHoverEnd={() => setHoveredSkill(null)}
              className="card card-hover p-6 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">{skill.name}</h3>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">{skill.level}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                  <span>Proficiency</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <motion.div
                    className={`h-full ${getSkillColor(skill.level)} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
              </div>

              {/* Skill Details */}
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">{skill.description}</p>
                
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Code className="w-3 h-3" />
                    <span>{skill.projects} projects</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>{skill.years} years</span>
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              {hoveredSkill === skill.name && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 pt-4 border-t border-border"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Category: {skill.category}</span>
                    <span>Click to view projects</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => {
            const categorySkills = skills.filter(s => s.category === category.name)
            const avgLevel = Math.round(
              categorySkills.reduce((sum, skill) => sum + skill.level, 0) / categorySkills.length
            )
            
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <category.icon className={`w-8 h-8 ${category.color} mx-auto mb-4`} />
                <h4 className="font-bold mb-2">{category.name}</h4>
                <div className="text-2xl font-bold mb-1">{categorySkills.length}</div>
                <div className="text-sm text-muted-foreground">skills</div>
                <div className="mt-2 text-lg font-medium">{avgLevel}%</div>
                <div className="text-xs text-muted-foreground">avg. proficiency</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
