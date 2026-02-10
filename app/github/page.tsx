import { GitHubStats } from '@/app/components/github-stats'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GitHub Profile - Fakhriddin',
  description: 'View Fakhriddin\'s GitHub repositories, contributions, and open source projects',
  openGraph: {
    title: 'GitHub Profile - Fakhriddin',
    description: 'View Fakhriddin\'s GitHub repositories, contributions, and open source projects',
    type: 'website',
  },
}

export default function GitHubPage() {
  return <GitHubStats />
}
