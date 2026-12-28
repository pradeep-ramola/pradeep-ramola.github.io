import { bert, copilot, earlierProjects, flagship, moreProjects } from '@/data/projects';

function CodeLink({ href, title }: { href: string; title: string }) {
  return (
    <a className="code-link" href={href} target="_blank" rel="noopener noreferrer">
      View code<span className="sr-only"> for {title}</span>
    </a>
  );
}

function Tech({ items }: { items: string[] }) {
  return <p className="tech">{items.join(', ')}</p>;
}

export default function Projects() {
  return (
    <section id="projects" className="section wrap">
      <h2>Projects</h2>

      <article className="flagship">
        <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="shot">
          <img
            src="/control-tower.webp"
            width={1440}
            height={1110}
            alt="Control Tower dashboard listing agent runs with their status and risk score, and the itemized risk gate for one run"
          />
        </a>
        <div>
          <h3>{flagship.title}</h3>
          <p>{flagship.summary}</p>
          <ul>
            {flagship.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Tech items={flagship.technologies} />
          <CodeLink href={flagship.github} title={flagship.title} />
        </div>
      </article>

      <div className="pair">
        <article>
          <h3>{copilot.title}</h3>
          <p>{copilot.summary}</p>
          <figure>
            <figcaption>How each customer is scored, out of 100</figcaption>
            <dl className="weights">
              {copilot.weights.map((weight) => (
                <div key={weight.label}>
                  <dt>{weight.label}</dt>
                  <dd>
                    <i style={{ width: `${(weight.value / 35) * 100}%` }} />
                    {weight.value}
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
          <Tech items={copilot.technologies} />
          <CodeLink href={copilot.github} title={copilot.title} />
        </article>

        <article>
          <h3>{bert.title}</h3>
          <p>{bert.summary}</p>
          <figure>
            <figcaption>Parameters trained</figcaption>
            <dl className="params">
              <div>
                <dt>Full fine-tuning</dt>
                <dd>109M</dd>
                <i style={{ width: '100%' }} />
              </div>
              <div>
                <dt>LoRA</dt>
                <dd>297K</dd>
                <i style={{ width: '0.27%' }} />
              </div>
            </dl>
          </figure>
          <Tech items={bert.technologies} />
          <CodeLink href={bert.github} title={bert.title} />
        </article>
      </div>

      <div className="rows">
        {moreProjects.map((project) => (
          <article key={project.id}>
            <div>
              <h3>{project.title}</h3>
              {project.context && <p className="context">{project.context}</p>}
            </div>
            <div>
              <p>{project.summary}</p>
              <Tech items={project.technologies} />
            </div>
            {project.github && <CodeLink href={project.github} title={project.title} />}
          </article>
        ))}
      </div>

      <p className="earlier">
        Earlier work:{' '}
        {earlierProjects.map((project, index) => (
          <span key={project.title}>
            {index > 0 && ', '}
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              {project.title}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
