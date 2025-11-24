import React from 'react'
import Card from '../components/Card/Card'

function Home() {
  return (
    <div>
      Home
      <div className='list'>
        <Card title="Banan" image="http://ktoikak.com/uploads/banan.jpg" />
        <Card title="Juzum" image="https://i.ytimg.com/vi/EbaaDFh9dWI/hqdefault.jpg" />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  )
}

export default Home
