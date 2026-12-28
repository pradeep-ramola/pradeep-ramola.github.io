'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { featuredFixes, prUrl } from '@/data/contributions';

export default function FixViewer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const fix = featuredFixes[active];

  function onKeyDown(event: KeyboardEvent) {
    const last = featuredFixes.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="fix">
      <div className="fix-tabs" role="tablist" aria-label="Merged fixes" onKeyDown={onKeyDown}>
        {featuredFixes.map((item, index) => (
          <button
            key={item.repo}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`fix-tab-${index}`}
            aria-selected={index === active}
            aria-controls="fix-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="fix-panel" id="fix-panel" role="tabpanel" aria-labelledby={`fix-tab-${active}`}>
        <p className="fix-explanation">{fix.explanation}</p>
        <div className="fix-code">
          <p className="fix-file">{fix.file}</p>
          <pre tabIndex={0} aria-label={`Merged diff in ${fix.file}`}>
            <code>
              {fix.diff.map((line, index) => (
                <span
                  key={index}
                  className={line[0] === '+' ? 'line add' : line[0] === '-' ? 'line del' : 'line'}
                >
                  {line}
                </span>
              ))}
            </code>
          </pre>
        </div>
        <a className="fix-link" href={prUrl(fix.repo, fix.number)} target="_blank" rel="noopener noreferrer">
          Merged in {fix.repo} #{fix.number}
        </a>
      </div>
    </div>
  );
}
