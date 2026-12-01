import Link from './Link'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">A SMALL CORNER OF THE INTERNET</p>
        <h1 id="hero-title">
          写点技术，
          <br />
          也记些<span>日常。</span>
        </h1>
        <p className="hero-description">
          把折腾过的技术、偶然的发现，
          <br className="desktop-break" />
          和生活里值得记下的小事，慢慢写在这里。
        </p>
        <Link href="/blog" className="primary-link">
          翻开笔记
        </Link>
        <span className="hero-footnote">不赶时间，想到什么就写一点。</span>
      </div>
      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 440 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="quiet-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" stroke="#CCD7CC" strokeWidth=".6" />
            </pattern>
            <filter id="paper-shadow" x="-30%" y="-30%" width="160%" height="180%">
              <feDropShadow
                dx="0"
                dy="12"
                stdDeviation="15"
                floodColor="#263E30"
                floodOpacity=".10"
              />
            </filter>
          </defs>
          <rect x="22" y="18" width="396" height="310" rx="4" fill="#EDF1EA" />
          <rect
            x="22"
            y="18"
            width="396"
            height="310"
            rx="4"
            fill="url(#quiet-grid)"
            opacity=".65"
          />
          <circle cx="342" cy="90" r="37" fill="#DDE6D5" />
          <g transform="translate(113 58) rotate(-9 100 120)" filter="url(#paper-shadow)">
            <rect x="0" y="0" width="203" height="251" rx="4" fill="#FFFFFF" />
            <rect x="0" y="0" width="9" height="251" rx="3" fill="#B7C5AF" />
            <path d="M27 0V251" stroke="#E6EAE3" />
            <path
              d="M48 52H170M48 78H170M48 104H170M48 130H170M48 156H170M48 182H170M48 208H170"
              stroke="#E2E8DF"
            />
            <text
              x="47"
              y="40"
              fill="#52694F"
              fontFamily="Georgia,serif"
              fontSize="14"
              fontStyle="italic"
            >
              a few quiet notes
            </text>
            <path
              d="M48 73H119M48 99H156M48 125H134"
              stroke="#8FA28A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M52 162L45 169L52 176M67 162L74 169L67 176M62 159L57 180"
              stroke="#52694F"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M146 0V36L154 30L162 36V0" fill="#597451" />
          </g>
          <g transform="translate(324 190) rotate(14)">
            <path
              d="M8 115C1 78 9 39 26 0"
              stroke="#708266"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M11 78C-16 78-23 56-20 46C-3 46 9 58 11 78Z" fill="#A7B69A" />
            <path d="M13 64C39 65 51 44 48 34C31 34 17 47 13 64Z" fill="#879C7C" />
            <path d="M20 35C-2 33-9 16-6 7C9 8 19 20 20 35Z" fill="#A7B69A" />
            <path d="M23 25C41 22 49 7 46-3C32-1 25 11 23 25Z" fill="#879C7C" />
          </g>
          <path d="M68 278L112 286" stroke="#7C8C72" strokeWidth="7" strokeLinecap="round" />
          <path d="M64 277L68 278" stroke="#D0B28E" strokeWidth="7" strokeLinecap="round" />
          <text
            x="43"
            y="348"
            fill="#74816F"
            fontFamily="Georgia,serif"
            fontSize="13"
            fontStyle="italic"
          >
            A place for thoughts to land.
          </text>
        </svg>
      </div>
    </section>
  )
}
