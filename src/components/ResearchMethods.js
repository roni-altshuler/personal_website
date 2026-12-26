function MethodSymbol({ kind }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === 'culture' && <>
        <ellipse cx="20" cy="16" rx="16" ry="8" />
        <path d="M4 16v7c0 4.4 7.2 8 16 8s16-3.6 16-8v-7M7 20c5-6 21-6 26 0" />
        <path d="m14 19 1 .5m8 .5 1-.5m-5-7h1" strokeWidth="2.3" />
      </>}
      {kind === 'imaging' && <>
        <path d="M7 35h27M10 35v-4l4-4m3 8v-4l-4-4m-7-1h18M10 4l11 15 6-4L16 1zM14 4l-2-3m8 19 2 3 4-3-2-3" />
        <path d="M26 11a11 11 0 0 1-3 21h-6" />
        <circle cx="25" cy="11" r="3" fill="var(--accent-soft)" />
      </>}
      {kind === 'analysis' && <>
        <path d="M5 5v29h30M11 26l7-9 7 3 9-13" />
        <circle cx="11" cy="26" r="2.4" fill="var(--accent-soft)" />
        <circle cx="18" cy="17" r="2.4" fill="var(--accent-soft)" />
        <circle cx="25" cy="20" r="2.4" fill="var(--accent-soft)" />
        <circle cx="34" cy="7" r="2.4" fill="var(--accent-soft)" />
      </>}
    </svg>
  );
}

export default function ResearchMethods() {
  return (
    <aside className="research-methods" aria-label="Experimental and computational methods">
      <p className="eyebrow">Research Methods</p>
      <ul>
        {[
          ['culture', 'Cell Culture', 'Stromal cells and T-cells'],
          ['imaging', 'Imaging', 'Immunofluorescence and confocal microscopy'],
          ['analysis', 'Data Analysis', 'Single-cell RNA sequencing and quality control'],
        ].map(([kind, title, description]) => (
          <li key={kind}>
            <div className="method-symbol"><MethodSymbol kind={kind} /></div>
            <div><h4>{title}</h4><p>{description}</p></div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
