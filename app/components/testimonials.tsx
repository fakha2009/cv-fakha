'use client'

import { motion } from 'framer-motion'
import { Star, Quote, GraduationCap, Briefcase, Award } from 'lucide-react'
import { useState } from 'react'

interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
  category: 'mentor' | 'colleague' | 'manager'
  date: string
  skills: string[]
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Senior Backend Engineer',
    company: 'TechCorp',
    avatar: '/avatars/alex.jpg',
    content: 'Fakhriddin demonstrates exceptional problem-solving skills and a deep understanding of backend architecture. His Go implementations are clean, efficient, and well-documented. A valuable team member who consistently delivers high-quality code.',
    rating: 5,
    category: 'colleague',
    date: '2024-01',
    skills: ['Go', 'REST API', 'PostgreSQL']
  },
  {
    id: '2',
    name: 'Dr. Sarah Chen',
    role: 'Technical Mentor',
    company: 'ALIF Academy',
    avatar: '/avatars/sarah.jpg',
    content: 'As Fakhriddin\'s mentor at ALIF Academy, I\'ve watched him grow into a skilled backend developer. His dedication to learning and ability to grasp complex concepts quickly is impressive. He has a bright future in software engineering.',
    rating: 5,
    category: 'mentor',
    date: '2023-12',
    skills: ['Python', 'Docker', 'System Design']
  },
  {
    id: '3',
    name: 'Michael Rodriguez',
    role: 'Engineering Manager',
    company: 'StartupHub',
    avatar: '/avatars/michael.jpg',
    content: 'Fakhriddin\'s work on our financial tracking API was outstanding. He delivered a robust, scalable solution that exceeded our expectations. His attention to detail and commitment to best practices makes him a reliable developer.',
    rating: 5,
    category: 'manager',
    date: '2023-11',
    skills: ['Go', 'Redis', 'API Design']
  },
  {
    id: '4',
    name: 'Emma Wilson',
    role: 'DevOps Engineer',
    company: 'CloudTech',
    avatar: '/avatars/emma.jpg',
    content: 'Working with Fakhriddin on containerization projects was a pleasure. He quickly adapted to Docker workflows and contributed valuable insights to our CI/CD pipeline. His collaborative approach and technical skills are commendable.',
    rating: 4,
    category: 'colleague',
    date: '2023-10',
    skills: ['Docker', 'CI/CD', 'Git']
  },
  {
    id: '5',
    name: 'Prof. James Kumar',
    role: 'Computer Science Professor',
    company: 'Technical University',
    avatar: '/avatars/james.jpg',
    content: 'Fakhriddin\'s final project on distributed systems was exemplary. His implementation of a microservices architecture demonstrated advanced understanding of backend concepts. He has the analytical skills needed for complex software development.',
    rating: 5,
    category: 'mentor',
    date: '2023-09',
    skills: ['System Design', 'Microservices', 'Go']
  },
  {
    id: '6',
    name: 'Lisa Thompson',
    role: 'Product Manager',
    company: 'FinTech Solutions',
    avatar: '/avatars/lisa.jpg',
    content: 'Fakhriddin has a unique ability to translate business requirements into technical solutions. His API designs are intuitive and well-documented, making integration seamless for frontend teams. A great asset to any development team.',
    rating: 5,
    category: 'colleague',
    date: '2023-08',
    skills: ['API Design', 'Documentation', 'Team Work']
  }
]

const categories = [
  { name: 'All', icon: Star, color: 'text-yellow-500' },
  { name: 'Mentors', icon: GraduationCap, color: 'text-blue-500' },
  { name: 'Colleagues', icon: Briefcase, color: 'text-green-500' },
  { name: 'Managers', icon: Award, color: 'text-purple-500' },
]

export function Testimonials() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [hoveredTestimonial, setHoveredTestimonial] = useState<string | null>(null)

  const filteredTestimonials = selectedCategory === 'All'
    ? testimonials
    : testimonials.filter(t => 
        selectedCategory === 'Mentors' ? t.category === 'mentor' :
        selectedCategory === 'Colleagues' ? t.category === 'colleague' :
        selectedCategory === 'Managers' ? t.category === 'manager' :
        true
      )

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ))
  }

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
            What <span className="gradient-text">Others Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Testimonials from mentors, colleagues, and managers who have worked with me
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

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              onHoverStart={() => setHoveredTestimonial(testimonial.id)}
              onHoverEnd={() => setHoveredTestimonial(null)}
              className="card card-hover p-6 cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
                <Quote className="w-5 h-5 text-primary/20" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {renderStars(testimonial.rating)}
                <span className="text-sm text-muted-foreground ml-2">
                  {testimonial.date}
                </span>
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-4 line-clamp-4">
                {testimonial.content}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-4">
                {testimonial.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover Effect */}
              {hoveredTestimonial === testimonial.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4 border-t border-border"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="capitalize">{testimonial.category}</span>
                    <span>Click to view full testimonial</span>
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
          {[
            { label: 'Total Reviews', value: testimonials.length, icon: Star },
            { label: 'Average Rating', value: '4.8/5', icon: Star },
            { label: 'Mentors', value: testimonials.filter(t => t.category === 'mentor').length, icon: GraduationCap },
            { label: 'Colleagues', value: testimonials.filter(t => t.category === 'colleague').length, icon: Briefcase },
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
