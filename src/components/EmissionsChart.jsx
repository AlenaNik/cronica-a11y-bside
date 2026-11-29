const data = [
  { y: '2015', v: 36 }, { y: '2017', v: 37 }, { y: '2019', v: 38 },
  { y: '2020', v: 34 }, { y: '2022', v: 37.5 }, { y: '2024', v: 38.4 }, { y: '2026', v: 37.9 },
]

export default function EmissionsChart() {
  const max = 40
  return (
    <div className="chart">
      <svg width="300" height="180" viewBox="0 0 300 180">
        <defs>
          <pattern id="patron-prevision" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#e8a0a0" />
            <rect width="3" height="6" fill="#b96b6b" />
          </pattern>
        </defs>
        {data.map((d, i) => {
          const h = (d.v / max) * 140
          return (
            <g key={d.y}>
              <rect x={12 + i * 41} y={150 - h} width="28" height={h} fill={i === data.length - 1 ? 'url(#patron-prevision)' : '#c9d9e8'} />
              <text x={26 + i * 41} y="168" fontSize="9" textAnchor="middle" fill="#bbb">{d.y}</text>
            </g>
          )
        })}
      </svg>
      <div className="chart-legend">
        <span className="legend-swatch" style={{ background: '#c9d9e8' }} /> Histórico
        <span className="legend-swatch" style={{ background: 'repeating-linear-gradient(45deg, #e8a0a0 0 3px, #b96b6b 3px 6px)' }} /> Previsión
      </div>
      <div className="chart-source">Fuente: elaboración propia</div>
    </div>
  )
}
