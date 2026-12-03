export function Hero() {
  return (
    <section style={{ paddingBlock: '56px' }}>
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '32px',
          alignItems: 'center',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--bg-accent)',
              color: 'var(--primary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              padding: '6px 12px',
              borderRadius: '999px',
              marginBottom: '14px',
            }}
          >
            Fisioterapia · Readaptación · Salud preventiva
          </span>

          <h1
            style={{
              margin: '0 0 14px',
              fontSize: 'clamp(2rem, 4vw, 2.85rem)',
              lineHeight: 1.18,
              letterSpacing: '-0.02em',
            }}
          >
            Recupera tu movilidad sin esperas ni formularios eternos
          </h1>

          <p style={{ margin: '0 0 24px', color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Te ayudamos a identificar qué tratamiento encaja con tu molestia en menos de un minuto y a elegir
            horario con tu especialista de forma clara.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="#triaje" className="btn btn-primary">
              Descubrir qué necesito
            </a>
            <a href="#reserva" className="btn btn-secondary">
              Reservar directamente
            </a>
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <p style={{ margin: '0 0 16px', fontWeight: 700, color: 'var(--primary)' }}>
            Atención pensada para tu día a día
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '14px' }}>
            <li>
              <strong>Valoración inicial de 45 min</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Diagnóstico funcional y plan de ejercicios desde el primer día.
              </div>
            </li>
            <li>
              <strong>Horarios de lunes a sábado</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Tramos de mañana y tarde adaptados a jornada laboral.
              </div>
            </li>
            <li>
              <strong>Precios transparentes</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Ves el coste y duración antes de confirmar tu cita.
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}