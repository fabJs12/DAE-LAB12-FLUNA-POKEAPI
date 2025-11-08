import React from 'react'
import './App.css'
import CharacterList from './CharacterList'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <div className="header-inner">
          <h1>Galería — Pokemones</h1>
          <p className="subtitle">Busca, filtra y explora todos los pokemones</p>
        </div>
      </header>
      <main className="main-content">
        <CharacterList />
      </main>
      <footer className="app-footer">Laboratorio AJAX y Servicios Web — Desarrollo de Aplicaciones Empresariales</footer>
    </div>
  )
}

export default App
