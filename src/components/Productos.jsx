import React from 'react'

function Productos() {
  const productos = [
    { id: 1, nombre: 'Paracetamol 500mg', precio: '$2.50', imagen: '💊' },
    { id: 2, nombre: 'Ibuprofeno 400mg', precio: '$3.00', imagen: '💊' },
    { id: 3, nombre: 'Vitamina C 1000mg', precio: '$5.00', imagen: '🍊' },
    { id: 4, nombre: 'Jarabe para la tos', precio: '$4.50', imagen: '🧴' },
    { id: 5, nombre: 'Omeprazol 20mg', precio: '$3.80', imagen: '💊' },
    { id: 6, nombre: 'Alcohol en gel', precio: '$2.90', imagen: '🧴' },
  ]

  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>🛒 Nuestros Productos</h2>
      <p style={styles.sectionSubtitle}>Los mejores precios y calidad</p>
      <div style={styles.productGrid}>
        {productos.map(producto => (
          <div key={producto.id} style={styles.productCard} className="product-card">
            <span style={styles.productIcon}>{producto.imagen}</span>
            <h3 style={styles.productName}>{producto.nombre}</h3>
            <p style={styles.productPrice}>{producto.precio}</p>
            <button style={styles.buyButton}>
              🛒 Agregar
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: '#f5f9ff' // Fondo muy suave azulado
  },
  sectionTitle: {
    textAlign: 'center',
    color: '#1a2639', // Azul oscuro del header
    fontSize: '2.5em',
    marginBottom: '10px'
  },
  sectionSubtitle: {
    textAlign: 'center',
    color: '#3282b8', // Azul medio
    fontSize: '1.2em',
    marginBottom: '40px'
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '25px',
    padding: '20px'
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '25px 20px',
    boxShadow: '0 8px 16px rgba(26, 38, 57, 0.15)', // Sombra azul oscuro
    textAlign: 'center',
    transition: 'all 0.3s ease',
    border: '1px solid #e0e7ff',
    cursor: 'pointer'
  },
  productIcon: {
    fontSize: '4em',
    display: 'block',
    marginBottom: '15px'
  },
  productName: {
    color: '#1a2639', // Azul oscuro
    fontSize: '1.3em',
    marginBottom: '10px',
    fontWeight: '600'
  },
  productPrice: {
    color: '#0f4c75', // Azul medio oscuro
    fontSize: '1.8em',
    fontWeight: 'bold',
    marginBottom: '15px'
  },
  buyButton: {
    backgroundColor: '#1a2639', // Azul oscuro
    color: 'white',
    border: 'none',
    padding: '12px 25px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1.1em',
    fontWeight: '500',
    transition: 'background-color 0.3s',
    ':hover': {
      backgroundColor: '#0f4c75' // Azul más claro al hacer hover
    }
  }
}

export default Productos