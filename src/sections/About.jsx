import { focusAreas, organization, profile, skills } from '../content';
import Section from './Section';
import Tags from '../ui/Tags';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="prose">
        {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>

      <p className="callout">{organization.summary}</p>

      <ul className="focus-grid">
        {focusAreas.map((area) => (
          <li key={area.title}>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </li>
        ))}
      </ul>

      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd><Tags items={items} /></dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
