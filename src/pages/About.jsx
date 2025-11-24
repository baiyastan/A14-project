import React, {useState} from 'react'

function About() {
  const [count, setCount] = useState(3)

  
  return (
    <div>
      About
      <h2>{count}</h2>
    
    <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  )
}

export default About
