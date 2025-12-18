import { useState } from 'react'

function App() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [result, setResult] = useState(null)

  const add = () => {
    setResult(Number(a) + Number(b))
  }

  return (
    <div style={{ padding: '40px' }}>
      <h2>Simple Calculator</h2>

      <input
        type="number"
        value={a}
        onChange={e => setA(e.target.value)}
        placeholder="Number 1"
      />

      <input
        type="number"
        value={b}
        onChange={e => setB(e.target.value)}
        placeholder="Number 2"
        style={{ marginLeft: '10px' }}
      />

      <br /><br />

      <button onClick={add}>Add</button>

      {result !== null && <p>Result: {result}</p>}
    </div>
  )
}

export default App