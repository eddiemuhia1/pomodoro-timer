function Bonsai({ stage, className="h-56 w-56" }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      {/* pot and trunk */}
      <path d="M55 155 H145 L132 185 H68 Z" className="fill-amber-700" />
      <path d="M100 155 C85 130 115 115 100 85" className="fill-none stroke-amber-700" strokeWidth="12" strokeLinecap="round" />

      {/* 5 min: branches */}
      {stage >= 1 && (
        <path d="M97 128 Q75 122 62 108 M104 108 Q125 102 138 92" className="fill-none stroke-amber-700" strokeWidth="7" strokeLinecap="round" />
      )}

      {/* 10 min: left leaves */}
      {stage >= 2 && <circle cx="60" cy="102" r="22" className="fill-green-600" />}

      {/* 15 min: right leaves */}
      {stage >= 3 && <circle cx="140" cy="86" r="24" className="fill-green-600" />}

      {/* 20 min: top leaves */}
      {stage >= 4 && <circle cx="100" cy="68" r="34" className="fill-green-500" />}

      {/* 25 min: blossoms */}
      {stage >= 5 && (
        <g className="fill-pink-300">
          <circle cx="90" cy="58" r="5" />
          <circle cx="115" cy="75" r="5" />
          <circle cx="55" cy="98" r="5" />
          <circle cx="145" cy="82" r="5" />
        </g>
      )}
    </svg>
  )
}

export default Bonsai