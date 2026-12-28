import FixViewer from '@/components/FixViewer';
import { totalMerged, totalRepos } from '@/data/contributions';
import { email } from '@/data/social';

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1>Pradeep Ramola is an agentic AI engineer who fixes the tools he builds on.</h1>
        <div className="hero-side">
          <p>
            Full-stack engineer with four years at NEC Software Solutions and a master’s in computer science at the
            University at Buffalo. {totalMerged} of my pull requests are merged across {totalRepos} open source
            projects, including Azure, VS Code, PyTorch and Adobe repositories.
          </p>
          <div className="actions">
            <a className="button" href="/pradeep-ramola-resume.pdf" download="Pradeep-Ramola-Resume.pdf">
              Download resume
            </a>
            <a className="button quiet" href={`mailto:${email}`}>
              Email me
            </a>
          </div>
        </div>
      </div>
      <FixViewer />
    </section>
  );
}
