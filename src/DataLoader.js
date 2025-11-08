import React, { useState, useEffect } from 'react'
import axios from 'axios'

function DataLoader() {
  const [data, setData] = useState([])

  useEffect(() => {
    axios.get('https://pokeapi.co/api/v2/pokemon?limit=15')
      .then(res => setData(res.data.results))
  }, [])

  return (
    <div>
      <h2>Pokemones</h2>
      <ul>
        {data.map((p, i) => <li key={i}>{p.name}</li>)}
      </ul>
    </div>
  )
}

export default DataLoader
