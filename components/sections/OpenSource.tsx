import {
  allMergedUrl,
  contributionGroups,
  countPrs,
  prUrl,
  totalMerged,
  totalRepos,
} from '@/data/contributions';

export default function OpenSource() {
  return (
    <section id="open-source" className="band">
      <div className="wrap">
        <div className="section-head">
          <h2>
            {totalMerged} merged pull requests in {totalRepos} projects
          </h2>
          <p>
            Mostly small, exact fixes to parsing, serialization and async code. Each square is one merged pull request.
            Open a project to see what changed.
          </p>
        </div>

        {contributionGroups.map((group) => (
          <div key={group.name} className="ledger">
            <h3>
              {group.name} <span className="count">{countPrs(group.repos)} merged</span>
            </h3>
            <div>
              {group.repos.map(({ repo, stars, prs }) => (
                <details key={repo} className="repo">
                  <summary>
                    <span className="repo-name">{repo}</span>
                    <span className="repo-stars">{stars && `${stars} stars`}</span>
                    <span className="squares" aria-hidden="true">
                      {prs.map((pr) => (
                        <i key={pr.number} />
                      ))}
                    </span>
                    <span className="repo-count">
                      {prs.length}
                      <span className="sr-only"> merged</span>
                    </span>
                  </summary>
                  <ul>
                    {prs.map((pr) => (
                      <li key={pr.number}>
                        <a href={prUrl(repo, pr.number)} target="_blank" rel="noopener noreferrer">
                          {pr.title}
                        </a>{' '}
                        <span>#{pr.number}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        ))}

        <p className="band-foot">
          Counts as of 28 December 2026.{' '}
          <a href={allMergedUrl} target="_blank" rel="noopener noreferrer">
            See the current list on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
