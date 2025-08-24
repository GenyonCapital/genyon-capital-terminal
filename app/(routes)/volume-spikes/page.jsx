export default function Page() {
  return (
    <div>
      <h1 style={{marginTop:0}}>Volume Spikes</h1>
      <div className="panel">
        <p>Rules: Price ±8% since open AND Volume > 200% of 30d. Action: Buy 1st tranche / Ignore.</p>
      </div>
    </div>
  )
}
