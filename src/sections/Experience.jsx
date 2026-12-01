import { education, experience } from '../content';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((job, index) => (
          <li key={job.role}>
            {/* Only the current role starts open, to keep the page short. */}
            <details open={index === 0}>
              <summary>
                <h3>{job.role}</h3>
                <span>{job.organization} · {job.period}</span>
              </summary>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </details>
          </li>
        ))}
      </ol>
      <div className="education">
        <h3>{education.degree}</h3>
        <p>{education.institution} · {education.period}</p>
        <p className="muted">{education.earlier}</p>
      </div>
    </Section>
  );
}
