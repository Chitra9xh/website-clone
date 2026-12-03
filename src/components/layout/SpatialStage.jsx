import '../../styles/spatial.css';

function SpatialGeometry() {
  return (
    <svg className="spatial-geometry" viewBox="0 0 1600 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="spatial-wire" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6679bd" stopOpacity=".04" />
          <stop offset=".5" stopColor="#8ca7df" stopOpacity=".5" />
          <stop offset="1" stopColor="#a58bd7" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="spatial-wire-dim" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#91a8e0" stopOpacity=".32" />
          <stop offset="1" stopColor="#91a8e0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="spatial-orb">
          <stop stopColor="#8199dc" stopOpacity=".24" />
          <stop offset="1" stopColor="#8199dc" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Distant atmospheric field */}
      <ellipse cx="790" cy="500" rx="690" ry="470" fill="url(#spatial-orb)" />
      <g fill="none" stroke="url(#spatial-wire-dim)" strokeWidth="1">
        <path d="M-90 190 330 20 770 170 1220 0 1690 190" />
        <path d="M-100 890 340 700 790 850 1240 660 1700 850" />
        <path d="M190 -100 390 1100M1410 -100 1210 1100" opacity=".55" />
      </g>

      {/* Receding technical grid and perspective ribs */}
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

      {/* Connected geometry nodes */}
      <g fill="none" stroke="#8ea8e5" strokeWidth="1" opacity=".42">
        <path d="M360 160 520 360 790 320 1000 520 1240 130 1320 530" />
        <path d="M520 360 520 560 790 720 1000 520 1000 720 1320 530" />
        <path d="M360 160 520 560 680 820 1000 720 1160 900" />
        <path d="M790 320 840 520 1000 720 1240 830" />
      </g>
      <g fill="#a9c0f2">
        {[[360,160],[790,320],[1240,130],[520,560],[1000,720],[1320,530],[680,820],[1160,900]].map(([cx,cy],i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="13" fill="url(#spatial-orb)" opacity=".9" />
            <circle cx={cx} cy={cy} r={i % 2 ? 2 : 3} opacity=".8" />
          </g>
        ))}
      </g>
      <g fill="none" stroke="#a9c0f2" strokeWidth="1" opacity=".22">
        <path d="M290 70h140v90H290zM1170 80h150v100h-150zM1310 720h110v80h-110z" />
        <path d="M300 85h48m-48 12h82m-82 12h60M1182 96h90m-90 12h54m-54 12h74M1322 736h68m-68 12h42" />
      </g>
    </svg>
  );
}

export function SpatialStage({ children }) {
  return (
    <div className="spatial-environment">
      <div className="spatial-environment__backplane" aria-hidden="true">
        <span className="spatial-environment__frame spatial-environment__frame--left" />
        <span className="spatial-environment__frame spatial-environment__frame--right" />
      </div>
      <SpatialGeometry />
      <div className="spatial-stage">
        <div className="spatial-stage__rim" aria-hidden="true" />
        <div className="spatial-stage__plane">{children}</div>
      </div>
      <div className="spatial-environment__floor" aria-hidden="true" />
      <div className="spatial-environment__foreground" aria-hidden="true" />
    </div>
  );
}
