import React from 'react'

function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>🏥 Farmacia San Manuel</h1>
      <p style={styles.subtitle}>Tu salud es nuestra misión</p>
    </header>
  )
}

const styles = {
  header: {
    backgroundColor: '#1a2639', // Azul oscuro profundo
    color: 'white',
    padding: '30px 20px',
    textAlign: 'center',
    borderBottom: '4px solid #0f4c75' // Azul medio como acento
  },
  title: {
    margin: '0',
    fontSize: '2.8em',
    fontWeight: 'bold',
    letterSpacing: '1px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  },
  subtitle: {
    margin: '15px 0 0',
    fontSize: '1.3em',
    color: '#bbe1fa', // Azul claro para contraste
    fontStyle: 'italic'
  }
}

export default Header