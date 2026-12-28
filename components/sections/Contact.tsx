import { email, github, leetCode, linkedIn } from '@/data/social';

const links = [
  { label: 'LinkedIn', href: linkedIn },
  { label: 'GitHub', href: github },
  { label: 'LeetCode', href: leetCode },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>I’m looking for software, AI and machine learning engineering roles.</h2>
        <a className="contact-email" href={`mailto:${email}`}>
          {email}
        </a>
        <p>
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
