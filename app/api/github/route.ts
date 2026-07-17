import { NextResponse } from 'next/server'
import { profile } from '@/lib/portfolio-data'

export const revalidate = 3600

const PLACEHOLDER = 'your-github-username'

export async function GET() {
  const username = profile.githubUsername

  // No real username configured yet — tell the client to show placeholder UI.
  if (!username || username === PLACEHOLDER) {
    return NextResponse.json({ configured: false })
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio',
  }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate } }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate },
      }),
    ])

    if (!userRes.ok) {
      return NextResponse.json({ configured: false, error: 'GitHub user not found' })
    }

    const user = await userRes.json()
    const repos = reposRes.ok ? await reposRes.json() : []

    const totalStars = Array.isArray(repos)
      ? repos.reduce((sum: number, r: { stargazers_count?: number }) => sum + (r.stargazers_count ?? 0), 0)
      : 0

    const pinned = Array.isArray(repos)
      ? repos
          .filter((r: { fork?: boolean }) => !r.fork)
          .sort(
            (a: { stargazers_count?: number }, b: { stargazers_count?: number }) =>
              (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0),
          )
          .slice(0, 6)
          .map((r: Record<string, unknown>) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            forks: r.forks_count,
            url: r.html_url,
          }))
      : []

    return NextResponse.json({
      configured: true,
      user: {
        login: user.login,
        name: user.name,
        avatar: user.avatar_url,
        followers: user.followers,
        following: user.following,
        publicRepos: user.public_repos,
        url: user.html_url,
      },
      totalStars,
      pinned,
    })
  } catch {
    return NextResponse.json({ configured: false, error: 'Failed to reach GitHub' })
  }
}
