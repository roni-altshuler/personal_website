import Image from 'next/image';

const methods = [
  ['cell-culture', 'Cell Culture', 'Stromal cells and T-cells'],
  ['microscope', 'Imaging', 'Immunofluorescence and confocal microscopy'],
  ['data-analysis', 'Data Analysis', 'Single-cell RNA sequencing and quality control'],
];

export default function ResearchMethods() {
  return (
    <aside className="research-methods" aria-label="Experimental and computational methods">
      <p className="eyebrow">Research Methods</p>
      <ul>
        {methods.map(([image, title, description]) => (
          <li key={image}>
            <Image className="method-symbol" src={`/illustrations/${image}.webp`} alt="" width={256} height={256} unoptimized />
            <div><h4>{title}</h4><p>{description}</p></div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
