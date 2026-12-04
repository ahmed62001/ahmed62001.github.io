import { useEffect, useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export function useGitHubSync() {
  const [projects, setProjects] = useState(PROJECTS);
  const [githubStats, setGithubStats] = useState({
    publicRepos: 12,
    avatarUrl: PROFILE.avatarUrl,
    synced: false,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function syncFromGitHub() {
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=30`,
            { headers, signal: controller.signal }
          ),
        ]);

        if (userRes.ok) {
          const userData = await userRes.json();
          setGithubStats((prev) => ({
            ...prev,
            publicRepos:
              typeof userData.public_repos === 'number'
                ? userData.public_repos
                : prev.publicRepos,
            avatarUrl: userData.avatar_url || prev.avatarUrl,
            synced: true,
          }));
        }

        if (reposRes.ok) {
          const repos = await reposRes.json();
          if (Array.isArray(repos)) {
            const byName = new Map(
              repos.map((repo) => [repo.name?.toLowerCase(), repo])
            );

            setProjects((prevProjects) =>
              prevProjects.map((project) => {
                if (!project.repoName) return project;
                const liveRepo = byName.get(project.repoName.toLowerCase());
                if (!liveRepo) return project;

                return {
                  ...project,
                  stars: liveRepo.stargazers_count ?? 0,
                  updatedAt: liveRepo.updated_at || null,
                  liveUrl: project.liveUrl || liveRepo.homepage || null,
                };
              })
            );
          }
        }
      } catch {
        // Graceful fallback: static portfolioData.js remains intact if offline or rate-limited.
      }
    }

    syncFromGitHub();

    return () => controller.abort();
  }, []);

  return { projects, githubStats };
}
