const STEPS = ['Created', 'Sent', 'Paid']

// How full each of the three bars is (0 to 100)
function getFill(status, index, partlyPaid) {
  if (index === 0) return 100 // every invoice has been created
  if (index === 1) return status === 'Draft' ? 0 : 100 // anything but a draft has been sent
  if (status === 'Paid') return 100
  return partlyPaid && status !== 'Draft' ? 50 : 0 // some money received = half full
}

export default function StatusProgress({ status, partlyPaid }) {
  return (
    <div className={`progress ${status === 'Overdue' ? 'progress-overdue' : ''}`} role="img" aria-label={`Invoice progress: ${status}`}>
      <div className="progress-bars">
        {STEPS.map((step, index) => (
          <div className="progress-bar" key={step}>
            <span style={{ width: `${getFill(status, index, partlyPaid)}%` }} />
          </div>
        ))}
      </div>
      <div className="progress-labels">
        {STEPS.map((step) => <span key={step}>{step}</span>)}
      </div>
    </div>
  )
}