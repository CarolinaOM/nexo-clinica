export function Navbar({ citasCount = 0 }) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backgroundColor: 'rgba(247, 250, 249, 0.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBlock: '14px',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <a
          href="#"
          style={{
            textDecoration: 'none',
            color: 'var(--text-main)',
            fontWeight: 700,
            fontSize: '1.1rem',
          }}
        >
          Nexo <span style={{ color: 'var(--primary)' }}>Clínica &amp; Bienestar</span>
        </a>

        <nav
          aria-label="Navegación principal"
          style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}
        >
          <a href="#triaje" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}>
            Triaje rápido
          </a>
          <a href="#servicios" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}>
            Tratamientos
          </a>
          <a href="#reserva" className="btn btn-primary" style={{ padding: '9px 16px', fontSize: '0.9rem' }}>
            Pedir cita{citasCount > 0 ? ` (${citasCount})` : ''}
          </a>
        </nav>
      </div>
    </header>
  );
}