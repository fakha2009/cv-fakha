'use client'

import { motion } from 'framer-motion'
import { WifiOff, RefreshCw, Home, Github, Mail } from 'lucide-react'
import Link from 'next/link'

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
          className="mb-8"
        >
          <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <WifiOff className="w-12 h-12 text-primary" />
          </div>
          
          <h1 className="text-2xl font-bold mb-4">
            You're <span className="gradient-text">Offline</span>
          </h1>
          
          <p className="text-muted-foreground mb-8">
            No internet connection detected. Some features may not be available until you're back online.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <div className="card p-6 mb-6">
            <h2 className="font-semibold mb-3">Available Offline:</h2>
            <ul className="text-sm text-muted-foreground space-y-2 text-left">
              <li>• Previously viewed pages</li>
              <li>• Cached portfolio content</li>
              <li>• Basic navigation</li>
              <li>• Theme preferences</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => window.location.reload()}
              className="btn-primary w-full group"
            >
              <RefreshCw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" />
              Try Again
            </button>
            
            <Link href="/" className="btn-secondary w-full group">
              <Home className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Go Home
            </Link>
          </div>

          <div className="pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground mb-4">
              Still having issues? Contact me directly:
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://github.com/fakha2009"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:fakhridinkon2009@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
