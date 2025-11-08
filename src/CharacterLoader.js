import React, { useState } from 'react'
import axios from 'axios'

function CharacterLoader() {
  const [characters, setCharacters] = useState([])
  const [loaded, setLoaded] = useState(false)

  const loadCharacters = () => {
    axios.get('https://swapi.dev/api/people/')
      .then(res => {
        setCharacters(res.data.results)
        setLoaded(true)
      })
  }

  return (
    <div>
      <button onClick={loadCharacters}>Cargar Personajes</button>
      {loaded && (
        <ul>
          {characters.map((c, i) => (
            <li key={i}>{c.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CharacterLoader
