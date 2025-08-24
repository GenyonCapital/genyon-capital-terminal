export default function Page(){
  return (
    <div>
      <h1 style={{marginTop:0}}>Radar</h1>
      <div className="kpi">
        <div className="box"><div>Market Regime</div><div className="badge">Risk‑On</div></div>
        <div className="box"><div>Crypto Breadth</div><div className="badge">↑ Improving</div></div>
        <div className="box"><div>Volatility</div><div className="badge">VIX 14.2</div></div>
      </div>
      <div className="panel">
        <h3>Top 5 Live Alerts</h3>
        <ul>
          <li>Ticker AAA — +12.4% — Vol 3.1× — Earnings surprise — <span className="badge">Action: Watch</span></li>
          <li>Ticker BBB — +9.2% — Vol 2.0× — FDA tomorrow — <span className="badge">Action: 1st Tranche</span></li>
          <li>Ticker CCC — −6.8% — Vol 2.4× — Guidance cut — <span className="badge">Action: Avoid</span></li>
        </ul>
      </div>
    </div>
  )
}
