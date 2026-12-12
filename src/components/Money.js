// Shows an amount like "$1,958.00" with the ".00" slightly faded
function Money({ text }) {
  const value = String(text)
  const dot = value.lastIndexOf('.')
  if (dot === -1) return <span>{value}</span>
  return (
    <span>
      {value.slice(0, dot)}
      <span className="money-cents">{value.slice(dot)}</span>
    </span>
  )
}

export default Money;