import { skills } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section wrap">
      <h2>Tools I work with</h2>
      <dl className="skills">
        {skills.map((group) => (
          <div key={group.category}>
            <dt>{group.category}</dt>
            <dd>{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
