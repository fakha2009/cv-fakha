export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string | null
  updated_at: string
  created_at: string
  topics: string[]
  homepage: string | null
  license: { key: string; name: string } | null
  size: number
  default_branch: string
  fork: boolean
}

export interface GitHubUser {
  login: string
  id: number
  name: string | null
  bio: string | null
  location: string | null
  email: string | null
  blog: string | null
  twitter_username: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

const GITHUB_API_BASE = 'https://api.github.com'
const USERNAME = 'fakha2009'

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${USERNAME}/repos?sort=updated&per_page=10&type=owner`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
          'User-Agent': 'Portfolio-App',
        },
        next: { revalidate: 3600 } // Cache for 1 hour
      }
    )

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const repos = await response.json()
    return repos.filter((repo: GitHubRepo) => !repo.fork && repo.description)
  } catch (error) {
    console.error('Error fetching GitHub repos:', error)
    return []
  }
}

export async function fetchGitHubUser(): Promise<GitHubUser | null> {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${USERNAME}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'Portfolio-App',
      },
      next: { revalidate: 3600 }
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching GitHub user:', error)
    return null
  }
}

export function formatGitHubDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export function getLanguageColor(language: string | null): string {
  const colors: Record<string, string> = {
    Go: '#00ADD8',
    Python: '#3572A5',
    JavaScript: '#F1E05A',
    TypeScript: '#3178C6',
    HTML: '#E34C26',
    CSS: '#1572B6',
    Shell: '#89E051',
    Dockerfile: '#384D54',
  }
  return language ? colors[language] || '#858585' : '#858585'
}
