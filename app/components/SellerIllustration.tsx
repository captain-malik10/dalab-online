// Original artwork for the seller login page: a local shop front with a delivery box.
export default function SellerIllustration({ className = '' }: { className?: string }) {
  const stripes = [0, 1, 2, 3, 4, 5];
  return (
    <svg
      viewBox="0 0 400 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="A local shop on Dalab Online"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="400" height="800" fill="#0B1F3A" />
      <circle cx="330" cy="130" r="190" fill="#4189DD" opacity="0.28" />
      <circle cx="40" cy="720" r="170" fill="#4189DD" opacity="0.18" />
      <circle cx="292" cy="172" r="44" fill="#FFB020" />

      {/* skyline */}
      <g fill="#4189DD" opacity="0.35">
        <rect x="18" y="300" width="58" height="260" rx="6" />
        <rect x="88" y="250" width="50" height="310" rx="6" />
        <rect x="300" y="280" width="70" height="280" rx="6" />
      </g>

      {/* shop */}
      <rect x="70" y="350" width="260" height="230" rx="10" fill="#fff" />
      <rect x="96" y="290" width="208" height="52" rx="12" fill="#4189DD" />
      <path
        d="M182 311v-4a9 9 0 0 1 18 0v4"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M174 311h34l-3 20h-28z" fill="#fff" />
      <circle cx="232" cy="316" r="6" fill="#FFB020" />
      <circle cx="152" cy="316" r="6" fill="#FFB020" />

      {/* awning */}
      {stripes.map((i) => (
        <path
          key={i}
          d={`M${55 + i * 48.3} 350h48.3v42a24.15 22 0 0 1-48.3 0z`}
          fill={i % 2 ? '#fff' : '#FFB020'}
          stroke="#0B1F3A"
          strokeWidth="2"
        />
      ))}

      {/* window with products */}
      <rect x="92" y="438" width="120" height="92" rx="8" fill="#DCEBFB" />
      <rect x="92" y="500" width="120" height="8" fill="#4189DD" />
      <rect x="108" y="462" width="22" height="38" rx="4" fill="#0B1F3A" />
      <rect x="111" y="467" width="16" height="25" rx="1" fill="#4189DD" />
      <path d="M142 476h26l4 24h-34z" fill="#FFB020" />
      <path d="M149 476a6 6 0 0 1 12 0" fill="none" stroke="#0B1F3A" strokeWidth="3" />
      <circle cx="190" cy="487" r="13" fill="#4189DD" />

      {/* door */}
      <rect x="234" y="438" width="72" height="142" rx="8" fill="#4189DD" />
      <rect x="244" y="450" width="52" height="66" rx="5" fill="#DCEBFB" />
      <circle cx="294" cy="532" r="5" fill="#FFB020" />

      {/* ground and delivery boxes */}
      <rect x="0" y="580" width="400" height="10" fill="#4189DD" />
      <g stroke="#0B1F3A" strokeWidth="2">
        <rect x="52" y="530" width="62" height="50" rx="4" fill="#FFB020" />
        <rect x="76" y="530" width="14" height="22" fill="#fff" />
        <rect x="62" y="492" width="42" height="38" rx="4" fill="#FFB020" />
        <rect x="77" y="492" width="12" height="16" fill="#fff" />
      </g>

      {/* map pin and route */}
      <path
        d="M90 690C150 640 210 740 300 676"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeDasharray="2 14"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="90" cy="690" r="9" fill="#4189DD" stroke="#fff" strokeWidth="3" />
      <path d="M300 676c-20-26-26-36-26-48a26 26 0 0 1 52 0c0 12-6 22-26 48z" fill="#FFB020" />
      <circle cx="300" cy="628" r="10" fill="#0B1F3A" />
    </svg>
  );
}
