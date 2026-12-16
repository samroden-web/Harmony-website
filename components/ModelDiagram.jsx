// How our model of care fits together: Nusrat and Lyndsay's ring diagram
// (16 Dec 2026, Sam: theirs is better here). Colours matched to our palette;
// the Curiosity segment darkened so its white labels pass contrast.
export default function ModelDiagram() {
  return (
    <figure className="model-fig">
      <svg className="model-diagram" viewBox="0 0 480 480" role="img" aria-labelledby="model-dg-title model-dg-desc">
          <title id="model-dg-title">How our model of care fits together</title>
          <desc id="model-dg-desc">Three rings around each child. The outer ring is trauma-informed understanding, the middle ring is therapeutic everyday care, and at the centre the four parts of PACE: playfulness, acceptance, curiosity and empathy.</desc>
          <defs>
            <path id="dg-o1" d="M 48 240 A 192 192 0 0 1 432 240"></path><path id="dg-o2" d="M 34 240 A 206 206 0 0 0 446 240"></path>
            <path id="dg-m1" d="M 106 240 A 134 134 0 0 1 374 240"></path><path id="dg-m2" d="M 92 240 A 148 148 0 0 0 388 240"></path>
          </defs>
          <circle cx="240" cy="240" r="232" fill="#FFFFFF"></circle>
          <circle cx="240" cy="240" r="170" fill="#E4DFEC"></circle>
          <text fontSize="13" fontWeight="800" letterSpacing="2.2" fill="#5a4a79"><textPath href="#dg-o1" startOffset="50%" textAnchor="middle">TRAUMA-INFORMED</textPath></text>
          <text fontSize="13" fontWeight="700" fill="#6B6280"><textPath href="#dg-o2" startOffset="50%" textAnchor="middle">we understand what has happened</textPath></text>
          <text fontSize="13" fontWeight="800" letterSpacing="2.2" fill="#5a4a79"><textPath href="#dg-m1" startOffset="50%" textAnchor="middle">THERAPEUTIC</textPath></text>
          <text fontSize="12.5" fontWeight="700" fill="#5A4E78"><textPath href="#dg-m2" startOffset="50%" textAnchor="middle">everyday life helps</textPath></text>
          <path d="M 240 240 L 122.0 240.0 A 118 118 0 0 1 240.0 122.0 Z" fill="#ecbe0e" stroke="#FFFFFF" strokeWidth="4"></path><path d="M 240 240 L 240.0 122.0 A 118 118 0 0 1 358.0 240.0 Z" fill="#5a4a79" stroke="#FFFFFF" strokeWidth="4"></path><path d="M 240 240 L 358.0 240.0 A 118 118 0 0 1 240.0 358.0 Z" fill="#6e5c96" stroke="#FFFFFF" strokeWidth="4"></path><path d="M 240 240 L 240.0 358.0 A 118 118 0 0 1 122.0 240.0 Z" fill="#3E3260" stroke="#FFFFFF" strokeWidth="4"></path><text x="180" y="194" textAnchor="middle" fontSize="34" fontWeight="800" fill="#2e2440">P</text><text x="180" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2e2440">Playfulness</text><text x="300" y="194" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFFFFF">A</text><text x="300" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Acceptance</text><text x="300" y="278" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Curiosity</text><text x="300" y="316" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFFFFF">C</text><text x="180" y="278" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Empathy</text><text x="180" y="316" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFFFFF">E</text>
          <circle cx="240" cy="240" r="34" fill="#FFFFFF" stroke="#ecbe0e" strokeWidth="4"></circle>
          <text x="240" y="237" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2e2440">Each</text>
          <text x="240" y="251" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2e2440">child</text>
        </svg>
      <figcaption>
        Understanding on the outside, a therapeutic home around the child, and PACE at the heart of every relationship.
      </figcaption>
    </figure>
  );
}
