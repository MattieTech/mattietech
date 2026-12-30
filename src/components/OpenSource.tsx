"use client";

import { useEffect, useState } from "react";
import { Github, ExternalLink, GitCommit, FolderGit2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { MotionCard } from "./MotionPrimitives";
import { githubSnapshot, profile } from "@/lib/data";

const WEEKS = 30;
const DAYS = 7;

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type RepoInfo = {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  pushed_at: string;
};

export default function OpenSource() {
  const username = githubSnapshot.username;
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number>(githubSnapshot.contributionsLastYear);
  const [repoCount, setRepoCount] = useState<number>(githubSnapshot.publicRepos);
  const [recentRepos, setRecentRepos] = useState<RepoInfo[]>([]);

  useEffect(() => {
    async function fetchGitHubActivity() {
      try {
        const [contribRes, userRes, reposRes] = await Promise.all([
          fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=10&sort=pushed`),
        ]);

        if (contribRes.ok) {
          const data = await contribRes.json();
          if (data?.contributions) {
            setContributions(data.contributions.slice(-(WEEKS * DAYS)));
          }
          if (data?.total) {
            const sum = Object.values(data.total as Record<string, number>).reduce(
              (a, b) => a + b,
              0
            );
            if (sum > 0) setTotal(sum);
          }
        }

        if (userRes.ok) {
          const u = await userRes.json();
          if (typeof u.public_repos === "number") setRepoCount(u.public_repos);
        }

        if (reposRes.ok) {
          const r = (await reposRes.json()) as RepoInfo[];
          if (Array.isArray(r)) setRecentRepos(r.slice(0, 4));
        }
      } catch {
        // Retain verified snapshot fallback silently
      }
    }

    fetchGitHubActivity();
  }, [username]);

  const shades = [
    "bg-olive border border-paper/10",
    "bg-lime-acid/25",
    "bg-lime-acid/50",
    "bg-lime-acid/75",
    "bg-lime-acid",
  ];

  return (
    <section
      id="opensource"
      className="py-24 md:py-32 scroll-mt-16 bg-olive text-bone bg-topo-dark overflow-x-clip"
    >
      <div className="container-content">
        <SectionHeading
          icon={Github}
          index="07"
          eyebrow="GITHUB ACTIVITY"
          title="OPEN COMMITS & REPOS."
          description="Live repository activity and contribution history from github.com/MattieTech."
          tone="olive"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6">
          {/* Left: Acid-Lime Contribution Heatmap */}
          <MotionCard
            spotlightColor="rgba(210, 255, 0, 0.14)"
            tilt={3.5}
            className="w-full min-w-0 rounded-[14px] bg-olive-raised border border-paper/12 p-5 sm:p-7 flex flex-col justify-between overflow-hidden"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-paper-muted">
                <span className="inline-flex items-center gap-2 text-bone">
                  <GitCommit size={14} className="text-lime-acid shrink-0" />
                  {total} contributions in the last year
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-lime-acid hover:underline"
                >
                  <span className="w-2 h-2 rounded-full bg-lime-acid animate-pulse shrink-0" />
                  @{username} · {repoCount} repos
                </a>
              </div>

              <div className="w-full overflow-x-auto pb-2">
                <div
                  className="grid gap-[3px] min-w-[280px]"
                  style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(7px, 1fr))` }}
                >
                {contributions.length > 0
                  ? contributions.map((day, i) => (
                      <span
                        key={day.date || i}
                        title={`${day.count} contributions on ${day.date}`}
                        className={`aspect-square rounded-[2px] ${shades[day.level]}`}
                      />
                    ))
                  : Array.from({ length: WEEKS * DAYS }).map((_, i) => (
                      <span
                        key={i}
                        className={`aspect-square rounded-[2px] ${shades[(i * 7) % 5 === 0 ? 2 : 0]}`}
                      />
                    ))}
              </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-paper/12 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {githubSnapshot.topLanguages.map((lang) => (
                  <span
                    key={lang.name}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-paper/15 text-paper-muted"
                  >
                    {lang.name}
                  </span>
                ))}
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime px-4 py-2"
              >
                <Github size={14} />
                View Full GitHub Profile
              </a>
            </div>
          </MotionCard>

          {/* Right: Recent / Featured Public Repositories */}
          <MotionCard
            delay={0.08}
            spotlightColor="rgba(210, 255, 0, 0.14)"
            tilt={3.5}
            className="w-full min-w-0 rounded-[14px] bg-olive-raised border border-paper/12 p-5 sm:p-7 overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.18em] text-lime-acid">
              <FolderGit2 size={14} className="shrink-0" />
              <span>・ RECENTLY ACTIVE REPOSITORIES</span>
            </div>

            <div className="space-y-3 min-w-0">
              {(recentRepos.length > 0
                ? recentRepos.map((r) => ({
                    name: r.name,
                    description: r.description || "Public repository on GitHub",
                    language: r.language || "Web",
                    url: r.html_url,
                  }))
                : githubSnapshot.featuredRepos
              ).map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full min-w-0 rounded-xl border border-paper/12 bg-olive/70 p-3.5 hover:border-lime-acid transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <span className="font-mono text-xs font-semibold text-bone group-hover:text-lime-acid transition-colors truncate">
                      {repo.name}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[10px] text-paper-muted">
                        {repo.language}
                      </span>
                      <ExternalLink size={12} className="text-paper-muted group-hover:text-lime-acid" />
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-paper-muted line-clamp-2 break-words">
                    {repo.description}
                  </p>
                </a>
              ))}
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
}
