import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, moreProjects, socials } from '../content';
import Section from './Section';
import Tags from '../ui/Tags';

const external = { target: '_blank', rel: 'noreferrer' };
const github = socials.find((social) => social.id === 'github').url;

export default function Work() {
  return (
    <Section id="work" title="Selected work" intro="Public projects across mobile apps and developer tooling.">
      <ul className="project-grid">
        {featuredProjects.map((project) => (
          <li key={project.name} className="card">
            <p className="kicker">{project.kind}</p>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <Tags items={project.tech} />
            <p className="card-links">
              <a href={project.repo} {...external}>
                Code<span className="sr-only"> for {project.name}</span> <ArrowUpRight size={14} />
              </a>
              {project.live && (
                <a href={project.live} {...external}>
                  Website<span className="sr-only"> for {project.name}</span> <ArrowUpRight size={14} />
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>

      <details className="disclosure">
        <summary>{moreProjects.length} more public projects</summary>
        <ul className="project-list">
          {moreProjects.map((project) => (
            <li key={project.name}>
              <a href={project.repo} {...external}>{project.name}</a>
              <span>{project.note}</span>
            </li>
          ))}
        </ul>
      </details>
      <p><a href={`${github}?tab=repositories`} {...external}>All repositories on GitHub <ArrowUpRight size={14} /></a></p>
    </Section>
  );
}
