'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Github, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Code,
  Database,
  Server,
  Terminal,
  Package
} from 'lucide-react'
import { InteractiveSkills } from '@/app/components/interactive-skills'
import { Testimonials } from '@/app/components/testimonials'
import { CareerTimeline } from '@/app/components/career-timeline'
import { Hero3D } from '@/app/components/hero-3d'
import { StatsSection } from '@/app/components/stats-section'
import { ScrollToTop } from '@/app/components/scroll-to-top'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] }
  }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Hero Section with 3D Elements */}
      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-black/[0.02] bg-[size:50px_50px]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        
        {/* 3D Canvas Background - Temporarily Disabled */}
        {/* <div className="absolute inset-0 opacity-30">
          <Hero3D />
        </div> */}
        
        <motion.div 
          className="max-w-4xl mx-auto text-center z-10 relative"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Terminal className="w-4 h-4" />
              Available for remote work
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 gradient-text"
            variants={fadeInUp}
          >
            Fakhriddin
            <br />
            Backend Developer
          </motion.h1>
          
          <motion.p 
            className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Learning backend development with{' '}
            <span className="text-primary font-semibold">Go</span> and{' '}
            <span className="text-primary font-semibold">Python</span>
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
            variants={fadeInUp}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              Dushanbe, Tajikistan
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Server className="w-4 h-4" />
              ALIF Academy Certified
            </div>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap gap-4 justify-center"
            variants={fadeInUp}
          >
            <a 
              href="https://github.com/fakha2009" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
              GitHub
              <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            
            <a 
              href="/github"
              className="btn-secondary group"
            >
              <Package className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Projects
            </a>
            
            <a 
              href="/blog"
              className="btn-secondary group"
            >
              <Terminal className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Blog
            </a>
            
            <a 
              href="/contact"
              className="btn-secondary group"
            >
              <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Contact
            </a>
            
            <a 
              href="tel:+992881845151" 
              className="btn-ghost group"
            >
              <Phone className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Phone
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              About <span className="gradient-text">Me</span>
            </h2>
            
            <div className="card card-hover p-8 md:p-12">
              <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
                Aspiring backend developer learning Go and Python at ALIF Academy. 
                Building my first REST APIs and exploring PostgreSQL, Redis, and Docker. 
                Passionate about clean code and eager to grow my skills in backend development.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Interactive Skills Section */}
      <InteractiveSkills />

      {/* Projects Preview */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="card card-hover p-8 border-l-4 border-primary">
                  <div className="flex items-center gap-2 mb-4">
                    <Code className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-primary">ALIF Academy Project</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">Finance Tracker API</h3>
                  <p className="text-muted-foreground mb-6">
                    Financial tracking system with REST API for managing personal expenses and income. 
                    Implemented JWT authentication, CRUD operations, and Redis caching.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Go', 'PostgreSQL', 'Redis', 'Docker'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a 
                    href="https://github.com/fakha2009/finance-tracker" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="card card-hover p-8 border-l-4 border-primary">
                  <div className="flex items-center gap-2 mb-4">
                    <Database className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-primary">System Integration</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">JYSK System</h3>
                  <p className="text-muted-foreground mb-6">
                    Enterprise system integration project for retail operations with focus on 
                    data processing and API connectivity between multiple services.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Python', 'PostgreSQL', 'API Design', 'Testing'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a 
                    href="https://github.com/fakha2009" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Career Timeline Section */}
      <CareerTimeline />

      {/* Contact CTA */}
      <section className="py-24 px-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build Something <span className="gradient-text">Amazing</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              I'm always excited to work on challenging backend projects and contribute to innovative solutions.
              Let's discuss how I can help bring your ideas to life.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a 
                href="/contact"
                className="btn-primary"
              >
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </a>
              <a 
                href="https://github.com/fakha2009" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
    </main>
  )
}
