import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Card, Container, Row, Col, Form } from 'react-bootstrap'

function CharacterList() {
  // Guardamos pokémon con campos útiles: name, sprite, height (cm), weight (kg), types
  const [characters, setCharacters] = useState([])
  const [filtered, setFiltered] = useState([])
  const [types, setTypes] = useState([])
  const [filters, setFilters] = useState({
    search: '',
    gender: '',
    type: '',
    minHeight: '',
    maxHeight: '',
    minWeight: '',
    maxWeight: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const typesRes = await axios.get('https://pokeapi.co/api/v2/type')
        setTypes(typesRes.data.results.map(t => t.name))

        const listRes = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151')
        const items = listRes.data.results

        const details = await Promise.all(
          items.map(async p => {
            const r = await axios.get(p.url)
            const d = r.data
            let genderCategory = 'both'
            try {
              const s = await axios.get(d.species.url)
              const gr = s.data.gender_rate
              if (typeof gr !== 'number' || gr < 0) {
                genderCategory = 'genderless'
              } else if (gr === 0) {
                genderCategory = 'male'
              } else if (gr === 8) {
                genderCategory = 'female'
              } else {
                genderCategory = 'both'
              }
            } catch (e) {
            }

            return {
              name: d.name,
              sprite: d.sprites?.front_default || '',
              height: d.height != null ? d.height * 10 : null,
              weight: d.weight != null ? d.weight / 10 : null,
              types: d.types.map(t => t.type.name),
              gender: genderCategory
            }
          })
        )

        details.sort((a, b) => a.name.localeCompare(b.name))
        setCharacters(details)
        setFiltered(details)
      } catch (err) {
        console.error('Error fetching pokémon:', err)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    let result = characters.filter(c =>
      c.name.toLowerCase().includes(filters.search.toLowerCase())
    )

    if (filters.type) {
      result = result.filter(c => c.types.includes(filters.type))
    }

    if (filters.gender) {
      result = result.filter(c => c.gender === filters.gender)
    }

    if (filters.minHeight) {
      result = result.filter(c => (c.height ?? 0) >= parseInt(filters.minHeight, 10))
    }

    if (filters.maxHeight) {
      result = result.filter(c => (c.height ?? 0) <= parseInt(filters.maxHeight, 10))
    }

    if (filters.minWeight) {
      result = result.filter(c => (c.weight ?? 0) >= parseFloat(filters.minWeight))
    }

    if (filters.maxWeight) {
      result = result.filter(c => (c.weight ?? 0) <= parseFloat(filters.maxWeight))
    }

    result.sort((a, b) => a.name.localeCompare(b.name))
    setFiltered(result)
  }, [filters, characters])

  const handleChange = e => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <Container className="mt-4 pokemon-app">
      <h2 className="mb-3 pokemon-title">Buscar Pokémon</h2>
      <Row className="mb-4 search-row">
        <Col md={3}>
          <Form.Control
            type="text"
            name="search"
            placeholder="Nombre..."
            value={filters.search}
            onChange={handleChange}
          />
        </Col>

        <Col md={2}>
          <Form.Select name="type" value={filters.type} onChange={handleChange}>
            <option value="">Tipo</option>
            {types.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md={2}>
          <Form.Select name="gender" value={filters.gender} onChange={handleChange}>
            <option value="">Género</option>
            <option value="male">Solo macho</option>
            <option value="female">Solo hembra</option>
            <option value="both">Ambos</option>
            <option value="genderless">Sin género</option>
          </Form.Select>
        </Col>

        <Col md={2}>
          <Form.Control
            type="number"
            name="minHeight"
            placeholder="Altura mín. (cm)"
            value={filters.minHeight}
            onChange={handleChange}
          />
        </Col>
        <Col md={2}>
          <Form.Control
            type="number"
            name="maxHeight"
            placeholder="Altura máx. (cm)"
            value={filters.maxHeight}
            onChange={handleChange}
          />
        </Col>

        <Col md={2}>
          <Form.Control
            type="number"
            step="0.1"
            name="minWeight"
            placeholder="Peso mín. (kg)"
            value={filters.minWeight}
            onChange={handleChange}
          />
        </Col>
        <Col md={2}>
          <Form.Control
            type="number"
            step="0.1"
            name="maxWeight"
            placeholder="Peso máx. (kg)"
            value={filters.maxWeight}
            onChange={handleChange}
          />
        </Col>
      </Row>

      <Row>
        {filtered.map((c, i) => (
          <Col key={i} md={4} className="mb-3">
            <Card className="pokemon-card">
              <Card.Body>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  {c.sprite && <img className="pokemon-img" src={c.sprite} alt={c.name} style={{ width: 72 }} />}
                  <div>
                    <Card.Title className="text-capitalize card-title">{c.name}</Card.Title>
                    <Card.Text>
                      <strong>Tipos:</strong> {c.types.join(', ')}<br />
                      <strong>Altura:</strong> {c.height != null ? `${c.height} cm` : 'N/A'}<br />
                      <strong>Peso:</strong> {c.weight != null ? `${c.weight} kg` : 'N/A'}
                    </Card.Text>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default CharacterList
