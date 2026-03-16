import React from 'react'

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h4 style={styles.title}>🏥 Farmacia San Manuel</h4>
          <p style={styles.text}>Cuidando tu salud desde 2024</p>
        </div>
        <div style={styles.section}>
          <h4 style={styles.title}>📞 Contacto</h4>
          <p style={styles.text}>Tel: (01) 234-5678</p>
          <p style={styles.text}>WhatsApp: +51 987 654 321</p>
          <p style={styles.text}>Email: contacto@sanmanuel.com</p>
        </div>
        <div style={styles.section}>
          <h4 style={styles.title}>🕒 Horario</h4>
          <p style={styles.text}>Lun-Vie: 8:00am - 9:00pm</p>
          <p style={styles.text}>Sábados: 8:00am - 8:00pm</p>
          <p style={styles.text}>Domingos: 9:00am - 2:00pm</p>
        </div>
        <div style={styles.section}>
          <h4 style={styles.title}>📍 Dirección</h4>
          <p style={styles.text}>Ruta G668 N° 890 Centro Comercial San Manuel</p>
          <p style={styles.text}>Melipilla, Chile</p>
        </div>
      </div>
      <div style={styles.copyright}>
        <p style={styles.copyrightText}>
          © 2024 Farmacia San Manuel - Tu farmacia de confianza
        </p>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    backgroundColor: '#1a2639', // Azul oscuro del header
    color: 'white',
    marginTop: '40px'
  },
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
    padding: '50px 20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  section: {
    textAlign: 'left'
  },
  title: {
    color: '#bbe1fa', // Azul claro
    marginBottom: '20px',
    fontSize: '1.3em',
    borderBottom: '2px solid #0f4c75',
    paddingBottom: '10px'
  },
  text: {
    color: '#e0e7ff',
    marginBottom: '8px',
    fontSize: '0.95em',
    lineHeight: '1.6'
  },
  copyright: {
    backgroundColor: '#0f1a2f', // Azul aún más oscuro
    textAlign: 'center',
    padding: '20px',
    borderTop: '1px solid #3282b8'
  },
  copyrightText: {
    color: '#bbe1fa',
    fontSize: '0.95em',
    margin: '0'
  }
}

export default Footer