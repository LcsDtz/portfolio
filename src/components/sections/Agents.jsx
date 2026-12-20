import { useRef, useState } from 'react';
import { agentArt } from '../../assets/illustrations/AgentArt.jsx';
import { agents, categories } from '../../data/agents.js';
import AgentPlate from '../agents/AgentPlate.jsx';
import Section from '../layout/Section.jsx';

export default function Agents() {
  const [current, setCurrent] = useState(agents[0].id);
  const listRef = useRef(null);
  const agent = agents.find((a) => a.id === current);

  const onKeyDown = (e) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const i = agents.findIndex((a) => a.id === current);
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? agents.length - 1 : (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + agents.length) % agents.length;
    setCurrent(agents[next].id);
    listRef.current?.querySelector(`#tab-${agents[next].id}`)?.focus();
  };

  return (
    <Section id="agents" title="Six agents, chacun avec un métier" note="de vrais outils, pensés comme des logiciels" className="section--agents">
      <p className="agents__intro">
        Chaque agent a un périmètre étroit, des Skills dédiés et des règles précises. Choisissez-en un pour voir ce qu’il
        fait, puis lancez sa démonstration.
      </p>
      <div className="agents">
        <div className="agents__index" role="tablist" aria-label="Les six agents IA" aria-orientation="vertical" ref={listRef} onKeyDown={onKeyDown}>
          {categories.map((c) => (
            <div className="agents__group" key={c.id} role="presentation">
              <p className="agents__cat hand" aria-hidden="true">
                {c.label} <span>{c.note}</span>
              </p>
              {agents
                .filter((a) => a.category === c.id)
                .map((a) => {
                  const Art = agentArt[a.id];
                  const on = a.id === current;
                  return (
                    <button
                      key={a.id}
                      id={`tab-${a.id}`}
                      className={`tab${on ? ' is-on' : ''}`}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      aria-controls={`panel-${a.id}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setCurrent(a.id)}
                    >
                      <span className="tab__art" aria-hidden="true">
                        <Art />
                      </span>
                      <span className="tab__txt">
                        <strong>{a.name}</strong>
                        <span>{a.short}</span>
                      </span>
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
        <AgentPlate agent={agent} tabId={`tab-${agent.id}`} key={agent.id} />
      </div>
    </Section>
  );
}
