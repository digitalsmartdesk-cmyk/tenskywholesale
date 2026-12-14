import React from 'react';

export default function TabsNav({ tabs }) {
  return (
    <nav aria-label="Product categories" className="tsk-tabsnav">
      <div role="tablist" className="tsk-tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={t.active}
            onClick={t.select}
            className={'tsk-tab' + (t.active ? ' is-active' : '')}
          >
            {t.label} <span className="tsk-tab-count">{t.count}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
