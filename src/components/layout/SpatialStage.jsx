import './spatial.css';

function SpatialGeometry() {
  return (
    <svg className="spatial-geometry" viewBox="0 0 1600 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="spatial-wire" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6679bd" stopOpacity=".08" />
          <stop offset=".52" stopColor="#7a9cce" stopOpacity=".46" />
          <stop offset="1" stopColor="#9d77d8" stopOpacity=".08" />
        </linearGradient>
        <radialGradient id="spatial-orb">
          <stop stopColor="#8199dc" stopOpacity=".2" />
          <stop offset="1" stopColor="#8199dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="790" cy="500" rx="610" ry="410" fill="url(#spatial-orb)" />
      <g fill="none" stroke="url(#spatial-wire)" strokeWidth="1">
        <path d="M-80 260 360 60 790 220 1240 30 1690 230" />
        <path d="M-80 360 360 160 790 320 1240 130 1690 330" />
        <path d="M-80 460 360 260 790 420 1240 230 1690 430" />
        <path d="M-80 560 360 360 790 520 1240 330 1690 530" />
        <path d="M-80 660 360 460 790 620 1240 430 1690 630" />
        <path d="M-80 760 360 560 790 720 1240 530 1690 730" />
        <path d="M-80 860 360 660 790 820 1240 630 1690 830" />
        <path d="M140 -80 360 1060M360 -80 520 1060M580 -80 680 1060M800 -80 840 1060M1020 -80 1000 1060M1240 -80 1160 1060M1460 -80 1320 1060" />
        <path d="m100 140 300-100 220 80 300-110 250 90 300-100" opacity=".6" />
        <path d="m70 930 320-130 270 100 330-140 300 110 260-100" opacity=".6" />
      </g>
      <g fill="#9db7ee">
        {[[360,160],[790,320],[1240,130],[520,560],[1000,720],[1320,530],[680,1060],[1160,1060]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 2 ? 2.5 : 3.5} opacity=".65" />
        ))}
      </g>
    </svg>
  );
}

export function SpatialStage({ children }) {
  return (
    <div className="spatial-environment">
      <SpatialGeometry />
      <div className="spatial-stage">
        <div className="spatial-stage__rim" aria-hidden="true" />
        <div className="spatial-stage__plane">{children}</div>
      </div>
      <div className="spatial-environment__floor" aria-hidden="true" />
    </div>
  );
}
