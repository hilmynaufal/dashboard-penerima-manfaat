/* charts.jsx — lightweight, dependency-free chart components (SVG/CSS) */

// Donut chart for a small set of categories.
function DonutChart({ data, size = 168, thickness = 26, centerLabel, centerSub }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="donut-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="donut">
        <circle cx={c} cy={c} r={r} fill="none" stroke="var(--line)" strokeWidth={thickness} />
        {data.map((d, i) => {
          const frac = d.value / total;
          const dash = frac * circ;
          const el = (
            <circle
              key={i}
              cx={c} cy={c} r={r} fill="none"
              stroke={d.color} strokeWidth={thickness}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${c} ${c})`}
              strokeLinecap="butt"
              style={{ transition: "stroke-dasharray .7s cubic-bezier(.4,0,.2,1)" }}
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div className="donut-center">
        <div className="donut-center-val">{centerLabel}</div>
        {centerSub && <div className="donut-center-sub">{centerSub}</div>}
      </div>
    </div>
  );
}

// Horizontal bar list (used for kecamatan & jenis distributions).
function BarList({ data, max, valueFmt, accent = "var(--green)", onPick, activeKey }) {
  const m = max || Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="barlist">
      {data.map((d, i) => {
        const pct = (d.value / m) * 100;
        const active = activeKey && activeKey === d.key;
        return (
          <button
            key={i}
            className={"barrow" + (onPick ? " barrow--click" : "") + (active ? " barrow--active" : "")}
            onClick={onPick ? () => onPick(d.key) : undefined}
            type="button"
          >
            <div className="barrow-label" title={d.label}>{d.label}</div>
            <div className="barrow-track">
              <div
                className="barrow-fill"
                style={{ width: pct + "%", background: d.color || accent }}
              />
            </div>
            <div className="barrow-val">{valueFmt ? valueFmt(d.value) : d.value}</div>
          </button>
        );
      })}
      {!data.length && <div className="barlist-empty">Tidak ada data</div>}
    </div>
  );
}

// Horizontal stacked bar chart for the status-per-jenis view.
function StackedBars({ data, fmt }) {
  const max = Math.max(1, ...data.map((d) => d.sudah + d.belum));
  return (
    <div className="stacked-h">
      {data.map((d, i) => {
        const total = d.sudah + d.belum;
        const sw = (d.sudah / max) * 100;
        const bw = (d.belum / max) * 100;
        return (
          <div className="stacked-h-row" key={i}>
            <div className="stacked-h-label" title={d.label}>{d.label}</div>
            <div className="stacked-h-track">
              <div className="stacked-seg sudah" style={{ width: sw + "%" }} title={`Sudah: ${d.sudah}`} />
              <div className="stacked-seg belum" style={{ width: bw + "%" }} title={`Belum: ${d.belum}`} />
            </div>
            <div className="stacked-h-total">{fmt ? fmt(total) : total}</div>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { DonutChart, BarList, StackedBars });
