'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface BlogPost {
  id: string
  title: string
  description: string
  date: string
  readTime: string
  category: string
  tags: string[]
  slug: string
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building REST APIs with Go: Best Practices',
    description: 'Learn how to build scalable and maintainable REST APIs using Go with practical examples and industry best practices.',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'Go',
    tags: ['Go', 'REST API', 'Backend', 'Best Practices'],
    slug: 'building-rest-apis-with-go'
  },
  {
    id: '2',
    title: 'PostgreSQL Optimization Techniques',
    description: 'Advanced PostgreSQL optimization techniques for high-performance backend applications including indexing strategies and query optimization.',
    date: '2024-01-10',
    readTime: '12 min read',
    category: 'Database',
    tags: ['PostgreSQL', 'Database', 'Optimization', 'Performance'],
    slug: 'postgresql-optimization-techniques'
  },
  {
    id: '3',
    title: 'Redis Caching Patterns for Backend Developers',
    description: 'Essential Redis caching patterns every backend developer should know, including cache-aside, write-through, and write-back strategies.',
    date: '2024-01-05',
    readTime: '6 min read',
    category: 'Redis',
    tags: ['Redis', 'Caching', 'Backend', 'Performance'],
    slug: 'redis-caching-patterns'
  }
]

const categories = ['All', 'Go', 'Python', 'Database', 'Redis', 'Architecture']

export default function BlogClient() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="container mx-auto px-4 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Technical <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Insights, tutorials, and best practices for backend development with Go, Python, and modern technologies.
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className={`
                  px-3 py-1 rounded-full text-sm font-medium cursor-pointer transition-colors
                  ${category === 'All' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }
                `}
              >
                {category}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="card card-hover group cursor-pointer h-full">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.description}
                  </p>
                  
                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                        +{post.tags.length - 3}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-primary hover:gap-2 transition-all group"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <div className="card max-w-2xl mx-auto p-8">
            <h2 className="text-2xl font-bold mb-4">
              Stay <span className="gradient-text">Updated</span>
            </h2>
            <p className="text-muted-foreground mb-6">
              Get the latest backend development tips and tutorials delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="btn-primary">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
