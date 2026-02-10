'use client'

import { motion } from 'framer-motion'
import { Github, Star, GitFork, Package, Users } from 'lucide-react'
import { GitHubUser, GitHubRepo, fetchGitHubRepos, fetchGitHubUser, formatGitHubDate, getLanguageColor } from '@/app/lib/github'
import { useEffect, useState } from 'react'

export function GitHubStats() {
  const [user, setUser] = useState<GitHubUser | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [userData, reposData] = await Promise.all([
          fetchGitHubUser(),
          fetchGitHubRepos()
        ])
        setUser(userData)
        setRepos(reposData)
      } catch (error) {
        console.error('Error loading GitHub data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Github className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Unable to load GitHub data</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Hero Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              className="inline-flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Github className="w-8 h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">
                GitHub <span className="gradient-text">Profile</span>
              </h1>
            </motion.div>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="card p-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <span className="font-semibold">{user.public_repos}</span>
                <span className="text-muted-foreground">Repositories</span>
              </div>
              
              <div className="card p-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-semibold">{user.followers}</span>
                <span className="text-muted-foreground">Followers</span>
              </div>
              
              <div className="card p-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-semibold">{user.following}</span>
                <span className="text-muted-foreground">Following</span>
              </div>
            </div>

            {user.bio && (
              <motion.p 
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {user.bio}
              </motion.p>
            )}
          </motion.div>

          {/* Repositories Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {repos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
              >
                <div className="card card-hover p-6 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2">{repo.name}</h3>
                      {repo.description && (
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                          {repo.description}
                        </p>
                      )}
                    </div>
                    {repo.language && (
                      <div className="flex items-center gap-2 ml-4">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getLanguageColor(repo.language) }}
                        />
                        <span className="text-xs font-mono">{repo.language}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>{repo.stargazers_count}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      <span>{repo.forks_count}</span>
                    </div>
                    <span className="text-xs">
                      Updated {formatGitHubDate(repo.updated_at)}
                    </span>
                  </div>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {repo.topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all text-sm font-medium"
                  >
                    View Repository
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {repos.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No public repositories found</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}
