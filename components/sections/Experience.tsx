import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { publications } from '@/data/publications';

export default function Experience() {
  return (
    <section id="experience" className="section wrap">
      <h2>Experience</h2>
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.id}>
            <p className="dates">
              {job.startDate} to {job.endDate === 'Present' ? 'present' : job.endDate}
            </p>
            <div>
              <h3>{job.position}</h3>
              <p className="org">{job.company}</p>
              {job.description.length > 0 && (
                <ul>
                  {job.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {job.technologies.length > 0 && <p className="tech">{job.technologies.join(', ')}</p>}
            </div>
          </article>
        ))}
      </div>

      <h2 className="sub">Education and research</h2>
      <div className="timeline">
        {education.map((item) => (
          <article key={item.id}>
            <p className="dates">
              {item.startDate} to {item.endDate}
            </p>
            <div>
              <h3>
                {item.degree} {item.field}
              </h3>
              <p className="org">{item.school}</p>
              <p className="tech">GPA {item.gpa}</p>
            </div>
          </article>
        ))}
        {publications.map((item) => (
          <article key={item.id}>
            <p className="dates">{item.date}</p>
            <div>
              <h3>{item.title}</h3>
              <p className="org">Published in {item.venue}, volume 10, issue 10</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
